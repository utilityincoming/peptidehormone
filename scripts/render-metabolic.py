"""Render metabolic receptor complexes and NMR ensembles.
Usage: python -B scripts/render-metabolic.py [mmCIF directory] [slug]
"""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.request import urlopen

import numpy as np
from pymol import cmd

from render_incretins import unit, verify_metadata


def center(selection):
    return cmd.get_coords(f"({selection}) and name CA", state=1).mean(axis=0)


def camera(selection, top, right, margin=1.17):
    up = unit(top)
    x = unit(right - up * np.dot(right, up))
    basis = np.stack([x, up, np.cross(x, up)])
    coords = cmd.get_coords(selection, state=1) @ basis.T
    origin = ((coords.max(axis=0) + coords.min(axis=0)) / 2) @ basis
    distance = max(np.ptp(coords[:, 1]), np.ptp(coords[:, 0]) / 1.2) * margin / .35265
    cmd.set_view([*basis.T.flatten(), 0, 0, -distance, *origin, distance - 180, distance + 180, -20])


def amylin_target(record, save):
    # Only the two human receptor components. Chain P is rat amylin.
    cmd.remove("not chain R+E or not polymer.protein")
    cmd.show("cartoon")
    cmd.color("teal_ink", "chain R")
    cmd.color("plum_ink", "chain E")
    top = center("chain R and resi 45-125") - center("chain R and resi 390-515")
    right = center("chain E") - center("chain R")
    camera("all", top, np.cross(top, right))
    save("receptor")
    camera("all", top, right)
    save("side")
    cmd.hide("everything", "chain R")
    camera("chain E", top, right)
    save("ramp1")


def insulin(record, save):
    cmd.remove("not polymer.protein")
    cmd.show("cartoon")
    cmd.color("teal_ink", "chain A+B")
    cmd.color("sky_ink", "chain C+D")
    for a, b in record["pairs"]:
        for chain, key in [(a, "aChain"), (b, "bChain")]:
            if cmd.get_fastastr(f"chain {chain}").splitlines()[1] != record[key]:
                raise ValueError(f"Unexpected insulin chain {chain}")
            cmd.color("amber_ink", f"chain {chain}")
    top = center("chain A+C and resi 1-150") - center("chain B+D and resi 850-917")
    right = center("chain E+F") - center("chain G+H")
    camera("all", top, right)
    save("complex")
    camera("all", np.cross(right, top), right)
    save("top")
    cmd.remove("not chain E+F")
    cmd.color("teal_ink", "chain E")
    cmd.show("sticks", "resn CYS and name CA+CB+SG")
    cmd.color("yellow", "name SG")
    camera("all", center("chain E") - center("chain F"), center("chain F and resi 20-27") - center("chain F and resi 1-8"))
    save("chains")


def liraglutide(record, save):
    if cmd.count_states() != record["models"] or cmd.get_fastastr("polymer.protein").splitlines()[1] != record["sequence"]:
        raise ValueError("Unexpected 9YT1 ensemble")
    model = cmd.get_model("all")
    links = {frozenset((model.atom[i].resi, model.atom[i].name) for i in bond.index) for bond in model.bond}
    for link in [(("20", "NZ"), ("102", "CD")), (("102", "N"), ("101", "C1"))]:
        if frozenset(link) not in links:
            raise ValueError("Missing Lys26 lipid linkage")
    cmd.hide("everything")
    cmd.show("cartoon", "polymer.protein")
    cmd.show("sticks", "resn PLM+GGL or (resi 20 and not name N+C+O)")
    cmd.color("amber_ink", "polymer.protein")
    cmd.color("teal_ink", "resn PLM+GGL")
    cmd.set("stick_radius", .27)
    top = center("resn PLM") - center("resi 20")
    right = center("resi 24-31") - center("resi 1-7")
    camera("all", top, right, 1.26)
    save("monomer")
    camera("resn PLM+GGL or resi 20", top, np.cross(top, right), 1.22)
    save("lipid")
    cmd.intra_fit("polymer.protein and name CA", 1)
    cmd.hide("everything")
    cmd.show("ribbon", "polymer.protein")
    cmd.set("ribbon_sampling", 10)
    cmd.set("ribbon_radius", .09)
    cmd.set("all_states", 1)
    camera("polymer.protein", top, right, 1.6)
    save("ensemble")


def amylin(record, save):
    if cmd.count_states() != record["models"] or cmd.get_fastastr("chain A").splitlines()[1] != record["sequence"]:
        raise ValueError("Unexpected human amylin ensemble")
    cmd.show("cartoon", "chain A")
    cmd.color("amber_ink", "chain A")
    cmd.show("sticks", "resi 2+7 and name CA+CB+SG")
    cmd.color("teal_ink", "resi 2+7 and name CB+SG")
    cmd.set("stick_radius", .35)
    right = center("resi 28-37") - center("resi 1-8")
    top = center("resi 14-21") - center("all")
    camera("all", top, right)
    save("monomer")
    cmd.hide("cartoon")
    cmd.show("sticks", "resi 1-8 and name N+CA+C+O")
    cmd.set("stick_radius", .21)
    camera("resi 1-8", top, right, 1.26)
    save("ring")
    cmd.intra_fit("chain A and name CA", 1)
    cmd.hide("everything")
    cmd.show("ribbon", "chain A")
    cmd.set("ribbon_radius", .09)
    cmd.set("all_states", 1)
    cmd.set("ribbon_sampling", 10)
    camera("chain A", top, right, 1.45)
    save("ensemble")


