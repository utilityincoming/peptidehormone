// Five largest monographs in the measured transfer sample in docs/ux-audit/performance.md.
const paths = [
  "oxytocin",
  "retatrutide",
  "maridebart-cafraglutide",
  "igf-1-lr3",
  "mgf",
];
module.exports = {
  ci: {
    collect: {
      url: paths.map(
        (slug) =>
          (process.env.AUDIT_URL || "http://127.0.0.1:3100") +
          "/hormones/" +
          slug,
      ),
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
