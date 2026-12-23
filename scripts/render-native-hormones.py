"""Render native GIP, glucagon and exendin-4. Optionally pass a local mmCIF directory."""
import json
from pathlib import Path

from render_incretins import render_plate, verify_metadata

for slug in ("gip", "glucagon", "exenatide"):
    plate = json.loads(Path(f"src/lib/structures/{slug}-receptors.json").read_text())
    checksums = {entry["id"]: entry["sourceSha256"] for entry in plate["structures"]}
    render_plate(slug, plate, checksums, complex_width=960, roll=14, verify=verify_metadata, threads=1)