def cagrilintide(record, save):
    chain = record["peptideChain"]
    count = record["peptideResiduesModelled"]
    peptide = "chain " + chain
    cmd.remove(f"not chain R+E+{chain} or not polymer.protein")
    atoms = cmd.get_model(peptide + " and name CA").atom
    if ([a.resi for a in atoms] != [str(i + 1) for i in range(count)]
            or cmd.get_fastastr(peptide).splitlines()[1][:count] != record["sequence"][:count]):
        raise ValueError(f"Unexpected cagrilintide chain in {record['id']}")
    cmd.show("cartoon")
    cmd.color("teal_ink", "chain R")
    cmd.color("plum_ink", "chain E")
    cmd.color("amber_ink", peptide)
    top = center("chain R and resi 45-125") - center("chain R and resi 390-409")
    right = center("chain R and resi 160-178") - center("chain R and resi 280-300")
    camera("all", top, right + .65 * np.cross(unit(top), right))
    if count < len(record["sequence"]):
        save("alternate")
        return
    save("complex")
    camera("all", top, np.cross(top, right))
    save("side")
    cmd.remove("not " + peptide)
    cmd.show("sticks")
    cmd.set("stick_radius", .17)
    camera("all", top, right)
    save("peptide")


def render(slug, draw, temp, record):
    pdb = record["id"]
    filename = pdb + ".cif"
    if len(sys.argv) > 1:
        raw = (Path(sys.argv[1]) / filename).read_bytes()
    else:
        with urlopen(f"https://files.rcsb.org/download/{filename}", timeout=30) as response:
            raw = response.read()
    if sha256(raw).hexdigest() != record["sourceSha256"]:
        raise ValueError(f"Review updated entry {pdb}")
    text = raw.decode()
    if "models" in record:
        if "SOLUTION NMR" not in text or record["title"] not in text:
            raise ValueError("Unexpected NMR entry")
    else:
        verify_metadata(record, text, citation_loop=slug == "insulin")
    cif = temp / filename
    cif.write_bytes(raw)
    cmd.reinitialize()
    cmd.load(str(cif), "bound")
    for chain, count in record.get("receptorChains", {}).items():
        if len(cmd.get_model(f"chain {chain} and name CA and polymer.protein").atom) != count:
            raise ValueError(f"Unexpected receptor chain {chain}")
    cmd.hide("everything")
    for name, rgb in dict(teal=[.07,.45,.5], sky=[.39,.71,.78], plum=[.63,.39,.72], amber=[1,.47,.07]).items():
        cmd.set_color(name + "_ink", rgb)
    for key, value in dict(max_threads=1, cartoon_sampling=16, cartoon_gap_cutoff=0,
                           cartoon_loop_radius=.4, cartoon_oval_length=1.85, orthoscopic=1,
                           ray_opaque_background=0, antialias=1, ray_trace_fog=0, depth_cue=0,
                           ambient=.43, specular=.38, reflect=.75).items():
        cmd.set(key, value)
    output = Path("public/artwork") / slug
    output.mkdir(exist_ok=True, parents=True)

    def save(view):
        png = temp / f"{view}.png"
        cmd.png(str(png), width=1440, height=1200, ray=1, quiet=1)
        for width in ([480, 960, 1440] if view in ("complex", "receptor", "monomer") else [1440]):
            dest = output / f"{pdb.lower()}-{view}-{width}.webp"
            subprocess.run(["node", "-e", """
                const [input, width, dest] = process.argv.slice(1);
                require('sharp')(input).resize(+width).webp({quality: 86, alphaQuality: 85, effort: 6}).toFile(dest)
                  .catch(error => { console.error(error); process.exitCode = 1; });
            """, str(png), str(width), str(dest)], check=True)
            print(dest, flush=True)

    draw(record, save)


with TemporaryDirectory() as temp:
    for slug, draw in [("eloralintide", amylin_target), ("liraglutide", liraglutide), ("insulin", insulin),
                       ("amylin", amylin), ("cagrilintide", cagrilintide)]:
        if len(sys.argv) < 3 or sys.argv[2] == slug:
            plate = json.loads(Path(f"src/lib/structures/{slug}.json").read_text())
            if slug == "cagrilintide":
                for entry in [*plate["structures"], plate["alternate"]]:
                    render(slug, draw, Path(temp), dict(entry, sequence=plate["sequence"]))
            else:
                render(slug, draw, Path(temp), plate)
