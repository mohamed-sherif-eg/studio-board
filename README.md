# Studio Board

A single-file Cloudflare Worker that takes one brief in Arabic and returns one drafted deliverable. A second pass reads the draft before it reaches you: it has to either name specific problems in the text or check it line by line and find none. How far that rule actually reaches is set out below, including the cases where a draft gets through without it.

I am an architectural engineering student in Alexandria, not a software engineer. I built this for my own coursework, because what I kept getting from AI was a confident first draft that missed the brief, invented a reference, or hid a weak argument behind a good sentence. Finding those faults is the work. This tool tries to do that part before the draft reaches me.

## The problem it is built around

A drafting tool that always produces something is easy to build and hard to trust. The useful question is not "can it write a paragraph" but "will it stop". This one is arranged around stopping: a plan you approve before anything runs, a reviewer that has to be specific, and a check on the fix rather than on the promise of a fix.

It is about 3,500 lines in one `worker.js`. There is no build step and no framework. State lives in Cloudflare D1, file bytes live in D1 as chunks, and the models are free-tier APIs.

## What one job looks like

1. **Brief.** You paste one task in Arabic, up to 1,500 characters, optionally with a file up to 2 MB (PDF, image, text, Markdown, CSV, Word or Excel). A short video request is read as a request for a script, not for a video.
2. **Plan.** A planner either asks two or three short questions or proposes two to five steps with the desk and the deliverable for each. Nothing is written until you approve or edit that plan.
3. **Draft.** One writing pass produces the deliverable. The plan is passed into that pass as an internal note, so it shapes the text but does not appear in it.
4. **Review.** A separate call reads the draft against the brief. For anything over 400 characters it must return at least two comments that quote a line and name the fault, or return a line-by-line list certifying that it found none. Anything shorter can pass without comments.
5. **Answer and check.** The writer answers each comment and may rewrite the whole draft. A further call then judges each answer against the revised text. A fix that was claimed but not made keeps the comment open. A reply that cites a year not present in the material keeps it open. Three or more "based on" attributions in one draft keep every comment open.
6. **Park.** If a provider is out of quota or the reviewer cannot answer, the job stops as `review_wait` with the draft saved. It resumes when the waiting page is opened or a new task is sent.

Output is one file: Markdown, a single HTML page, CSV, or a PNG image. If the brief asks for a specific number of points and the draft has fewer, it tries once to add the missing ones and then stops rather than deliver a short list.

## What the review step enforces, and what it only asks for

Enforced in code:

- at least two comments for a draft over 400 characters, or a `CLEAN` verdict with a `checked` entry for every point;
- every comment must be closed by a judged answer, not by a reply existing;
- the judgement looks at the revised text, so "I removed the claim" fails if the claim is still there;
- a cited year that is not in the attached material fails the answer;
- a point count below what the brief asked for blocks delivery.

Asked for in the prompt but not checked in code: the reviewer is told to quote a line that exists in the draft. That quote is not compared against the text mechanically. The comment can still be specific and wrong about where the line is.

## Sources

If the brief looks like research, the worker searches. With a Tavily key it uses Tavily; without one it falls back to DuckDuckGo's HTML results, then to Arabic Wikipedia. Candidate links are fetched and must return a success status before they are offered to the draft.

A link is only counted as supporting a point when a model returns a sentence from the fetched snippet, that sentence appears literally in the snippet, and it shares at least two content words with the point. Quotes are compared after normalising Arabic letters, so a fabricated quote fails.

Without a Tavily key the snippets are empty, so there is nothing to match and the support check cannot run. In that case links are checked only for opening, and the draft says so.

## What it does not do

