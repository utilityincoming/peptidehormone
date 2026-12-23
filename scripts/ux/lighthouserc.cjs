// Primary landing pages and the five largest monographs in the measured transfer sample in docs/ux-audit/performance.md.
const paths = [
  "/",
  // Introductory guides tracked in the dedicated sitemap.
  "/what-is-a-peptide-hormone",
  "/glossary",
  "/hormones/insulin",
  "/hormones/glucagon",
  "/hormones/glp-1",
  "/compare/glp-1-vs-insulin",
  "/insights",
  "/pipeline",
  "/hormones/oxytocin",
  "/hormones/retatrutide",
  "/hormones/maridebart-cafraglutide",
  "/hormones/igf-1-lr3",
  "/hormones/mgf",
];
module.exports = {
  ci: {
    collect: {
      url: paths.map((path) => (process.env.AUDIT_URL || "http://127.0.0.1:3100") + path),
      numberOfRuns: 3,
      chromePath: process.env.CHROMIUM_EXECUTABLE_PATH,
      settings: {
        onlyCategories: ["performance"],
        formFactor: "mobile",
        chromeFlags: "--no-sandbox --disable-dev-shm-usage",
      },
    },
    assert: {
      assertions: {
        "largest-contentful-paint": [
          "error",
          { maxNumericValue: 2000, aggregationMethod: "median" },
        ],
        "cumulative-layout-shift": [
          "error",
          { maxNumericValue: 0.05, aggregationMethod: "median" },
        ],
      },
    },
  },
};
