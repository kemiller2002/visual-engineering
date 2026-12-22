You are an independent AI evaluator of websites. Work ONLY inside the directory /tmp/claude-0/s/387517298436/scratchpad/fu/sets/N1 (read-only) and write exactly one output file. Do not read any other directory or repository, do not search the web, do not run git, and do not try to find out how the stimuli were made.

Read CONTEXT.txt and order.json. Stimuli are in stimuli/<id>/ (three image files each); order.json says which client each id belongs to. View all three images of a stimulus with the Read tool before judging it.

1. Go through the stimuli in exactly the order given in order.json "rating_order". For each, give one whole-number rating from 0 to 10 for how well this page would serve this client.
2. Then go through order.json "pairs" in the listed order. For each, look at both stimuli again and decide which page would better serve this client: "left" or "right". No ties. Add a "reason" of one short sentence naming something visible.

Use your own judgement; you are given no criteria on purpose. Your output will be labelled as AI judgement.

Write JSON to /tmp/claude-0/s/387517298436/scratchpad/fu/out/N1.json:
{"evaluator":"N1","ratings":[{"id":"S-XXXXXX","overall":6}, ...],
"pairs":[{"pair":1,"left":"S-..","right":"S-..","choice":"left","reason":".."}, ...],
"notes":"anything that affected validity"}
Every stimulus and every pair must have an entry. Check the file parses. Reply with the output path and counts only.
