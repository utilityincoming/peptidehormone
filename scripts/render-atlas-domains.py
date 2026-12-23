"""Rebuild the receptor domains and IGF-2 occupancy views from reviewed mmCIFs."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_structures import camera, center, render


def draw(row, save):
    pdb = row["id"]
    if cmd.count_states("bound") != row.get("models", 1):
        raise ValueError("Unexpected model count")
    # For the NMR ensemble all three views show the first conformer.
    cmd.frame(1)
    receptors = "chain " + "+".join(row["receptorChains"])
    partners = row["partnerChains"]
    keep = "+".join([*row["receptorChains"], *partners])
    cmd.remove(f'not chain {keep} or not polymer.protein or hydro or not (alt A+"")')
    cmd.show("cartoon")
    cmd.color("teal_ink", receptors)
    for chain, count in partners.items():
        if (len(cmd.get_model(f"chain {chain} and name CA").atom) != count
                or not cmd.count_atoms(f"chain {chain} within 5 of ({receptors})")):
            raise ValueError(f"Review {pdb} partner {chain}")
        cmd.color("amber_ink", "chain " + chain)
    coords = cmd.get_coords(f"{receptors} and name CA", state=1)
    if pdb in ("8VJB", "8VJC"):
        top = center("chain A+B and resi 1-150") - center("chain A+B and resi 850-900")
        right = center("chain A and resi 1-150") - center("chain B and resi 1-150")
        cmd.color("sky_ink", "chain B")
    elif partners:
        top = center("chain B") - center("chain A")
        right = coords[10] - coords[-10]
    else:
        # Orient the isolated domains along their principal axes.
        _, _, axes = np.linalg.svd(coords - coords.mean(axis=0), full_matrices=False)
        top, right = axes[:2]
        if top @ (coords[0] - coords[-1]) < 0:
            top = -top
        if right @ (coords[12] - coords[-12]) < 0:
            right = -right
    front = np.cross(right, top)
    camera("all", top, right)
    save("complex")
    camera("all", top, front)
    save("side")
    camera("all", front, right)
    save("top")


if __name__ == "__main__":
    records = json.loads(Path("src/lib/structures/atlas-domains.json").read_text())
    with TemporaryDirectory() as directory:
        for key in sys.argv[2:] or records:
            render("atlas", draw, Path(directory), records[key])
