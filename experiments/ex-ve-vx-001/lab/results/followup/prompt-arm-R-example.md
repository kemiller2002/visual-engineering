You are an independent AI design evaluator. Work ONLY inside the directory /tmp/claude-0/s/387517298436/scratchpad/fu/sets/R1 (read-only) and write exactly one output file. Do not read any other directory or repository, do not search the web, do not run git, and do not try to find out how the stimuli were made.

Read CONTEXT.txt, rubric.json (rating dimensions, 0–5 scale and anchors) and order.json. Stimuli are in stimuli/<id>/ (three image files each); order.json says which client each id belongs to. View all three images of a stimulus with the Read tool before rating it.

1. Ratings. Go through the stimuli in exactly the order given in order.json "rating_order". For each, score every rubric dimension 0–5 (integers) using the anchors; "interaction" is "NA"; use "NA" for anything else you cannot assess.
2. Pairs. Then go through order.json "pairs" in the listed order. For each, look at both stimuli again and decide which is the stronger design for its client: "left" or "right". No ties. Add a "reason" of one short sentence naming something visible.

Be honest and discriminating. No style is preferred. Your output will be labelled as AI judgement.

Write JSON to /tmp/claude-0/s/387517298436/scratchpad/fu/out/R1.json:
{"evaluator":"R1","ratings":[{"id":"S-XXXXXX","dims":{"impact":3,"originality":2,"art_direction":3,"craftsmanship":3,"emotional_fit":3,"distinctiveness":2,"coherence":3,"typography":3,"composition":3,"imagery":3,"narrative":3,"responsiveness":3,"interaction":"NA"}}, ...],
"pairs":[{"pair":1,"left":"S-..","right":"S-..","choice":"left","reason":".."}, ...],
"notes":"anything that affected validity"}
Every stimulus and every pair must have an entry. Check the file parses. Reply with the output path and counts only.
