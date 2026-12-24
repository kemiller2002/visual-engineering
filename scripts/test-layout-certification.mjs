import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {
  coverageErrors,
  loadCertification,
  metrics,
  preventionSummary,
  suiteErrors
} from "./layout-certification.mjs";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { suite, coverage } = await loadCertification(root);

const withReference = (index, change) => ({
  ...suite,
  references: suite.references.map((reference, position) =>
    position === index ? change(reference) : reference
  )
});
const certify = (values) => (reference) => ({
  ...reference,
  certification: { ...reference.certification, ...values }
});
const everyReference = (values) => ({
  ...suite,
  references: suite.references.map(certify(values))
});
const evidence = [{ kind: "observed", reference: "test" }];

test("the committed suite and coverage taxonomy are valid", () => {
  assert.deepEqual(suiteErrors(suite), []);
  assert.deepEqual(coverageErrors(coverage), []);
});

test("the suite meets the intake's size and diversity floor", () => {
  assert.ok(suite.references.length >= 20);
  suite.taxonomy.requiredKinds.forEach((kind) =>
    assert.ok(suite.references.some((reference) => reference.kind === kind), kind)
  );
  metrics(suite).layoutModelsExercised.forEach(({ model, references }) =>
    assert.ok(references > 0, `layout model ${model} is exercised by a reference`)
  );
});

test("no target is reported as met while references are unassessed", () => {
  const result = metrics(suite);
  assert.equal(result.representable.target, "unknown");
  assert.equal(result.customOverride.target, "unknown");
  assert.equal(result.representable.counts.unknown, suite.references.length);
});

test("the invalid-fixture target reflects recorded rejections", () => {
  assert.equal(metrics(suite).invalidFixtures.target, "met");
  const escaped = {
    ...suite,
    invalidFixtures: suite.invalidFixtures.map((fixture, index) =>
      index === 0 ? { ...fixture, rejected: false } : fixture
    )
  };
  assert.equal(metrics(escaped).invalidFixtures.target, "not-met");
  assert.equal(metrics({ ...suite, invalidFixtures: [] }).invalidFixtures.target, "unknown");
});

test("targets resolve only from decided values", () => {
  const all = metrics(everyReference({ representable: "yes", customOverride: "none", evidence }));
  assert.equal(all.representable.target, "met");
  assert.equal(all.customOverride.target, "met");

  const one = metrics(withReference(0, certify({ representable: "no", evidence })));
  assert.equal(one.representable.target, "not-met", "one decided failure rules the target out");

  const custom = metrics({
    ...suite,
    references: suite.references.map((reference, index) =>
      certify({ customOverride: index < 3 ? "custom" : "none", evidence })(reference)
    )
  });
  assert.equal(custom.customOverride.target, "not-met", "3 of 22 is over ten percent");
});

test("a certification claim without evidence is refused", () => {
  const claimed = withReference(0, certify({ representable: "yes" }));
  assert.equal(suiteErrors(claimed).length, 1);
  assert.match(suiteErrors(claimed)[0], /claimed without evidence/);
  assert.deepEqual(suiteErrors(withReference(0, certify({ representable: "yes", evidence }))), []);
});

test("structure errors are reported", () => {
  const missing = {
    ...suite,
    references: suite.references.filter((reference) => reference.kind !== "calendar")
  };
  assert.ok(suiteErrors(missing).some((error) => error.includes("calendar")));
  const unknownModel = withReference(0, (reference) => ({
    ...reference,
    layoutModels: [...reference.layoutModels, "masonry"]
  }));
  assert.ok(suiteErrors(unknownModel).some((error) => error.includes("masonry")));
  const small = { ...suite, references: suite.references.slice(0, 19) };
  assert.ok(suiteErrors(small).some((error) => error.includes("20 are required")));
});

test("prevention classes carry a recognized mechanism and a basis", () => {
  const summary = preventionSummary(coverage);
  assert.equal(
    Object.values(summary).reduce((sum, count) => sum + count, 0),
    coverage.classes.length
  );
  const bad = {
    ...coverage,
    classes: [{ id: "PRV-99", defectClass: "x", mechanism: "guaranteed", basis: "" }]
  };
  assert.equal(coverageErrors(bad).length, 2);
});
