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
    "amy1": (140, 390, ["9BP3", "9BUB", "7TYO", "7TYH", "9BQ3"]),
    "sstr2": (50, 310, ["7T10", "7T11", "7XAV"]),
    "oxtr": (45, 325, ["7RYC"]),
    "ghrhr": (120, 385, ["7CZ5"]),
    # The IGF1R head rearranges between experiments. Fit only the shared
    # N-terminal region on chain A, leaving the other domains free to move.
    "igf1r": (1, 235, ["5U8Q", "6VWG", "6VWI"]),
    "gnrhr": (45, 325, ["9U4W"]),
    "sstr5": (50, 310, ["8X8N", "8ZCJ"]),
    "aplnr": (50, 310, ["7W0N", "7W0O", "8XZG"]),
    "pth1r": (180, 470, ["8FLQ", "8FLR"]),
    "cck1r": (50, 380, ["7MBX", "7MBY"]),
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

    landmarks = {}

    def draw(record, save):
        pdb = record["id"]
        rec = next(iter(record["receptorChains"]))
        if "modeled" in record:
            modeled = record["modeled"]
        else:
            chain = {"7T10": "P", "7T11": "P", "8X8N": "C"}.get(pdb, record.get("peptideChain", "P"))
            start = record.get("peptideStart", 1)
            length = record.get("peptideResiduesModelled", {"7T10": 14, "7T11": 8, "8X8N": 8}.get(pdb))
            modeled = {chain: f"{start}-{start + length - 1}"}
        # Chain A in the ELA deposits is G alpha, outside the receptor pair.
        keep = "+".join([c for c in record["receptorChains"] if not (group == "aplnr" and c == "A")] + list(modeled))
        # CCK-8 has a separate amide at Phe8 and a sulfated tyrosine.
        protein = "(polymer.protein or resn NH2)" if group == "cck1r" else "polymer.protein"
        cmd.remove(f'not chain {keep} or not {protein} or not (alt A+"") or hydro')
        if group == "cck1r":
            for site in ["resn TYS and name OH+S", "(resi 8 and name C) or resn NH2"]:
                pair = cmd.get_model(f"chain P and ({site})")
                if len(pair.atom) != 2 or not pair.bond:
                    raise ValueError(f"Missing {pdb} modification: {site}")
        peptide = "chain " + "+".join(modeled)
        for chain, ranges in modeled.items():
            positions = []
            for span in ranges.split(","):
                first, last = map(int, span.split("-"))
                positions.extend(range(first, last + 1))
            atoms = cmd.get_model(f"chain {chain} and name CA").atom
            if [a.resi for a in atoms] != list(map(str, positions)):
                raise ValueError(f"Check {pdb} peptide coverage on {chain}")
        ligand = cmd.get_model(f"chain {next(iter(modeled))} and name CA").atom
        if pdb == "5U8Q":
            # Operation 2 generates the other half of the biological assembly.
            cmd.create("mate", "bound")
            cmd.alter_state(1, "mate", "(x,y)=(-x,-y)")
        if not poses:
            atoms = cmd.get_model(f"bound and chain {rec} and name CA and resi {low}-{high}").atom
            chains[pdb] = {a.resi: (a.resn, a.coord) for a in atoms}
            ligands[pdb] = np.array([a.coord for a in ligand])
            clouds[pdb] = cmd.get_coords("all")
            if pdb == "5U8Q":
                feet = "chain A and resi 800-900 and name CA"
                landmarks["base"] = cmd.get_coords(feet).mean(0)
                landmarks["axis"] = cmd.get_coords("mate and " + feet).mean(0) - cmd.get_coords("bound and " + feet).mean(0)
            if pdb == "7W0N":
                landmarks["axis"] = cmd.get_coords("chain Q and name CA").mean(0) - cmd.get_coords("chain R and name CA").mean(0)
            return
        cmd.show("cartoon", f"not {peptide}")
        cmd.color("teal_ink", "all")
        cmd.color("amber_ink", peptide)
        if pdb in ("9BP3", "7TYH", "9BQ3"):
            cmd.color("plum_ink", "chain E")
        if group == "cck1r":
            cmd.color("plum_ink", "chain A")
        cmd.show("sticks" if len(ligand) < 20 else "cartoon", peptide)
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
    if "base" in landmarks:
        up = unit(ligand.mean(0) - landmarks["base"])
    if "axis" in landmarks:
        axis = landmarks["axis"]
        x = unit(axis - up * np.dot(axis, up))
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
            if group == "aplnr":
                center = ligand[-8:].mean(0)
            if group == "igf1r":
                center = ligand.mean(0)
                distance = 158
        views.append((name, basis, center, distance))
    for pdb in ids:
        render("atlas", draw, temp, records[pdb])


with TemporaryDirectory() as directory:
    for name in sys.argv[2:] or groups:
        project("amy1" if name == "calcr" else name, Path(directory))
