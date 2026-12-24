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
        // Slow the connection and CPU for real. The default simulation charges a
        // page led by an image for every font and script loaded before first paint.
        throttlingMethod: "devtools",
        chromeFlags: "--no-sandbox --disable-dev-shm-usage",
      },
    },
    assert: {
      assertions: {
        "largest-contentful-paint": [
          "error",
          // The Core Web Vitals threshold for a good LCP.
          { maxNumericValue: 2500, aggregationMethod: "median" },
        ],
        "cumulative-layout-shift": [
          "error",
          { maxNumericValue: 0.05, aggregationMethod: "median" },
        ],
      },
    },
  },
};