- **The reviewer is usually the same model.** It is a separate call with a reviewer prompt and a stricter rule set, and the provider order is the same each time, so in practice the writer and the reviewer are often the same model. Independence here is procedural, not a second opinion from a different system.
- **It does not execute the plan step by step.** The plan shapes one writing pass. It is not a set of desks each doing its own part, and the extra desks on the team page are mostly labels.
- **It does not check whether a claim is true.** It checks that a quoted sentence exists in the snippet it cites. A real quote from a weak source passes.
- **It cannot make video or audio.** A video request comes back as a script.
- **A draft can ship with open comments.** On the first pass, an open comment stops the job. Once the reviewer has rejected a draft and the rewrite has been accepted, remaining open comments no longer block delivery; the delivery note says how many stayed open.
- **The two-comment rule can block a good draft.** A clean draft gives the reviewer little to say, and too few comments is treated as a failure. This is a known rough edge.
- **Nothing resumes by itself.** There is no scheduled handler. A parked job waits for a page load or a new task.
- **A job is capped at 150 seconds.** Long jobs stop and save a draft instead of running on.
- **No tests.** The checks in this file are the tests. There is no test suite, and I would not describe it as tested beyond the cases I ran by hand.
- **No local mode and no accounts.** It needs Workers, D1 and the Workers AI binding, and it is built for one person. Access is one shared key, with one-use enrolment links if you want a second device.

## Running it

You need a Cloudflare account and `wrangler` on your machine.

```bash
npm install -g wrangler
wrangler login
wrangler d1 create studio-board
```

Copy the example config, then put the `database_id` that the command printed into it:

```bash
cp wrangler.toml.example wrangler.toml
```

The config needs two bindings: `DB` for D1 and `AI` for Workers AI. Tables are created on the first request, so there is no migration step.

Set the secrets:

```bash
wrangler secret put SEED_KEY          # admin routes and the first office key
wrangler secret put GROQ_KEY          # any one provider is enough to start
wrangler secret put GEMINI_KEY        # optional
wrangler secret put OPENROUTER_KEY    # optional
wrangler secret put TAVILY_KEY        # optional, gives the source check snippets to work with
```

Then deploy and set the office key. This key is what the pages ask for, and it is stored hashed, so this call is the only way to set the first one:

```bash
wrangler deploy
curl -X POST https://<your-worker>.workers.dev/api/intake/pass \
  -H "x-seed-key: $SEED_KEY" \
  -H "content-type: application/json" \
  -d '{"next":"a-key-you-choose"}'
```

Open the worker URL, type that key into the field on the page, and send a task. The first thing you will get is questions or a plan, not a draft.

Provider models as they stand in the code: Gemini `gemini-flash-latest`, Groq `openai/gpt-oss-120b`, OpenRouter `google/gemma-4-26b-a4b-it:free`, and Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast` as the last fallback. Free tiers change; check those names before you rely on them.

## Pages and routes

Pages, all in Arabic and marked `noindex`: `/` (room and the intake form), `/plan`, `/team`, `/waiting`, `/deliveries`, `/deliverables`, `/archive`, `/quotes`, `/promises`, `/spec`, `/report`, `/v2`.

JSON: `/api/intake`, `/api/plan/pending`, `/api/plan/answers`, `/api/plan/approve`, `/api/job/view`, `/api/office`, `/api/board`, `/api/facts`, `/api/eval`, `/api/report`, `/api/delivery`.

Admin, all requiring `x-seed-key`: `/api/admin/*` (enrolment links, key rotation, sessions, review probe, media, search, extract, artifact delete). `/api/llm` is a small passthrough to Workers AI and requires its own `BOARD_KEY`.

## What is in here that does not run

The schema still creates the `pub_*` and `publish_approvals` tables from an earlier attempt at a publisher, and the example config lists Google and LinkedIn client IDs. Nothing reads or writes those tables, and no route posts anywhere. They are leftovers, not a feature in progress. Delete the tables from the schema if you want a clean file.

## Status

Working for the case I use it for: one Arabic brief, a plan I approve, a draft, a review I can read, and a file at the end. That is one person's use, by hand, on coursework. There is no benchmark and no test suite, so "working" means it has not failed me yet, not that it is reliable. The parts I would call unfinished are the reviewer's independence from the writer, the way a clean draft can be blocked by the two-comment rule, and the absence of any real test suite.

## License

MIT. See `LICENSE`.
