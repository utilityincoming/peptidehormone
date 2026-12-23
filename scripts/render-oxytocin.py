"""Render three orthographic views of the deposited OXTR–oxytocin complex.

Run from the repository root with PyMOL Open Source and numpy installed.
The site serves the resulting files directly. No runtime structure download.
"""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.request import urlopen

from pymol import cmd
import numpy as np

record = json.loads(Path("src/lib/structures/oxytocin-signal.json").read_text())
raw = Path(sys.argv[1]).read_bytes() if len(sys.argv) > 1 else urlopen(record["source"], timeout=30).read()
if sha256(raw).hexdigest() != record["sourceSha256"]:
    raise ValueError("7RYC changed. Review the deposition and the C-alpha plate together.")

cmd.read_pdbstr(raw.decode("ascii"), "bound")
receptor, ligand = "chain O", "chain L"
cmd.remove("not (chain L or chain O) or solvent or inorganic")
cmd.hide("everything")
cmd.show("cartoon", receptor)
cmd.show("sticks", ligand)
cmd.show("spheres", ligand)
cmd.set_color("amber", [0.96, 0.51, 0.16])
cmd.color("amber", ligand)

# Cartoon width and sphere radii are illustrative. Preserve the deposited
# secondary structure assignments and the coordinates of both chains.
for key, value in dict(
    max_threads=3, cartoon_sampling=24, cartoon_loop_radius=.34,
    cartoon_oval_width=.24, cartoon_oval_length=1.76, stick_radius=.34,
    sphere_scale=.46, orthoscopic=1, ray_opaque_background=0,
    ray_shadows=1, antialias=1, ray_trace_fog=0, depth_cue=0,
    ambient=.42, specular=.38, shininess=25, reflect=.75,
).items():
    cmd.set(key, value)

backbone = cmd.get_coords("chain O and name CA")
peptide = cmd.get_coords("chain L and name CA")
residues = [a.resi for a in cmd.get_model("chain O and name CA").atom]
if len(residues) != record["receptorResidues"] or len(peptide) != len(record["sequence"]):
    raise ValueError("The selected chains differ from the validated projection")


def unit(vector):
    return vector / np.linalg.norm(vector)


def rotation(degrees, axis):
    angle = np.deg2rad(degrees)
    c, s = np.cos(angle), np.sin(angle)
    matrix = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
    return np.roll(matrix, (axis, axis), (0, 1))


center = backbone.mean(axis=0)
up = unit(peptide.mean(axis=0) - center)
right = unit(np.cross(up, [0, 0, 1]))
basis = np.stack([right, up, np.cross(right, up)])

# Fixed viewing angles in the same ligand-defined frame as the trace plate.
# Receptor shading indicates camera depth only, never receptor activity.
near, far = np.array([.035, .43, .47]), np.array([.68, .84, .92])
output = Path("public/artwork/7ryc")
output.mkdir(exist_ok=True)
for name, roll, tilt, azimuth, distance in [
    ("complex", -44, 39, 18, 208),
    ("pocket", 0, 90, 18, 179),
    ("ligand", 0, 90, 18, 78),
]:
    camera = rotation(roll, 0) @ rotation(tilt, 1) @ rotation(azimuth, 2) @ basis
    projected = (backbone - center) @ camera.T
    for residue, depth in zip(residues, projected[:, 2]):
        weight = np.clip(depth / 28 + .24, 0, 1)
        color = "residue" + residue
        cmd.set_color(color, list(far * (1 - weight) + near * weight))
        cmd.color(color, f"chain O and resi {residue}")
    if name == "ligand":
        cmd.hide("cartoon", receptor)
        projected = (cmd.get_coords(ligand) - center) @ camera.T
    offset = (projected.max(axis=0) + projected.min(axis=0)) / 2
    origin = center + camera.T @ offset
    cmd.set_view([*camera.T.flatten(), 0, 0, -distance, *origin, distance - 60, distance + 60, -20])
    with TemporaryDirectory() as directory:
        png = str(Path(directory) / "render.png")
        cmd.png(png, width=1440, height=1440, ray=1, quiet=1)
        for width in ([480, 960, 1440] if name == "complex" else [1440]):
            subprocess.run(["node", "-e", """
                const [input, width, dest] = process.argv.slice(1);
                require('sharp')(input).resize(+width).webp({quality: 85, alphaQuality: 80, effort: 6}).toFile(dest)
                  .catch(error => { console.error(error); process.exitCode = 1; });
            """, png, str(width), str(output / f"{name}-{width}.webp")], check=True)
