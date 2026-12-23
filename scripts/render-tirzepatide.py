"""Render the two Sun et al. tirzepatide structures. Optionally pass a local mmCIF directory."""
import json
from pathlib import Path
import re

from render_incretins import render_plate


def verify(record, cif):
    # The pinned entries use single-line scalar fields for these tags.
    for tag, expected in {
        "_entry.id": record["id"],
        "_struct.title": record["title"],
        "_exptl.method": "ELECTRON MICROSCOPY",
        "_em_3d_reconstruction.resolution": str(record["resolution"]),
        "_citation.pdbx_database_id_DOI": record["doi"],
    }.items():
        field = re.search(rf"^{re.escape(tag)}[ \t]+(.+)$", cif, re.MULTILINE)
        if not field or field.group(1).strip().strip("'") != expected:
            raise ValueError(f"{record['id']} mismatched {tag}")


plate = json.loads(Path("src/lib/structures/tirzepatide-receptors.json").read_text())
checksums = {entry["id"]: entry["sourceSha256"] for entry in plate["structures"]}
render_plate("tirzepatide", plate, checksums, complex_width=960, roll=14, verify=verify)
