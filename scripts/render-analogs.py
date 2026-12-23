"""Render 1YY2, 4PL7 and 4PL8. Usage: python -B scripts/render-analogs.py [mmCIF directory] [PDB ID]"""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import camera, center, render

records = json.loads(Path("src/lib/structures/analogs.json").read_text())
codes = dict(zip("ALA CYS ASP GLU PHE GLY HIS ILE LYS LEU MET ASN PRO GLN ARG SER THR VAL TRP TYR".split(),
                 "ACDEFGHIKLMNPQRSTVWY"))


def leuprolide(record, save):
    # NEH is the ethylamide cap following Pro9, not an extra amino acid.
    if cmd.count_states("bound") != record["models"]:
        raise ValueError("Unexpected NMR ensemble size")
    for state in range(1, record["models"] + 1):
        residues = cmd.get_model("chain A and name CA", state=state).atom
        if [a.resn for a in residues] != "PCA HIS TRP SER TYR DLE LEU ARG PRO NEH".split():
            raise ValueError("Check leuprolide stereochemistry and terminal groups")
        if "".join(codes.get(a.resn, {"PCA": "Q", "DLE": "X"}.get(a.resn)) for a in residues[:-1]) != record["sequence"]:
            raise ValueError("Check catalog sequence")
        cap = cmd.get_model("(resi 9 and name C) or (resn NEH and name N)", state=state)
        if len(cap.atom) != 2 or not cap.bond:
            raise ValueError("Missing ethylamide bond")
    cmd.intra_fit("bound and name CA and resi 1-9", record["representative"])
    cmd.create("model1", "bound", record["representative"], 1)
    cmd.remove("hydro")
    cmd.disable("bound")
    cmd.show("sticks", "model1")
    cmd.set("stick_radius", .23)
    cmd.color("amber_ink", "model1")
    cmd.color("teal_ink", "model1 and resi 6+10")
    right = center("model1 and resi 7-9") - center("model1 and resi 1-3")
    top = center("model1 and resi 4-6") - center("model1")
    camera("model1", top, right, 1.24)
    save("monomer")
    camera("model1", np.cross(right, top), right, 1.25)
    save("side")
    # Build one object per deposited backbone so the camera includes all states.
    cmd.delete("model1")
    for i in range(1, record["models"] + 1):
        obj = f"backbone{i}"
        cmd.create(obj, "bound and name N+CA+C and resi 1-9", i, 1)
        cmd.show("sticks", obj)
        primary = i == record["representative"]
        cmd.set("stick_radius", .19 if primary else .055, obj)
        cmd.color("amber_ink" if primary else "teal_ink", obj)
    cmd.delete("bound")
    camera("all", top, right)
    save("ensemble")


def thymosin(record, save):
    # 4PL7 fuses both partners in chain A. The H8–11 segment in 4PL8
    # contacts actin B, outside the selected H34–55 / A pair.
    first, last, start = (record[k] for k in ("first", "last", "start"))
    offset = start - first
    actin = "chain A and resi 1-375"
    ligand = f"chain {record['chain']} and resi {start}-{last + offset}"
    cmd.remove(f'not (alt A+"") or hydro or not polymer.protein or not (({actin}) or ({ligand}))')
    residues = cmd.get_model(f"({ligand}) and name CA").atom
    expected = [(str(i + offset), record["sequence"][i - 1]) for i in range(first, last + 1)]
    if [(a.resi, codes[a.resn]) for a in residues] != expected:
        raise ValueError("Check thymosin segment numbering")
    if len(cmd.get_model(f"({actin}) and name CA").atom) != record["actinCount"] or not cmd.count_atoms(f"({actin}) within 4 of ({ligand})"):
        raise ValueError("Check selected actin partner")
    motif = f"({ligand}) and resi {17 + offset}-{23 + offset}"
    cmd.color("teal_ink", actin)
    cmd.color("amber_ink", ligand)
    cmd.color("plum_ink", motif)
    cmd.show("cartoon", "all")
    cmd.show("sticks", motif)
    cmd.set("stick_radius", .29)
    cmd.set("cartoon_loop_radius", .57, "bound")
    front = unit(center(motif) - center(actin))
    top = center(f"({ligand}) and resi {offset+5}-{offset+8}") - center(f"({ligand}) and resi {offset+22}-{offset+25}")
    right = unit(np.cross(top, front))
    top = unit(np.cross(front, right))
    camera("all", top, right)
    save("complex")
    camera(motif, top, right, 1.7)
    save("site")
    cmd.remove(actin)
    camera("all", top, right, 1.28)
    save("peptide")


with TemporaryDirectory() as temp:
    for pdb, entry in records.items():
        if len(sys.argv) < 3 or sys.argv[2] == pdb:
            render("analogs", leuprolide if pdb == "1YY2" else thymosin, Path(temp), entry)
