"""Render receptor-aligned views. Usage: python -B scripts/render-atlas.py [CIF_DIR [RECEPTOR]]."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import render

# The first entry fixes the reference frame. Author-number windows exclude
# the flexible N-terminal domains and most of the tails from the fit.
groups = {
    "glp1r": (130, 400, ["6X18", "7KI0", "7LLL", "7RGP", "8YW3"]),
    "gipr": (130, 400, ["7DTY", "7RBT", "8YW4"]),
    "gcgr": (130, 400, ["6LMK", "8YW5"]),
    "amy1": (140, 390, ["9BP3", "9BUB"]),
    "sstr2": (50, 310, ["7T10", "7T11", "7XAV"]),
    "oxtr": (45, 325, ["7RYC"]),
}
sources = Path("src/lib/structures")
records = json.loads((sources / "axes.json").read_text())["entries"]
for file in [*sources.glob("*-receptors.json"), *(sources / f"{name}.json" for name in
                                                  ["somatostatin", "octreotide", "cagrilintide"])]:
    for row in json.loads(file.read_text())["structures"]:
        row["method"] = "ELECTRON MICROSCOPY"
        row["citation"] = row["doi"]
        if "receptorChain" in row:
            row["receptorChains"] = {row["receptorChain"]: row["receptorResidues"]}
        records[row["id"]] = row

records["7RYC"] = dict(id="7RYC", method="ELECTRON MICROSCOPY", title="Oxytocin receptor (OTR) bound to oxytocin",
                      citation="10.1038/s41594-022-00728-4", resolution=2.9,
                      sourceSha256="09385cc391434bc2803cefb791626d27f4ef50e9b8387a1905fd231bccfe0a0c",
                      receptorChains={"O": 285}, peptideChain="L", peptideResiduesModelled=9)
for pdb, digest in {
    "8YW3": "e4b2e87379f63a146ed4e26b1316bb0dcb0c078e85678d43e842c5ab21b64354",
    "8YW4": "7263c7e9329f22bbd16fb7a3dd5bc6fb985cf95139c5d6dec321247d9cf1bc1f",
    "8YW5": "6dda6f7e164b81c57c1fe0e6107864493ec3d3e06f26bf7c5d4a1e5d571a8739",
}.items():
    records[pdb]["sourceSha256"] = digest


def align(moving, reference):
    """Least-squares proper rotation using the same receptor Cα pairs in every model."""
    a, b = moving.mean(axis=0), reference.mean(axis=0)
    u, _, vt = np.linalg.svd((moving - a).T @ (reference - b))
    rotation = u @ np.diag([1, 1, np.linalg.det(u @ vt)]) @ vt
    offset = b - a @ rotation
    rms = np.sqrt(np.mean(np.sum((moving @ rotation + offset - reference)**2, axis=1)))
    if rms > 4:
        raise ValueError(f"Review receptor alignment: {rms:.2f} Å")
    return rotation, offset


def project(group, temp):
    low, high, ids = groups[group]
    chains, ligands, clouds, poses = {}, {}, {}, {}

    def draw(record, save):
        pdb = record["id"]
        rec = next(iter(record["receptorChains"]))
        pep = {"7XAV": "F"}.get(pdb, record.get("peptideChain", "P"))
        keep = "+".join([*record["receptorChains"], pep])
        cmd.remove(f'not chain {keep} or not polymer.protein or not (alt A+"") or hydro')
        peptide = f"chain {pep}"
        ligand = cmd.get_model(peptide + " and name CA").atom
        start = 2 if pdb == "7XAV" else record.get("peptideStart", 1)
        length = record.get("peptideResiduesModelled", {"7XAV": 6, "7T10": 14, "7T11": 8}.get(pdb))
        if [a.resi for a in ligand] != list(map(str, range(start, start + length))):
            raise ValueError(f"Check {pdb} peptide coverage")
        if not poses:
            atoms = cmd.get_model(f"chain {rec} and name CA and resi {low}-{high}").atom
            chains[pdb] = {a.resi: (a.resn, a.coord) for a in atoms}
            ligands[pdb] = np.array([a.coord for a in ligand])
            clouds[pdb] = cmd.get_coords("all")
            return
        cmd.show("cartoon", f"not {peptide}")
        cmd.color("teal_ink", "all")
        cmd.color("amber_ink", peptide)
        if pdb == "9BP3":
            cmd.color("plum_ink", "chain E")
        cmd.show("sticks" if length < 20 else "cartoon", peptide)
        cmd.set("stick_radius", .43)
        rotation, offset = poses[pdb]
        for name, axes, center, distance in views:
            origin = (center - offset) @ rotation.T
            camera = rotation @ axes.T
            cmd.set_view([*camera.flatten(), 0, 0, -distance, *origin, distance-125, distance+125, -20])
            save(name)

    for pdb in ids:
        render("atlas", draw, temp, records[pdb])
    shared = [i for i, (aa, _) in chains[ids[0]].items()
              if all(i in c and c[i][0] == aa for c in chains.values())]
    if len(shared) < 190:
        raise ValueError(f"Only {len(shared)} common positions in {group}")
    coords = {p: np.array([c[i][1] for i in shared]) for p, c in chains.items()}
    reference = coords[ids[0]]
    poses = {p: align(coords[p], reference) for p in ids}
    print(group, len(shared), "matched positions", flush=True)
    # Fit the whole set to the same viewport. Never center on a moving ligand.
    all_atoms = np.concatenate([clouds[p] @ r + t for p, (r, t) in poses.items()])
    ligand = ligands[ids[0]]
    up = unit(ligand.mean(axis=0) - reference.mean(axis=0))
    anchor = reference[:8].mean(axis=0) - reference.mean(axis=0)
    right = unit(np.cross(up, anchor))
    front = np.cross(right, up)
    az = np.radians({"amy1": 105, "sstr2": 60, "oxtr": 50}.get(group, -60))
    x = right * np.cos(az) + front * np.sin(az)
    z = np.cross(x, up)
    views = []
    for name, horizontal, tilt in [("complex", x, 12), ("side", z, 12), ("pocket", x, 74)]:
        a = np.radians(tilt)
        y = up * np.cos(a) - np.cross(horizontal, up) * np.sin(a)
        basis = np.stack([horizontal, y, np.cross(horizontal, y)])
        xyz = all_atoms @ basis.T
        center = ((xyz.max(0) + xyz.min(0)) / 2) @ basis
        distance = max(np.ptp(xyz[:, 1]), np.ptp(xyz[:, 0])/1.2) * 1.10 / .35265
        if name == "pocket":
            center = ligand[:10].mean(axis=0)
            distance = 124
        views.append((name, basis, center, distance))
    for pdb in ids:
        render("atlas", draw, temp, records[pdb])


with TemporaryDirectory() as directory:
    for name in sys.argv[2:] or groups:
        project(name, Path(directory))
