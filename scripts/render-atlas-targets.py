"""Rebuild atlas targets from reviewed mmCIF files with render_structures."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_structures import camera, center, render


def draw(record, save):
    pdb = record["id"]
    receptor = "chain " + next(iter(record["receptorChains"])) + " and polymer.protein"
    cmd.remove('hydro or solvent or not (alt A+"")')
    lipid = pdb == "5LWY"
    zinc = record["partner"] is None
    protein = pdb == "2V5P"
    if zinc:
        partner = "elem Zn" + (" or resn OLA" if lipid else "")
        if cmd.count_atoms("elem Zn") != 1 or (lipid and cmd.count_atoms("resn OLA and elem C") != 18):
            raise ValueError("Check zinc and oleate")
    else:
        partner = "chain " + record["partner"]
        if len(cmd.get_model(partner + " and name CA").atom) != record["partnerAlphaCarbons"]:
            raise ValueError("Unexpected partner length")
    if not cmd.count_atoms(f"({receptor}) within 5 of ({partner})"):
        raise ValueError("Check chain pairing")
    cmd.remove(f"not (({receptor}) or ({partner}))")
    cmd.show("cartoon", receptor)
    cmd.color("teal_ink", receptor)
    cmd.color("amber_ink", partner)
    if zinc:
        cmd.show("spheres", "elem Zn")
        if lipid:
            cmd.show("sticks", "resn OLA")
            cmd.color("plum_ink", "resn OLA")
        # The C terminus of an adiponectin receptor faces outwards.
        top = center("resi 355-368") - center("resi 110-120")
    else:
        cmd.show("cartoon" if protein or pdb == "6PB1" else "sticks", partner)
        top = center(partner) - center(receptor)
    cmd.set("stick_radius", .32)
    coords = cmd.get_coords(receptor + " and name CA")
    right = coords[15] - coords[60]
    front = np.cross(right, top)
    front /= np.linalg.norm(front)
    top /= np.linalg.norm(top)
    camera("all", top - .24 * front, right)
    if zinc:
        cmd.set("cartoon_transparency", .45)
    save("complex")
    if zinc:
        cmd.hide("cartoon")
        cmd.show("sticks", "byres (polymer.protein within 3 of elem Zn)")
        camera("byres (polymer.protein within 3 of elem Zn)", top, right, 1.42)
        save("site")
        cmd.show("cartoon", receptor)
        cmd.hide("sticks", "polymer.protein")
        camera("all", top, front)
        save("side")
    else:
        camera(partner, -front, right, 1.48)
        save("site")
        cmd.remove("not (" + partner + ")")
        camera("all", top, right, 1.30)
        save("peptide")


if __name__ == "__main__":
    records = json.loads(Path("src/lib/structures/atlas-targets.json").read_text())
    with TemporaryDirectory() as directory:
        for target in sys.argv[2:] or records:
            render("atlas", draw, Path(directory), records[target])
