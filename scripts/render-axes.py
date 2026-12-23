"""Render the growth, activin and stress series. Usage: python -B scripts/render-axes.py [mmCIF directory] [PDB ID]"""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import camera, center, render

plates = json.loads(Path("src/lib/structures/axes.json").read_text())
codes = dict(zip("ALA CYS ASP GLU PHE GLY HIS ILE LYS LEU MET ASN PRO GLN ARG SER THR VAL TRP TYR".split(),
                 "ACDEFGHIKLMNPQRSTVWY"))


def verify(chain, ranges, slug):
    sequence = plates["sequences"][slug]
    positions = []
    for interval in ranges.split(","):
        a, b = map(int, interval.split("-"))
        positions.extend(range(a, b + 1))
    atoms = cmd.get_model(f"chain {chain} and polymer.protein and name CA").atom
    if [(a.resi, codes.get(a.resn)) for a in atoms] != [(str(i), sequence[i-1]) for i in positions]:
        raise ValueError(f"Check {slug} chain {chain} against deposited positions")


def gpcr(pdb, peptide, save):
    cmd.show("sticks", peptide)
    cmd.set("stick_radius", .39)
    top = unit(center(peptide) - center("chain R"))
    right = center("chain R and resi 140-155") - center("chain R and resi 200-215")
    if pdb == "8GY7":
        cmd.color("plum_ink", "chain P")
        right = center("chain P") - center("chain R")
    front = unit(np.cross(right, top))
    camera("all", top - .52 * front, right)
    save("complex")
    cmd.set("stick_radius", .31)
    camera(peptide, -front, right, 1.5)
    save("pocket")
    cmd.remove("not " + peptide)
    cmd.set("stick_radius", .22)
    camera("all", top, right, 1.22)
    save("peptide")


def proteins(pdb, ligand, save):
    cmd.show("cartoon", ligand)
    if pdb == "5U8Q":
        # Biological assembly operation 2, (-x,-y,z), applied to the asymmetric unit.
        cmd.create("mate", "bound")
        cmd.alter_state(1, "mate", "(x,y)=(-x,-y)")
        top = center(ligand) - center("chain A and resi 800-900")
        right = center("mate and chain A and resi 800-900") - center("bound and chain A and resi 800-900")
    elif pdb == "3HHR":
        top = center(ligand) - center("chain B+C and resi 200-230")
        right = center("chain B") - center("chain C")
    elif pdb in ("6VWG", "6VWI"):
        top = center("chain A and resi 1-150") - center("chain A and resi 300-450")
        right = center("chain B and resi 300-450") - center("chain A and resi 300-450")
    else:
        first, second = ligand.removeprefix("chain ").split("+")
        right = center("chain " + second) - center("chain " + first)
        top = center("chain A") - center("chain C") if pdb == "1S4Y" else center("chain D") - center("chain C")
    front = unit(np.cross(right, top))
    angles = [unit(top) - .25 * front, -front]
    if pdb not in ("3HHR", "5U8Q"):
        angles.reverse()
    for view, up in zip(("complex", "side"), angles):
        camera("all", up, right)
        save(view)
    if pdb in ("3HH2", "2P6A"):
        cmd.create("fst", "chain C")
    cmd.remove(f"bound and not ({ligand})")
    if pdb == "5U8Q":
        cmd.delete("mate")
    if pdb in ("3HH2", "2P6A"):
        cmd.disable("fst")
    cmd.show("sticks", "bound and resn CYS and name CA+CB+SG")
    cmd.color("yellow", "bound and name SG")
    camera("bound", top, right)
    save("hormone")
    if pdb in ("3HH2", "2P6A"):
        cmd.disable("bound")
        cmd.enable("fst")
        camera("fst", top, right)
        save("follistatin")


def draw(record, save):
    pdb = record["id"]
    chains = list(record["modeled"]) + list(record["receptorChains"])
    cmd.remove('not (alt A+"") or hydro or not polymer.protein or not chain ' + "+".join(chains))
    for chain, ranges in record["modeled"].items():
        verify(chain, ranges, record["ligand"])
    if pdb == "3HH2":
        verify("C", "1-169,175-246,252-288", "follistatin")
        verify("D", "1-80,84-169,174-246,252-287", "follistatin")
    if pdb == "2P6A":
        verify("C", "1-73,76-95,99-170,172-247,250-290", "follistatin")
        verify("D", "1-73,76-95,99-247,250-299", "follistatin")
    ligand = "chain " + "+".join(record["modeled"])
    cmd.color("teal_ink", "all")
    cmd.color("amber_ink", ligand)
    cmd.show("cartoon", "not " + ligand)
    if "R" in record["receptorChains"]:
        gpcr(pdb, ligand, save)
    else:
        proteins(pdb, ligand, save)


with TemporaryDirectory() as temp:
    for pdb, record in plates["entries"].items():
        if len(sys.argv) < 3 or sys.argv[2] == pdb:
            render("axes", draw, Path(temp), record)
