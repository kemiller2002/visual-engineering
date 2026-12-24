// Migration of Product Visual Decision records from 0.1 to 0.2
// (framework/standards/PRODUCT-VISUAL-DECISION.md, "Migrating from 0.1.0").
// Pure functions from a 0.1 record to a 0.2 record plus the list of what the
// migration could not supply. It renames and reshapes; it never invents
// evidence. Whatever 0.2 newly requires and 0.1 did not record is left
// absent and named in `remaining`, so the validator refuses the record until
// someone who knows supplies it.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FROM = { decision: "ve.visual-decision/0.1", review: "ve.visual-review/0.1" };
const TO = { decision: "ve.visual-decision/0.2", review: "ve.visual-review/0.2" };

export const kindOf = (record) =>
  Object.keys(FROM).find((kind) => record?.format === FROM[kind] || record?.format === TO[kind]) ?? null;

export const needsMigration = (record) => Object.values(FROM).includes(record?.format);

export const migrateDecision = (decision) => ({
  record: { ...decision, format: TO.decision, standardVersion: "0.2.0" },
  remaining: decision.designSystem
    ? [
        "designSystem.colorSources: declare every source of color variables (the design system contract, any brand or theme package, application-owned variables) with its prefix and, for packages, its version (PVD-D07)"
      ]
    : []
});

// 0.1 screened the default state wherever color carried a category; that is
// exactly what colorCategoryStates: ["default"] says.
const migrateSurface = ({ colorCarriesCategory, ...surface }) => ({
  ...surface,
  colorCategoryStates: colorCarriesCategory ? ["default"] : []
});

// The part a pair measures is derivable for text. For a non-text pair it is
// taken from the role only when the role says so; otherwise it is left out.
const partOf = (pair) =>
  pair.kind !== "non-text"
    ? "text"
    : /focus/i.test(pair.role)
      ? "focus-indicator"
      : /border|boundary|control/i.test(pair.role)
        ? "control-boundary"
        : null;

const migratePair = (pair) => {
  const part = partOf(pair);
  return part ? { ...pair, part } : pair;
};

export const migrateReview = (review) => {
  const contrast = (review.contrast ?? []).map(migratePair);
  const zoomed = (review.captures ?? []).filter((capture) => (capture.zoom ?? 100) !== 100);
  const unparted = contrast.filter((pair) => !pair.part);
  const unsourced = contrast.filter((pair) => pair.kind === "non-text" && !pair.source);
  return {
    record: {
      ...review,
      format: TO.review,
      standardVersion: "0.2.0",
      surfaces: (review.surfaces ?? []).map(migrateSurface),
      contrast
    },
    remaining: [
      ...((review.surfaces ?? []).some((surface) => surface.colorCarriesCategory)
        ? [
            "surfaces[].colorCategoryStates: migrated to [\"default\"]; name the states where color actually carries a category and capture screening for each (PVD-E07)"
          ]
        : []),
      ...zoomed.map(
        (capture) =>
          `captures ${capture.id}: record zoomMethod, and for device-pixel-ratio also layoutViewport and devicePixelRatio (PVD-E05)`
      ),
      ...unparted.map((pair) => `contrast ${pair.element}: record which part was measured (PVD-R04)`),
      ...unsourced.map(
        (pair) => `contrast ${pair.element}: record the CSS property the color was read from (PVD-R04)`
      ),
      "contrastScope: state which parts were measured and which were not, with reasons (PVD-R09)",
      "unmeasuredElements: list every element that could not be measured, or an empty list (PVD-R09)",
      "tokenUsage.sources and tokenUsage.unclassifiedReferences: one checked entry per declared color source (PVD-V02)",
      "decision.sha256: the migrated decision file has a new digest (PVD-R02)"
    ]
  };
};

export const migrate = (record) => {
  const kind = kindOf(record);
  return kind === null
    ? { record, remaining: ["not a Product Visual Decision record"] }
    : !needsMigration(record)
      ? { record, remaining: [] }
      : kind === "decision"
        ? migrateDecision(record)
        : migrateReview(record);
};

const main = async ([input, output]) => {
  if (!input) {
    console.error("usage: visual-review-migrate.mjs INPUT.json [OUTPUT.json]");
    return 2;
  }
  const result = migrate(JSON.parse(await readFile(input, "utf8")));
  if (output) await writeFile(output, `${JSON.stringify(result.record, null, 2)}\n`);
  else console.log(JSON.stringify(result.record, null, 2));
  result.remaining.forEach((item) => console.error(`still to supply: ${item}`));
  return 0;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
