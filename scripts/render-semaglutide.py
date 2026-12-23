"""Render the Zhang et al. semaglutide complex. Optionally pass a local mmCIF directory."""
import json
from pathlib import Path

from render_incretins import render_plate, verify_metadata


def verify(record, cif):
    verify_metadata(record, cif)
    # The isolated peptide view includes the modeled portion of the Lys26 linker.
    if not any("P LYS 26 P WF1 101" in " ".join(line.split())
               for line in cif.splitlines() if line.startswith("covale")):
        raise ValueError("7KI0 is missing the Lys26–WF1 linkage")


plate = json.loads(Path("src/lib/structures/semaglutide-receptors.json").read_text())
checksums = {entry["id"]: entry["sourceSha256"] for entry in plate["structures"]}
render_plate("semaglutide", plate, checksums, complex_width=960, roll=14, verify=verify, threads=1)
