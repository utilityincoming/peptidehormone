"""Render three matched retatrutide complexes from the verified mmCIF files.

Run from the repo root with PyMOL, NumPy and the project's Sharp installation.
An optional directory argument selects local copies of the RCSB files.
"""
import json
from pathlib import Path

from render_incretins import render_plate

plate = json.loads(Path("src/lib/structures/retatrutide-receptors.json").read_text())
checksums = {
    "8YW3": "e4b2e87379f63a146ed4e26b1316bb0dcb0c078e85678d43e842c5ab21b64354",
    "8YW4": "7263c7e9329f22bbd16fb7a3dd5bc6fb985cf95139c5d6dec321247d9cf1bc1f",
    "8YW5": "6dda6f7e164b81c57c1fe0e6107864493ec3d3e06f26bf7c5d4a1e5d571a8739",
}

render_plate("retatrutide", plate, checksums)
