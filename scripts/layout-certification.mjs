// Validator and metric report for the reference-layout certification suite
// (content/layouts/certification). Pure functions from the suite records to
// findings and metrics. A target is reported as met only when no reference is
// still unknown for it: missing evidence is never counted as success.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const duplicates = (values) => values.filter((value, index) => values.indexOf(value) !== index);

const outside = (allowed) => (values) => (values ?? []).filter((value) => !allowed.includes(value));

const CERTIFICATION_FIELDS = ["representable", "accessibility", "machineOperability"];
const CERTIFICATION_VALUES = ["yes", "no", "partial", "unknown"];
const OVERRIDE_VALUES = ["none", "extended", "custom", "unknown"];
const MECHANISMS = ["prevented", "detected", "reviewed", "unknown"];

const referenceErrors = (suite) => (reference) => {
  const { taxonomy } = suite;
  const certification = reference.certification ?? {};
  const claims = CERTIFICATION_FIELDS.filter((field) => certification[field] !== "unknown");
  return [
    ...outside(taxonomy.layoutModels)(reference.layoutModels).map(
      (model) => `${reference.id}: layout model ${model} is not in the taxonomy`
    ),
    ...outside(taxonomy.behaviors)(reference.behaviors).map(
      (behavior) => `${reference.id}: behavior ${behavior} is not in the taxonomy`
    ),
    ...((reference.layoutModels ?? []).length === 0
      ? [`${reference.id}: at least one layout model is required`]
      : []),
    ...((reference.renderingModes ?? []).length === 0
      ? [`${reference.id}: at least one rendering mode is required`]
      : []),
    ...CERTIFICATION_FIELDS.filter(
      (field) => !CERTIFICATION_VALUES.includes(certification[field])
    ).map((field) => `${reference.id}: certification.${field} is not a recognized value`),
    ...(OVERRIDE_VALUES.includes(certification.customOverride)
      ? []
      : [`${reference.id}: certification.customOverride is not a recognized value`]),
    ...(claims.length > 0 && (certification.evidence ?? []).length === 0
      ? [`${reference.id}: ${claims.join(", ")} claimed without evidence; record unknown instead`]
      : []),
    ...(certification.customOverride !== "unknown" && (certification.evidence ?? []).length === 0
      ? [`${reference.id}: customOverride claimed without evidence; record unknown instead`]
      : [])
  ];
};

export const suiteErrors = (suite) => {
  const references = suite.references ?? [];
  const kinds = references.map((reference) => reference.kind);
  return [
    ...duplicates(references.map((reference) => reference.id)).map(
      (id) => `reference id ${id} is used more than once`
    ),
    ...duplicates(kinds).map((kind) => `reference kind ${kind} appears more than once`),
    ...(references.length < suite.targets.minimumReferences
      ? [`suite has ${references.length} references; ${suite.targets.minimumReferences} are required`]
      : []),
    ...suite.taxonomy.requiredKinds
      .filter((kind) => !kinds.includes(kind))
      .map((kind) => `required reference kind ${kind} is missing`),
    ...references.flatMap(referenceErrors(suite)),
    ...(suite.invalidFixtures ?? [])
      .filter((fixture) => fixture.rejected !== null && !fixture.evidence)
      .map((fixture) => `${fixture.id}: a rejection result needs evidence`)
  ];
};

export const coverageErrors = (coverage) => {
  const classes = coverage.classes ?? [];
  return [
    ...duplicates(classes.map((entry) => entry.id)).map(
      (id) => `prevention class id ${id} is used more than once`
    ),
    ...classes
      .filter((entry) => !MECHANISMS.includes(entry.mechanism))
      .map((entry) => `${entry.id}: mechanism ${entry.mechanism} is not recognized`),
    ...classes
      .filter((entry) => typeof entry.basis !== "string" || entry.basis.trim() === "")
      .map((entry) => `${entry.id}: a basis is required`)
  ];
};

const percent = (count, total) => (total === 0 ? null : Math.round((count / total) * 1000) / 10);

