"""Shared PyMOL camera, source validation and WebP output for receptor plates."""
from hashlib import sha256
from pathlib import Path
import re
import subprocess
import sys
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
    if "depositedSequence" in record and record["depositedSequence"] not in text.split():
        raise ValueError(f"Unexpected deposited sequence in {pdb}")
    if record.get("method") == "SOLUTION NMR":
        if ("SOLUTION NMR" not in text or record["title"] not in text
                or record["citation"].removeprefix("https://doi.org/") not in text
                or not re.search(rf"^_entry.id\s+{pdb}\s", text, re.MULTILINE)):
            raise ValueError("Unexpected NMR metadata")
    elif "method" in record:
        # X-ray deposits and cryo-EM entries use different resolution fields.
        tag = "_refine.ls_d_res_high" if record["method"] == "X-RAY DIFFRACTION" else "_em_3d_reconstruction.resolution"
        resolution = re.search(rf"^{re.escape(tag)}\s+([0-9.]+)", text, re.MULTILINE)
        if (not resolution or float(resolution[1]) != record["resolution"]
                or record["title"] not in text or record["method"] not in text
                or not re.search(rf"^_entry.id\s+{pdb}\s", text, re.MULTILINE)):
            raise ValueError(f"Unexpected metadata for {pdb}")
        citation = record["citation"].removeprefix("https://doi.org/").removeprefix("https://pubmed.ncbi.nlm.nih.gov/").rstrip("/")
        if not citation.startswith("10.2210/pdb") and citation not in text:
            raise ValueError(f"Unexpected citation for {pdb}")
    elif "models" in record:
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
