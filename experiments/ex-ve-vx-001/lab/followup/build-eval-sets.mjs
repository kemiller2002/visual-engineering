// Builds one blind evaluation set per evaluator for the follow-up (RR-VE-VX-2026-0F03).
// Every evaluator gets its own random ids, rating order, pair order and sides.
// Usage: node build-eval-sets.mjs --plan <plan.json> --out <dir> --key <key.json> --seed <n>
//   plan: { files:[...], evaluators:["R1",...], briefs:{ <brief>: { <code>: <captureDir> } } }
//   Codes ending in "'" are duplicates: they must point at the same captureDir as their original.
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

export const nextRandom = (state) => {
  const a = (state + 0x6d2b79f5) | 0;
  const t1 = Math.imul(a ^ (a >>> 15), 1 | a);
  const t2 = (t1 + Math.imul(t1 ^ (t1 >>> 7), 61 | t1)) ^ t1;
  return { state: a, value: ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296 };
};

// Pure seeded stream: returns [values, nextState].
export const draw = (state, n) =>
  Array.from({ length: n }).reduce(([values, s]) => {
    const r = nextRandom(s);
    return [[...values, r.value], r.state];
  }, [[], state]);

export const shuffle = (xs, state) => {
  const [keys, next] = draw(state, xs.length);
  return [xs.map((x, i) => [keys[i], x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x), next];
};

const hexId = (value) => `S-${Math.floor(value * 0xffffff).toString(16).toUpperCase().padStart(6, "0")}`;

const allPairs = (xs) => xs.flatMap((a, i) => xs.slice(i + 1).map((b) => [a, b]));

// Plan for one evaluator: ids, rating order, pairs. Pure.
export const planEvaluator = (briefs, state0) => {
  const stimuli = Object.entries(briefs).flatMap(([brief, codes]) => Object.keys(codes).map((code) => ({ brief, code })));
  const [idValues, s1] = draw(state0, stimuli.length);
  const withIds = stimuli.map((s, i) => ({ ...s, id: hexId(idValues[i]) }));
  const unique = new Set(withIds.map((s) => s.id)).size === withIds.length;
  if (!unique) return planEvaluator(briefs, s1); // re-draw on the rare collision
  const [ratingOrder, s2] = shuffle(withIds, s1);
  const rawPairs = Object.keys(briefs).flatMap((brief) => allPairs(withIds.filter((s) => s.brief === brief)).map(([a, b]) => ({ brief, a, b })));
  const [pairOrder, s3] = shuffle(rawPairs, s2);
  const [sideValues, s4] = draw(s3, pairOrder.length);
  const pairs = pairOrder.map((p, i) => {
    const flip = sideValues[i] < 0.5;
    return { pair: i + 1, brief: p.brief, left: (flip ? p.b : p.a).id, right: (flip ? p.a : p.b).id };
  });
  return { plan: { assignments: withIds, ratingOrder: ratingOrder.map((s) => s.id), pairs }, state: s4 };
};

export const planAll = (evaluators, briefs, seed) =>
  evaluators.reduce(
    ({ plans, state }, evaluator) => {
      const { plan, state: next } = planEvaluator(briefs, state);
      return { plans: { ...plans, [evaluator]: plan }, state: next };
    },
    { plans: {}, state: seed },
  ).plans;

const arg = (argv, name) => argv[argv.indexOf(`--${name}`) + 1];

const main = async (argv) => {
  const plan = JSON.parse(await readFile(arg(argv, "plan"), "utf8"));
  const out = arg(argv, "out");
  const plans = planAll(plan.evaluators, plan.briefs, Number(arg(argv, "seed")));
  await Promise.all(
    Object.entries(plans).map(async ([evaluator, p]) => {
      const dir = join(out, evaluator);
      await mkdir(join(dir, "stimuli"), { recursive: true });
      await Promise.all(
        p.assignments.map(async (s) => {
          const target = join(dir, "stimuli", s.id);
          await mkdir(target, { recursive: true });
          await Promise.all(plan.files.map((f) => cp(join(plan.briefs[s.brief][s.code], f), join(target, f))));
        }),
      );
      const briefOf = Object.fromEntries(p.assignments.map((s) => [s.id, s.brief]));
      await writeFile(join(dir, "order.json"), `${JSON.stringify({ rating_order: p.ratingOrder.map((id) => ({ id, brief: briefOf[id] })), pairs: p.pairs }, null, 1)}\n`);
    }),
  );
  const key = Object.fromEntries(Object.entries(plans).map(([evaluator, p]) => [evaluator, Object.fromEntries(p.assignments.map((s) => [s.id, { brief: s.brief, code: s.code }]))]));
  await writeFile(arg(argv, "key"), `${JSON.stringify({ seed: Number(arg(argv, "seed")), key }, null, 1)}\n`);
  process.stdout.write(`${JSON.stringify(Object.fromEntries(Object.entries(plans).map(([e, p]) => [e, { stimuli: p.assignments.length, pairs: p.pairs.length }])))}\n`);
};

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv.slice(2));
