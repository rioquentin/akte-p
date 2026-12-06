# AKTE P — Content schema (shared by all case writers)

A gamified study tool for a German 2nd-year Logopädie student, exam **Allgemeine Psychologie und Klinische Psychologie** (in 2 days).
Theme: **true crime / detective puzzle book**. Each chapter of the exam syllabus (`erwartungshorizont.txt`) is one fictional case ("Fall").
The player is "du" — a new investigator (Kommissaranwärterin) at the fictional "Abteilung für Verhaltensanalyse" in the fictional city **Nebelbrück**.

## Non-negotiables
1. **All content in German** (correct, natural German; Fachbegriffe exactly as the syllabus spells them, e.g. „Erleben“, „Rosenthal-Effekt“, „SORCK-Modell“). Use „…“ quotes inside strings.
2. **Psychology must be textbook-correct and exam-ready.** The story is the wrapper; every `evidence` definition must be something she could write in the exam. When in doubt, use the standard German-textbook formulation (Zimbardo/Gerrig, Myers, Lohaus). Never invent studies, numbers or names.
3. **Fictional cases only.** No real crimes, no real victims, no gore, nothing sexual. Tone: cozy-noir detective puzzle book — atmospheric, clever, a bit witty. Crimes like theft, forgery, sabotage, disappearances that end well, fraud, anonymous letters.
4. **Cover every syllabus bullet assigned to your case.** Each bullet must be taught by ≥1 `evidence` step AND tested by ≥1 question step.
5. Where useful, add `praxis`: a short link to logopedic practice (speech therapy with children/adults). The student values this.
6. Short texts. She struggles with long reading. story ≤ 70 words, definition ≤ 60 words, explanation ≤ 50 words.

## Recurring cast (use them, keep them consistent)
- **Hauptkommissar Otto Brandt** — gruff old-school mentor, trusts his gut, often commits classic psychological errors (useful for showing biases).
- **Dr. Lena Vogt** — Polizeipsychologin, calm, precise; she is the one who names and explains concepts.
- **Kai Demir** — young colleague, forensics/IT, enthusiastic, argues with „Alltagspsychologie“.
- Case-specific characters (suspects, witnesses) are yours to invent; give them memorable names.

## File format: `data/fallN.json`
```json
{
  "id": "fall3",
  "nr": 3,
  "title": "Der falsche Verdächtige",
  "tagline": "One-line teaser, max 12 words",
  "thema": "Beobachtungs- und Beurteilungsfehler",
  "erwartungshorizont": ["exact bullet text(s) from the syllabus this case covers"],
  "theoretiker": ["Freud"],
  "steps": [ ... ],
  "epilog": "2-4 sentences closing the story after the deduction."
}
```
`theoretiker` = names from this list only, that the case teaches: Freud, Watson, Skinner, Rogers, Piaget, Havighurst, Ainsworth, Bandura, Köhler, Watzlawick, Schulz von Thun, Asch, Milgram, Festinger, Sapir/Whorf (also Chomsky if relevant).

### Step kinds
Every question step needs a unique `id` like `f3-q01`; every evidence step an `id` like `f3-e01`.

- **story** — narrative beat. `{"kind":"story","speaker":"Dr. Lena Vogt","text":"..."}` (`speaker` optional; omit for narrator)
- **evidence** — a concept to learn, shown as a „Beweisstück“ card that goes into her notebook.
  `{"kind":"evidence","id":"f3-e01","term":"Halo-Effekt","definition":"exam-ready definition","beispiel":"example tied to the story","merke":"optional short mnemonic / Eselsbrücke","praxis":"optional logopedic relevance"}`
- **mc** — multiple choice, 3–4 options, `answer` = index of correct option (engine shuffles). Wrong options must be plausible (typical confusions!).
  `{"kind":"mc","id":"f3-q01","question":"...","options":["...","...","..."],"answer":1,"explanation":"why"}`
- **tf** — true/false. `{"kind":"tf","id":"f3-q02","statement":"...","answer":false,"explanation":"..."}`
- **match** — pairing, 3–5 pairs (term ↔ definition/example/person). `{"kind":"match","id":"f3-q03","question":"Ordne zu: ...","pairs":[["left","right"],["left","right"],["left","right"]]}`
- **order** — put in correct sequence, 3–6 items listed IN CORRECT ORDER (engine shuffles). `{"kind":"order","id":"f3-q04","question":"...","items":["first","second","third"],"explanation":"..."}`
- **open** — exam-style written question („Erklären Sie…“, „Grenzen Sie … voneinander ab“), she answers mentally/in a textbox, then sees the model answer and rates herself. `{"kind":"open","id":"f3-q05","question":"...","model":["key point 1","key point 2","..."]}`
- **deduction** — the case finale: a multiple-choice that solves the case BY applying the concepts. Same fields as mc. Exactly one, as the LAST step.

### Structure rules
- Start with 1–2 story steps (the hook).
- Pattern: story → evidence → question(s) → story → evidence → question … Every evidence is checked by a question within the next 3 steps. Vary question kinds (use all of mc, tf, match, order where it fits).
- Then a „Verhör“ block near the end: 2–3 `open` questions phrased like the real exam (use the syllabus verbs: erklären, darlegen, abgrenzen, anhand von Beispielen…).
- End with exactly one `deduction`.
- Size: 20–32 steps (big cases may go to 38). Roughly 6–12 evidence, ≥10 question steps.
- Make the deduction feel like a real "aha": the culprit/solution is only visible if you understand the concept.

Validate your JSON (e.g. `node -e "JSON.parse(require('fs').readFileSync('data/fallN.json','utf8'))"`) before finishing.
