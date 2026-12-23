"""Render additional, fixed-camera chain selections for the receptor atlas."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_structures import camera, center, render


def highlight(save_view, choices):
    # Recolor the same experimental complex. Never move or remove a partner.
    cmd.set_color("rest_ink", [.55, .64, .68])
    for view, selected, other, color in choices:
        cmd.color("rest_ink", other)
        cmd.color(color, selected)
        save_view(view)


def focus(record, save):
    pdb = record["id"]
    cmd.remove('hydro or not (alt A+"")')
    if pdb == "7F9Y":
        # The deposit starts at Gly0. Ser2 is Ser3 in mature ghrelin.
        pair = cmd.get_model("chain C and ((resi 2 and name OG) or (resn OCA and name C1))")
        if len(pair.atom) != 2 or not pair.bond or cmd.count_atoms("chain C and resn OCA and elem C") != 8:
            raise ValueError("Check Ser3 octanoylation")
        cmd.remove("not (chain C and (resi 0-4 or resn OCA))")
        cmd.show("sticks")
        cmd.set("stick_radius", .21)
        cmd.color("amber_ink", "all")
        cmd.color("plum_ink", "resn OCA")
        cmd.show("spheres", "resi 2 and name OG")
        cmd.set("sphere_scale", .25)
        # Camera axes follow the two branches at the attachment.
        up = cmd.get_coords("resn OCA and name C8")[0] - center("resi 2")
        camera("all", up, center("resi 4") - center("resi 0"), 1.22)
        save("octanoyl")
        return

    keep = {"6SOF": "A+B+C+D+E+F+G+H+I+J+K+L", "8AVF": "A+B+C+D+E+F", "3HHR": "A+B+C"}
    cmd.remove("not polymer.protein or not chain " + keep[pdb])
    cmd.show("cartoon")
    cmd.color("teal_ink", "all")
    if pdb == "3HHR":
        cmd.color("amber_ink", "chain A")
        top = center("chain A") - center("chain B+C and resi 200-230")
        camera("all", top, center("chain B") - center("chain C"), 1.2)
        highlight(save, [("partner-b", "chain B", "chain C", "teal_ink"),
                         ("partner-c", "chain C", "chain B", "teal_ink")])
    elif pdb == "6SOF":
        for a, b in record["pairs"]:
            for chain, key in [(a, "aChain"), (b, "bChain")]:
                if cmd.get_fastastr("chain " + chain).splitlines()[1] != record[key]:
                    raise ValueError(f"Check insulin chain {chain}")
        top = center("chain A+C and resi 1-150") - center("chain B+D and resi 850-917")
        right = center("chain E+F") - center("chain G+H")
        camera("all", np.cross(right, top), right, 1.22)
        highlight(save, [("ef-gh", "chain E+F+G+H", "chain I+J+K+L", "amber_ink"),
                         ("ij-kl", "chain I+J+K+L", "chain E+F+G+H", "amber_ink")])
    elif pdb == "8AVF":
        for chain in record["peptideChains"]:
            if cmd.count_atoms(f"chain {chain} and resi 22-167 and name CA") != 146:
                raise ValueError(f"Check leptin chain {chain}")
        top = center("chain A+C+E") - center("chain B+D+F and resi 780-830")
        right = center("chain A") - center("chain C")
        camera("all", np.cross(right, top), right, 1.22)
        highlight(save, [("leptin-a", "chain A", "chain C+E", "amber_ink")])


if __name__ == "__main__":
    root = Path("src/lib/structures")
    records = [json.loads((root / "axes.json").read_text())["entries"]["3HHR"]]
    for name in ["ghrelin", "leptin", "insulin"]:
        data = json.loads((root / f"{name}.json").read_text())
        row = data if name == "insulin" else data["structures"][0]
        records.append(dict(row, method="ELECTRON MICROSCOPY", citation=row["doi"]))
    with TemporaryDirectory() as directory:
        for record in records:
            if len(sys.argv) < 3 or record["id"] in sys.argv[2:]:
                render("atlas", focus, Path(directory), record)
