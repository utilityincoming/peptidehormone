import json
import unittest
from pathlib import Path

from render_examples import render
from share_card import (
    LINKEDIN_LIMIT,
    X_LIMIT,
    parse_facts,
    share_card,
)

ROOT = Path(__file__).resolve().parent
EXAMPLES = json.loads((ROOT / "examples.json").read_text(encoding="utf-8"))
CATALOG = json.loads((ROOT / "catalog-facts.json").read_text(encoding="utf-8"))


class ShareCardTests(unittest.TestCase):
    def test_semaglutide_x_card_keeps_catalog_facts_and_url(self):
        result = share_card(EXAMPLES[0], platform="x")
        self.assertIn("Semaglutide", result.card)
        self.assertIn("~7 days (~165 h)", result.card)
        self.assertIn("Established", result.card)
        self.assertIn("GLP-1 receptor (GLP-1R)", result.card)
        self.assertIn("Ozempic §12.3", result.card)
        self.assertIn("https://peptidehormone.com/hormones/semaglutide", result.card)
        self.assertLessEqual(result.character_count, X_LIMIT)
        self.assertEqual(result.character_count, len(result.card))

    def test_bpc157_does_not_invent_a_half_life(self):
        result = share_card(EXAMPLES[3], platform="linkedin")
        self.assertIn("Not established in the catalog", result.card)
        self.assertIn("Preclinical", result.card)
        self.assertIn("No reliable human half-life is established", result.card)
        self.assertNotRegex(result.card, r"Half-life: ~?\d")
        self.assertIn("Catalog half-life is not established.", result.alt_text)

    def test_alt_text_names_the_same_fields(self):
        result = share_card(EXAMPLES[2], platform="x")
        self.assertNotIn("Unspecified", result.card)
        for fragment in (
            "Oxytocin",
            "~1–6 min",
            "Established",
            "Oxytocin receptor (OXTR)",
            "Pitocin label, Clinical Pharmacology",
            "https://peptidehormone.com/hormones/oxytocin",
        ):
            self.assertIn(fragment, result.alt_text)

    def test_linkedin_includes_citation_url_and_tool_link(self):
        result = share_card(EXAMPLES[4], platform="linkedin")
        self.assertIn("Mounjaro prescribing information §12.3, 2022", result.card)
        self.assertIn(
            "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/215866s000lbl.pdf",
            result.card,
        )
        self.assertIn(
            "https://peptidehormone.com/tools/half-life?molecule=tirzepatide",
            result.card,
        )
        self.assertLessEqual(result.character_count, LINKEDIN_LIMIT)

    def test_rejects_unknown_tier_and_bad_citation(self):
        bad_tier = dict(EXAMPLES[0], evidence_tier="Proven")
        with self.assertRaises(ValueError):
            parse_facts(bad_tier)
        bad_cite = dict(EXAMPLES[0], citation={"label": "Label", "url": "not-a-url"})
        with self.assertRaises(ValueError):
            parse_facts(bad_cite)

    def test_five_examples_fit_both_platforms(self):
        self.assertEqual(len(EXAMPLES), 5)
        slugs = [row["slug"] for row in EXAMPLES]
        self.assertEqual(
            slugs,
            ["semaglutide", "retatrutide", "oxytocin", "bpc-157", "tirzepatide"],
        )
        for row in EXAMPLES:
            for platform, limit in (("x", X_LIMIT), ("linkedin", LINKEDIN_LIMIT)):
                result = share_card(row, platform=platform)
                self.assertLessEqual(result.character_count, limit, row["slug"])
                self.assertTrue(result.alt_text.startswith("Text card for "))

    def test_every_catalog_record_fits_both_platforms(self):
        self.assertGreaterEqual(len(CATALOG), 80)
        for row in CATALOG:
            for platform, limit in (("x", X_LIMIT), ("linkedin", LINKEDIN_LIMIT)):
                result = share_card(row, platform=platform)
                self.assertLessEqual(result.character_count, limit, row["slug"])
                if row.get("half_life") in (None, ""):
                    self.assertIn("Not established in the catalog", result.card)

    def test_examples_md_matches_the_renderer(self):
        recorded = (ROOT / "examples.md").read_text(encoding="utf-8")
        self.assertEqual(recorded, render())


if __name__ == "__main__":
    unittest.main()
