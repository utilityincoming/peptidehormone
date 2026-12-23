"""Render GLP-1(7–36) amide bound to human GLP-1R from 6X18."""
import json
from pathlib import Path

from render_incretins import render_plate, verify_metadata


def verify(record, cif):
    verify_metadata(record, cif, citation_loop=True)
    if "Glucagon-like peptide-1 (GLP-1)(7-36)NH2" not in cif:
        raise ValueError("6X18 mismatched GLP-1 form")


plate = json.loads(Path("src/lib/structures/glp-1-receptors.json").read_text())
checksums = {entry["id"]: entry["sourceSha256"] for entry in plate["structures"]}
render_plate("glp-1", plate, checksums, complex_width=960, roll=14, verify=verify, threads=1)
