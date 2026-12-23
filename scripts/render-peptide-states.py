"""Render selected deposited states. Pass an optional mmCIF directory and PDB ID."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import camera, center, render

records = json.loads(Path("src/lib/structures/peptide-states.json").read_text())
codes = dict(zip("ALA CYS ASP GLU PHE GLY HIS ILE LYS LEU MET ASN PRO GLN ARG SER THR VAL TRP TYR".split(),
                 "ACDEFGHIKLMNPQRSTVWY"))
codes["FME"] = "M"


def check_chain(selection, first, sequence, state=1):
    atoms = cmd.get_model(f"({selection}) and polymer.protein and name CA", state=state).atom
    if [(int(a.resi), codes[a.resn]) for a in atoms] != list(enumerate(sequence, first)):
        raise ValueError(f"Unexpected sequence or author numbering in {selection}")


def principal(selection):
    xyz = cmd.get_coords(selection, 1)
    _, _, axes = np.linalg.svd(xyz - xyz.mean(axis=0), full_matrices=False)
    return axes[1], axes[0]


def nmr(record, save):
    thymosin = record["slug"] == "thymosin-alpha-1"
    first = 2 if record["id"] == "2L9I" else 1
    if cmd.count_states("bound") != record["models"]:
        raise ValueError("Check ensemble size")
    for i in range(1, record["models"] + 1):
        check_chain("chain A", first, record["sequence"], i)
    if thymosin and cmd.count_atoms("resn ACE and name C") != 1:
        raise ValueError("Missing acetyl group")
    cmd.remove("hydro")
    cmd.intra_fit("bound and name CA", record["representative"])
    cmd.create("model1", "bound", record["representative"], 1)
    cmd.disable("bound")
    cmd.color("amber_ink", "model1")
    focus = "resn ACE or resn SER and resi " + str(first) if thymosin else "resi 14"
    cmd.color("teal_ink", f"model1 and ({focus})")
    cmd.show("cartoon", "model1")
    cmd.show("sticks", f"model1 and ({focus})")
    if not thymosin:
        cmd.show("spheres", "model1 and resi 14 and name CA")
        cmd.set("sphere_scale", .58)
    cmd.set("stick_radius", .29)
    cmd.set("cartoon_loop_radius", .58, "model1")
    top, right = principal("model1 and name CA")
    if np.dot(right, center("model1 and resi 20-24") - center("model1 and resi 2-5")) < 0:
        right = -right
    camera("model1", top, right, 1.21)
    save("monomer")
    cmd.hide("spheres", "model1")
    cmd.hide("cartoon", "model1")
    cmd.show("sticks", "model1")
    cmd.set("stick_radius", .2)
    camera("model1", np.cross(top, right), right, 1.16)
    save("side")
    cmd.delete("model1")
    for i in range(1, record["models"] + 1):
        obj = f"backbone{i}"
        cmd.create(obj, "bound and name N+CA+C and polymer.protein", i, 1)
        primary = i == record["representative"]
        cmd.color("amber_ink" if primary else "teal_ink", obj)
        cmd.set("stick_radius", .24 if primary else .065, obj)
        cmd.show("sticks", obj)
    cmd.delete("bound")
    camera("all", top, right)
    save("ensemble")


def adiponectin(record, save):
    # Use the common span and first alternate position across all three chains.
    cmd.remove('not (polymer.protein and resi 109-244 and alt A+"")')
    for chain, color in zip("ABC", ["amber", "teal", "plum"]):
        check_chain("chain " + chain, 109, record["sequence"])
        cmd.color(color + "_ink", "chain " + chain)
    cmd.show("cartoon")
    up = center("chain A") - center("all")
    right = center("chain C") - center("chain B")
    camera("all", up, right)
    save("complex")
    camera("all", np.cross(up, right), right)
    save("side")
    cmd.remove("not chain A")
    camera("all", up, right)
    save("domain")


def formyl(record, save):
    cmd.remove("not chain L+R")
    check_chain("chain L", 1, record["sequence"])
    if not cmd.count_atoms("chain L and resn FME and resi 1 within 4 of chain R"):
        raise ValueError("Check formylmethionine at FPR2")
    cmd.color("amber_ink", "chain L")
    cmd.color("teal_ink", "chain R")
    cmd.color("plum_ink", "chain L and resi 1")
    cmd.show("cartoon")
    cmd.show("sticks", "chain L")
    cmd.set("stick_radius", .28)
    up = unit(center("chain L") - center("chain R"))
    right = center("chain L and resi 13-15") - center("chain L and resi 1-3")
    camera("all", up, right)
    save("complex")
    cmd.hide("cartoon", "chain R")
    cmd.show("sticks", "byres (chain R within 4 of (chain L and resi 1-4))")
    cmd.hide("everything", "chain L and resi 7-15")
    camera("(chain L and resi 1-6) or (byres (chain R within 4 of (chain L and resi 1-4)))", up, right, 1.22)
    save("pocket")
    cmd.remove("chain R")
    cmd.show("sticks", "chain L")
    cmd.show("cartoon", "chain L")
    camera("all", up, right)
    save("peptide")


def glutathione(record, save):
    # The two GSH components have different disulfide partners in these records.
    cmd.remove("not (polymer.protein or resn GSH)")
    pair = record["id"] == "1GRA"
    partner = "resi 482 and name SG2" if pair else "resi 58 and name SG"
    bond = cmd.get_model(f"(resi 481 and name SG2) or ({partner})")
    if len(bond.atom) != 2 or not bond.bond or cmd.count_atoms("resn GSH") != 40:
        raise ValueError("Check glutathione disulfide")
    cmd.color("teal_ink", "all")
    cmd.color("amber_ink", "resn GSH")
    cmd.color("plum_ink", "resn GSH+CYS and resi 58+481+482 and elem S")
    cmd.show("cartoon", "polymer.protein")
    cmd.show("sticks", "resn GSH or resi 58")
    cmd.show("spheres", "resn GSH+CYS and resi 58+481+482 and elem S")
    cmd.set("sphere_scale", .3)
    cmd.set("stick_radius", .25)
    up = np.array([0., 0., 1.])
    right = np.array([0., -1., 0.])
    # Cut away the surrounding ribbon to expose both sulfur partners.
    cmd.hide("cartoon")
    camera("resn GSH or resi 58", up, right, 1.23)
    save("complex")
    camera("resn GSH or resi 58", np.array([.88, 0., .48]), right, 1.22)
    save("bond")
    cmd.show("cartoon", "polymer.protein")
    front = cmd.get_coords("resn GSH").mean(axis=0) - center("polymer.protein")
    camera("all", up, np.cross(up, front))
    save("enzyme")


with TemporaryDirectory() as tmp:
    for pdb, entry in records.items():
        if len(sys.argv) < 3 or sys.argv[2] == pdb:
            draw = {"6U66": adiponectin, "7WVX": formyl, "1GRA": glutathione, "1GRE": glutathione}.get(pdb, nmr)
            render("peptide-states", draw, Path(tmp), entry)
