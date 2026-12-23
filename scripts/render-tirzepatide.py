"""Render the two Sun et al. tirzepatide structures. Optionally pass a local mmCIF directory."""
import json
from pathlib import Path

from render_incretins import render_plate, verify_metadata

plate = json.loads(Path("src/lib/structures/tirzepatide-receptors.json").read_text())
checksums = {entry["id"]: entry["sourceSha256"] for entry in plate["structures"]}
render_plate("tirzepatide", plate, checksums, complex_width=960, roll=14, verify=verify_metadata)
