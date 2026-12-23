"""Additional axis geometries and checks for modified peptides and glycoproteins."""
import numpy as np
from pymol import cmd

from render_incretins import unit
from render_structures import camera, center

# First author positions of corresponding intracellular TM3 and TM7 landmarks.
HELICES = {
    "7F55": (146, 294), "7XAV": (139, 308), "8XIP": (154, 319), "8XIR": (140, 309),
    "8ZCJ": (136, 300), "7WKD": (122, 316), "8ZJD": (139, 319), "9U4W": (138, 311),
}


def bond(chain, a, b):
    pair = cmd.get_model(f"chain {chain} and (({a}) or ({b}))")
    if len(pair.atom) != 2 or not pair.bond:
        raise ValueError(f"Missing bond on chain {chain}: {a} to {b}")


def check(record, plates, codes):
    pdb, slug = record["id"], record["ligand"]
    subunits = plates["subunits"]
    # Pasireotide is numbered starting at Phg in all three coordinate files.
    # The SSTR5 deposition models different residue analogs at positions 4–6.
    special = {
        "pt-141": {1: "NLE", 4: "DPN"}, "lanreotide": {4: "DTR"},
        "trh": {1: "PCA", 3: "LPD"}, "gnrh": {1: "PCA"},
        "pasireotide": {1: "004", 2: "DTR", 4: "TY5", 6: "A1D5E"},
    }
    if pdb == "8ZCJ":
        special[slug] = {1: "004", 2: "DTR", 4: "Y", 5: "PHA", 6: "HYP"}
    for chain, span in record["modeled"].items():
        start, end = map(int, span.split("-"))
        seq = plates["sequences"].get(slug)
        if slug == "lh":
            seq = subunits["bovineLHbeta"]
        if slug in ("hcg", "fsh"):
            seq = subunits["alpha" if chain in ("A", "X") else slug + "Beta"]
            if pdb == "4AY9" and chain == "A":
                seq = seq[:16] + "L" + seq[17:]  # Leu17 in the experimental alpha chain
        if slug == "pasireotide":
            seq = seq[1:] + seq[:1]
        offset = {"8ZJD": -210, "1YK1": 3}.get(pdb, 0)
        expected = [(str(i), special.get(slug, {}).get(i, seq[i + offset - 1]))
                    for i in range(start, end + 1)]
        atoms = cmd.get_model(f"chain {chain} and polymer.protein and name CA").atom
        if [(a.resi, codes.get(a.resn, a.resn)) for a in atoms] != expected:
            raise ValueError(f"Check {pdb} chain {chain} against {slug}")
        if slug in ("lanreotide", "anp", "bnp", "cnp"):
            first, last = [a.resi for a in atoms if a.resn == "CYS"]
            bond(chain, f"resi {first} and name SG", f"resi {last} and name SG")
        if slug == "pasireotide":
            bond(chain, "resi 1 and name N", "resi 6 and name C")
        if slug == "trh":
            bond(chain, "resi 3 and name C", "resi 3 and name N2")
        if slug == "gnrh":
            bond(chain, "resi 10 and name C", "resn NH2 and name N")
        if slug == "pt-141":
            # The file lacks a LINK record for the lactam. Join only the existing
            # Asp2 and Lys7 atoms after verifying their deposited separation.
            a, b = "chain L and resi 2 and name CG", "chain L and resi 7 and name NZ"
            if not 1.2 < cmd.get_distance(a, b) < 1.5:
                raise ValueError("Unexpected PT-141 lactam geometry")
            if not cmd.get_model(f"({a}) or ({b})").bond:
                cmd.bond(a, b)
        if slug == "lh":
            for a, b in [(9, 57), (23, 72), (26, 110), (34, 88), (38, 90), (93, 100)]:
                bond(chain, f"resi {a} and name SG", f"resi {b} and name SG")


def peptide_views(ligand, top, right, save, bundle):
    cmd.set("stick_radius", .31)
    if bundle:
        camera(ligand, -np.cross(right, top), right, 1.55)
        save("pocket")
    else:
        camera(ligand, top, right, 1.65)
        save("site")
    cmd.remove("not " + ligand)
    cmd.set("stick_radius", .23)
    camera("all", top, right, 1.23)
    save("peptide")


def draw_signal(record, plates, codes, save):
    pdb, kind = record["id"], record["geometry"]
    ligand = "chain " + "+".join(record["modeled"])
    chains = list(record["modeled"]) + list(record["receptorChains"])
    cmd.remove('not (alt A+"") or hydro or not (polymer.protein or resn NH2) or not chain ' + "+".join(chains))
    check(record, plates, codes)
    cmd.color("teal_ink", "all")
    cmd.color("amber_ink", ligand)
    cmd.show("cartoon", "not " + ligand)
    if kind == "bundle":
        receptor = "chain " + next(iter(record["receptorChains"]))
        tm3, tm7 = HELICES[pdb]
        left = center(f"{receptor} and resi {tm3}-{tm3+2}")
        right_end = center(f"{receptor} and resi {tm7}-{tm7+4}")
        top = unit(center(ligand) - (left + right_end) / 2)
        right = unit(right_end - left)
        cmd.show("sticks", ligand)
        cmd.set("stick_radius", .44)
        camera("all", top - .57 * unit(np.cross(right, top)), right)
        save("complex")
        peptide_views(ligand, top, right, save, True)
    elif kind == "ring":
        top = unit(center("chain A+B and resi 50-100") - center("chain A+B and resi 350-390"))
        right = unit(center("chain B") - center("chain A"))
        cmd.show("sticks", ligand)
        cmd.set("stick_radius", .59)
        camera("all", top, right)
        save("complex")
        peptide_views(ligand, top, right, save, False)
    elif kind == "glycoprotein":
        alpha, beta = record["modeled"]
        cmd.show("cartoon", ligand)
        cmd.color("plum_ink", "chain " + beta)
        right = center("chain " + beta) - center("chain " + alpha)
        top = center(ligand) - center("not " + ligand)
        camera("all", top, right)
        save("complex")
        camera("all", top, np.cross(right, top))
        save("side")
        cmd.remove("not " + ligand)
        camera("all", top, right)
        save("hormone")
    elif kind == "subunit":
        # The bovine LH beta crystal contains no receptor or alpha subunit.
        top = center("resi 32-45") - center("resi 68-80")
        right = center("resi 10-20") - center("resi 85-95")
        cmd.set("cartoon_loop_radius", .48)
        cmd.show("cartoon")
        cmd.show("sticks", "resn CYS and name CA+CB+SG")
        cmd.color("teal_ink", "resn CYS and name CB+SG")
        camera("all", top, right)
        save("complex")
        camera("all", top, np.cross(right, top))
        save("side")
        cmd.hide("cartoon")
        cmd.show("ribbon")
        cmd.set("ribbon_radius", .16)
        cmd.set("stick_radius", .45)
        camera("resn CYS", top, right, 1.45)
        save("bridges")
    else:
        raise ValueError(kind)