const tally = (values, known) =>
  Object.fromEntries(known.map((value) => [value, values.filter((item) => item === value).length]));

// met: the target is reached and nothing is unknown. not-met: decided values
// already rule it out. unknown: undecided references could still change it.
const verdict = ({ reached, ruledOut, unknown }) =>
  ruledOut ? "not-met" : unknown > 0 ? "unknown" : reached ? "met" : "not-met";

export const metrics = (suite) => {
  const references = suite.references ?? [];
  const total = references.length;
  const representable = tally(
    references.map((reference) => reference.certification.representable),
    CERTIFICATION_VALUES
  );
  const overrides = tally(
    references.map((reference) => reference.certification.customOverride),
    OVERRIDE_VALUES
  );
  const fixtures = suite.invalidFixtures ?? [];
  const rejected = fixtures.filter((fixture) => fixture.rejected === true).length;
  const undecidedFixtures = fixtures.filter((fixture) => fixture.rejected === null).length;
  const customLimit = suite.targets.customOverrideMaxPercent;
  return {
    references: total,
    representable: {
      counts: representable,
      percent: percent(representable.yes, total),
      target: verdict({
        reached: representable.yes === total,
        ruledOut: representable.no + representable.partial > 0,
        unknown: representable.unknown
      })
    },
    customOverride: {
      counts: overrides,
      percent: percent(overrides.custom, total),
      target: verdict({
        reached: percent(overrides.custom, total) < customLimit,
        ruledOut: percent(overrides.custom, total) >= customLimit,
        unknown: overrides.unknown
      })
    },
    invalidFixtures: {
      total: fixtures.length,
      rejected,
      percent: percent(rejected, fixtures.length),
      target: verdict({
        reached: fixtures.length > 0 && rejected === fixtures.length,
        ruledOut: fixtures.some((fixture) => fixture.rejected === false),
        unknown: undecidedFixtures + (fixtures.length === 0 ? 1 : 0)
      })
    },
    designContract: tally(
      references.map((reference) => reference.designContract.representable),
      CERTIFICATION_VALUES
    ),
    layoutModelsExercised: suite.taxonomy.layoutModels.map((model) => ({
      model,
      references: references.filter((reference) => reference.layoutModels.includes(model)).length
    }))
  };
};

export const preventionSummary = (coverage) =>
  tally(
    (coverage.classes ?? []).map((entry) => entry.mechanism),
    MECHANISMS
  );

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));

export const loadCertification = async (root) => {
  const directory = path.join(root, "content", "layouts", "certification");
  return {
    suite: await readJson(path.join(directory, "reference-layouts.json")),
    coverage: await readJson(path.join(directory, "prevention-coverage.json"))
  };
};

const main = async (args) => {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
  const { suite, coverage } = await loadCertification(root);
  const errors = [...suiteErrors(suite), ...coverageErrors(coverage)];
  const result = {
    valid: errors.length === 0,
    errors,
    metrics: metrics(suite),
    prevention: preventionSummary(coverage)
  };
  console.log(
    args.includes("--json")
      ? JSON.stringify(result, null, 2)
      : [
          `layout certification suite: ${result.valid ? "valid" : "invalid"}`,
          ...errors.map((error) => `  ${error}`),
          `  references: ${result.metrics.references}`,
          `  representable target: ${result.metrics.representable.target} (${JSON.stringify(result.metrics.representable.counts)})`,
          `  custom override target: ${result.metrics.customOverride.target} (${JSON.stringify(result.metrics.customOverride.counts)})`,
          `  invalid fixtures rejected: ${result.metrics.invalidFixtures.rejected}/${result.metrics.invalidFixtures.total}, target ${result.metrics.invalidFixtures.target}`,
          `  design contract 1.0.0 representability: ${JSON.stringify(result.metrics.designContract)}`,
          `  prevention mechanisms: ${JSON.stringify(result.prevention)}`
        ].join("\n")
  );
  return result.valid ? 0 : 3;
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
