"""Render three matched retatrutide complexes from the verified mmCIF files.

Run from the repo root with PyMOL, NumPy and the project's Sharp installation.
An optional directory argument selects local copies of the RCSB files.
"""
from hashlib import sha256
import json
from math import cos, radians, sin
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.request import urlopen

import numpy as np
from pymol import cmd

plate = json.loads(Path("src/lib/structures/retatrutide-receptors.json").read_text())
checksums = {
    "8YW3": "e4b2e87379f63a146ed4e26b1316bb0dcb0c078e85678d43e842c5ab21b64354",
    "8YW4": "7263c7e9329f22bbd16fb7a3dd5bc6fb985cf95139c5d6dec321247d9cf1bc1f",
    "8YW5": "6dda6f7e164b81c57c1fe0e6107864493ec3d3e06f26bf7c5d4a1e5d571a8739",
}
output = Path("public/artwork/retatrutide")
output.mkdir(parents=True, exist_ok=True)


def unit(v):
    return v / np.linalg.norm(v)


def render(record, directory):
    pdb = record["id"]
    filename = f"{pdb}.cif"
    if len(sys.argv) > 1:
        raw = (Path(sys.argv[1]) / filename).read_bytes()
    else:
        with urlopen(f"https://files.rcsb.org/download/{filename}", timeout=30) as response:
            raw = response.read()
    if sha256(raw).hexdigest() != checksums[pdb]:
        raise ValueError(f"{pdb} changed. Review the deposition and trace plate before rendering.")
    cif = directory / filename
    cif.write_bytes(raw)
    cmd.reinitialize()
    cmd.load(str(cif), "bound")
    receptor = "chain " + record["receptorChain"]
    peptide = "chain " + record["peptideChain"]
    cmd.remove(f"not ({receptor} or {peptide}) or solvent or inorganic")
    rec_atoms = cmd.get_model(receptor + " and name CA").atom
    pep_atoms = cmd.get_model(peptide + " and name CA").atom
    count = record["peptideResiduesModelled"]
    if (len(rec_atoms) != record["receptorResidues"]
            or [a.resn for a in pep_atoms] != plate["peptideSequence"][:count]
            or [a.resi for a in pep_atoms] != [str(i + 1) for i in range(count)]):
        raise ValueError(f"{pdb} chain selection differs from the reference plate")
    cmd.hide("everything")
    cmd.show("cartoon", f"{receptor} or {peptide}")
    cmd.set_color("amber", [1, .47, .07])
    cmd.color("amber", peptide)
    for key, value in dict(
        max_threads=3, cartoon_sampling=24, cartoon_gap_cutoff=0, cartoon_loop_radius=.38,
        cartoon_oval_width=.27, cartoon_oval_length=1.85, stick_radius=.19, orthoscopic=1,
        ray_opaque_background=0, ray_shadows=1, antialias=1, ray_trace_fog=0,
        depth_cue=0, ambient=.42, specular=.38, shininess=25, reflect=.75,
    ).items():
        cmd.set(key, value)

    # As in the trace plate, the peptide axis sets up and receptor bulk sets
    # azimuth. Anchor all three to the same 27 resolved positions.
    r = np.array([a.coord for a in rec_atoms])
    p = np.array([a.coord for a in pep_atoms])
    origin = p[:27].mean(axis=0)
    up = unit(p[17:27].mean(axis=0) - p[:10].mean(axis=0))
    bulk = r.mean(axis=0) - origin
    u = unit(bulk - up * np.dot(bulk, up))
    az = radians(245)
    right = cos(az) * u + sin(az) * np.cross(up, u)
    basis = np.stack([right, up, np.cross(right, up)])
    near, far = np.array([.035, .43, .47]), np.array([.68, .84, .92])

    for view, tilt, distance, width, height in [
        ("complex", 9, 328, 720, 1440),
        ("pocket", 52, 143, 1200, 1200),
        ("peptide", 9, 158, 1200, 1200),
    ]:
        a = radians(tilt)
        camera = np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]) @ basis
        center = origin - 9 * camera[1]
        if view == "pocket":
            center = p[:10].mean(axis=0)
        if view == "peptide":
            cmd.hide("cartoon", receptor)
            cmd.show("sticks", peptide)
            center = p.mean(axis=0)
        else:
            depths = (r - origin) @ camera[2]
            for atom, depth in zip(rec_atoms, depths):
                weight = np.clip((depth - depths.min()) / np.ptp(depths), 0, 1)
                color = "residue" + atom.resi
                cmd.set_color(color, list(far * (1 - weight) + near * weight))
                cmd.color(color, f"{receptor} and resi {atom.resi}")
        cmd.set_view([*camera.T.flatten(), 0, 0, -distance, *center, distance - 90, distance + 90, -20])
        png = directory / f"{pdb}-{view}.png"
        cmd.png(str(png), width=width, height=height, ray=1, quiet=1)
        for size in ([192, 384, width] if view == "complex" else [width]):
            dest = output / f"{pdb.lower()}-{view}-{size}.webp"
            subprocess.run(["node", "-e", """
                const [input, width, dest] = process.argv.slice(1);
                require('sharp')(input).resize(+width).webp({quality: 86, alphaQuality: 85, effort: 6}).toFile(dest)
                  .catch(error => { console.error(error); process.exitCode = 1; });
            """, str(png), str(size), str(dest)], check=True)
            print(dest, flush=True)


with TemporaryDirectory() as temp:
    for structure in plate["structures"]:
        render(structure, Path(temp))
