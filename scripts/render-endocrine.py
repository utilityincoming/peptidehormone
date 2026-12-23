"""Render receptor complexes. Usage: python -B scripts/render-endocrine.py [mmCIF directory] [slug]"""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import camera, center, render


RESIDUES = dict(zip("ACDEFGHIKLMNPQRSTVWY",
                    "ALA CYS ASP GLU PHE GLY HIS ILE LYS LEU MET ASN PRO GLN ARG SER THR VAL TRP TYR".split()))


def verify_peptide(record, chain):
    # Author numbering can start at 0 (ghrelin), 3 (PYY) or 22 (leptin).
    sequence = record.get("depositedSequence", record["sequence"])
    expected = {str(i): RESIDUES.get(sequence[i - record["firstPosition"]])
                for a, b in record["modeledRanges"] for i in range(a, b + 1)}
    pdb = record["id"]
    if pdb == "7YON":
        expected["36"] = "TYC"
    if pdb in ("7T11", "8X8N"):
        expected.update({"1": "DPN", "4": "DTR", "8": "THO" if pdb == "7T11" else "THR"})
    actual = cmd.get_model(f"chain {chain} and name CA").atom
    if [(a.resi, a.resn) for a in actual] != list(expected.items()):
        raise ValueError(f"{pdb} unexpected modeled peptide {chain}")
    if pdb == "7F9Y":
        check_bond(chain, "2", "OG", "101", "C1", "OCA")
    if pdb == "7DW9":
        check_bond(chain, "9", "C", "10", "N", "NH2")
    cysteines = [i for i, aa in expected.items() if aa == "CYS"]
    if cysteines:
        a, b = cysteines
        check_bond(chain, a, "SG", b, "SG", "CYS")


def check_bond(chain, a, atom, b, other, residue):
    pair = cmd.get_model(f"chain {chain} and ((resi {a} and name {atom}) or "
                         f"(resi {b} and resn {residue} and name {other}))")
    if len(pair.atom) != 2 or not pair.bond:
        raise ValueError(f"Missing bond in chain {chain}, {a}:{atom} to {b}:{other}")


def leptin(record, save):
    cmd.remove("not chain A+B+C+D+E+F or not polymer.protein")
    cmd.show("cartoon")
    cmd.color("teal_ink", "chain B+D+F")
    cmd.color("amber_ink", "chain A+C+E")
    top = center("chain A+C+E") - center("chain B+D+F and resi 780-830")
    right = center("chain A") - center("chain C")
    camera("all", top, right)
    save("complex")
    camera("all", np.cross(right, top), right)
    save("top")
    cmd.remove("not chain A")
    cmd.show("sticks", "resn CYS and name CA+CB+SG")
    cmd.color("yellow", "name SG")
    camera("all", center("resi 22-45") - center("resi 50-70"), right)
    save("hormone")


def gpcr(record, save):
    peptide = "chain " + record["peptideChains"][0]
    cmd.remove(f"not ((chain R and polymer.protein) or ({peptide} and (polymer.protein or resn NH2+OCA+THO+TYC)))")
    cmd.show("cartoon", "chain R")
    cmd.show("sticks", peptide)
    cmd.set("stick_radius", .44)
    cmd.color("teal_ink", "chain R")
    cmd.color("amber_ink", peptide)
    cmd.color("plum_ink", "resn OCA")
    cmd.color("yellow", f"{peptide} and name SG")
    up = unit(center(peptide) - center("chain R"))
    right = center("chain R and resi 95-115") - center("chain R and resi 200-215")
    front = unit(np.cross(right, up))
    camera("all", up - .61 * front, right)
    save("complex")
    cmd.set("stick_radius", .32)
    camera(peptide, -front, right, 1.52)
    save("pocket")
    cmd.remove("chain R")
    cmd.set("stick_radius", .22)
    camera("all", up, right, 1.23)
    save("peptide")


def draw(record, save):
    cmd.remove("hydro")
    for chain in record["peptideChains"]:
        verify_peptide(record, chain)
    if record["id"] == "8AVF":
        leptin(record, save)
    else:
        gpcr(record, save)


with TemporaryDirectory() as temp:
    for slug in ["ghrelin", "pyy", "leptin", "somatostatin", "octreotide", "vasopressin"]:
        if len(sys.argv) < 3 or sys.argv[2] == slug:
            plate = json.loads(Path(f"src/lib/structures/{slug}.json").read_text())
            for entry in plate["structures"]:
                render(slug, draw, Path(temp), dict(entry, sequence=plate["sequence"]))
