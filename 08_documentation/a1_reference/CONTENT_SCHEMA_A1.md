# Chapter content schema (single source of truth)

One JSON file per episode: `02_content/A1/ep{NN}.json` (NN = playlist position, 01–64).
The same file feeds the print PDF, the screen PDF and the interactive web edition.
All text is UTF-8 with correct German characters (ä ö ü ß „…“). German quotes: „…“.

```jsonc
{
  "episode": 25,                       // playlist position (int)
  "video_id": "tNrwiUGHMiU",
  "video_title": "Emotions in Slow German",   // exact YouTube title
  "duration_s": 1022,
  "title_de": "Wie fühlst du dich?",   // short German chapter title (Netzwerk-style, 2–5 words)
  "title_en": "Emotions",              // short English subtitle
  "hook": "2–3 sentence editorial hook in English that makes the learner want to watch.",
  "study_time_min": 120,               // estimate
  "outcomes": [                        // 4–6 observable can-do statements
    {"de": "Ich kann sagen, wie ich mich fühle.", "en": "I can say how I feel."}
  ],
  "toc": {                             // compact summary for the Inhaltsverzeichnis (German, short items)
    "kommunikation": ["über Gefühle sprechen", "nach dem Befinden fragen"],
    "wortschatz": ["Gefühle", "Adjektive"],
    "grammatik": ["sein + Adjektiv", "Dativpronomen mir/dir (Wendungen)"],
    "aussprache": ["ö und ü"],
    "landeskunde": "Fahren ohne Fahrkarte in Berlin",
    "film": "Emotions in Slow German"
  },
  "meet_episode": {
    "intro": "Editorial introduction in English (3–5 sentences). Facts only from the video.",
    "speakers": ["Cari", "Janusch"],    // ONLY names actually said/shown in the transcript; else []
    "format": "Two hosts talk slowly about ...",
    "before_watch": ["Prediction/activation prompt 1", "Prompt 2"]
  },
  "viewing_tasks": {
    "first_watch": {"instruction": "Watch the whole video. Don't try to understand every word.",
      "items": [{"q": "What is the video mainly about?", "options": ["A","B","C"], "answer": 1}]},
    "second_watch": {"instruction": "Watch 00:00–04:00 again. ...",
      "items": [{"q": "Wann ist Janusch nervös?", "options": ["...","...","..."], "answer": 0, "t": 45}]}
  },
  "transcript": [                      // COMPLETE episode, in order, faithful wording
    {"id": "s001", "t": 0, "speaker": "Cari", "text": "Janusch, bist du ein emotionaler Mensch?"},
    {"id": "s002", "t": 4, "speaker": "Janusch", "text": "Extrem sogar, ja. Auf jeden Fall.",
     "flag": null},
    {"id": "s003", "t": 9, "speaker": null, "text": "nervös – Ich bin nervös.", "kind": "keyword"}
    // speaker: confirmed name, or a neutral label ("Person 1", "Interviewer", "Passant:in"), or null for title cards
    // kind: "speech" (default) | "keyword" (on-screen headword/title card read aloud)
    // flag: null or "unclear" (+ "note") when the ASR cannot be trusted and context cannot resolve it
  ],
  "editorial_log": [                   // EVERY wording change vs. the ASR source
    {"t": 52, "asr": "aufgefühlt", "edited": "aufgefüllt", "reason": "ASR mis-hearing; context 'mit neuer Energie aufgepumpt, aufgefüllt'", "confidence": "medium"}
  ],
  "vocabulary": [                      // 12–30 items, ordered by importance
    {"id": "v01", "de": "nervös", "pos": "Adj.", "article": null, "plural": null,
     "en": "nervous", "level": "core",          // core | expression | extra | recognition
     "group": "negative Gefühle",               // for the vocabulary map
     "example_video": {"text": "Ich bin dann extrem nervös.", "t": 31},   // verbatim from transcript, or null
     "example_new": "Ich bin vor der Prüfung nervös.",
     "collocation": "nervös sein / werden",      // optional
     "note": "Opposite: ruhig."                  // optional, short
    }
    // nouns: "de": "Gefühl", "article": "das", "plural": "die Gefühle"  (plural "–" if none)
  ],
  "vocab_map": {"title": "Gefühle", "groups": [{"label": "positiv 😊", "items": ["glücklich", "zufrieden"]}]},
  "grammar": [                         // 1–3 points actually present in the video
    {"id": "g1", "title_de": "sein + Adjektiv", "title_en": "Describing feelings with sein",
     "level_note": null,                          // or "Extra / Beyond A1 – for recognition"
     "explanation": "Plain-English explanation, 2–5 sentences. Accurate, no false always/never rules.",
     "table": {"head": ["Person", "sein", "Beispiel"], "rows": [["ich", "bin", "Ich bin müde."]]},  // optional
     "examples_video": [{"text": "Ich bin nervös.", "t": 12}],
     "examples_new": ["Bist du glücklich?"],
     "pitfall": "Common learner error and the correct form.",
     "quick_check": [{"q": "Du ___ müde. (sein)", "a": "bist"}]
    }
  ],
  "pronunciation": {"focus": "Umlaute ö / ü", "explanation": "...", "items": [{"de": "nervös", "note": "ö: say e, round your lips"}],
    "task": "Listen at 00:12 and repeat ..."},
  "real_life": [                       // 1–2 NEW dialogues (clearly not from the video)
    {"title": "Vor der Prüfung", "context": "Two classmates before an exam.",
     "lines": [{"speaker": "A", "text": "Bist du nervös?"}, {"speaker": "B", "text": "Ja, total!"}]}
  ],
  "exercises": [                       // 6–10 exercises, progression recognition → production
    {"id": "1", "type": "match", "skill": "Wortschatz",
     "title_de": "Gefühle zuordnen", "instruction_de": "Ordnen Sie zu.", "instruction_en": "Match the words and meanings.",
     "pairs": [["nervös", "nervous"], ["stolz", "proud"]]},
    {"id": "2", "type": "mc", "skill": "Hören", "title_de": "...", "instruction_de": "...", "instruction_en": "...",
     "items": [{"q": "...", "options": ["...", "...", "..."], "answer": 0, "explain": "...", "t": 120}]},
    {"id": "3", "type": "tf", "skill": "Lesen", "items": [{"q": "Janusch fährt oft ohne Fahrkarte.", "answer": false, "explain": "Er sagt: „ganz selten“.", "t": 40}]},
    {"id": "4", "type": "gap", "skill": "Grammatik", "items": [{"q": "Ich ___ heute sehr müde.", "answers": ["bin"], "explain": "..."}]},
    // gap: one "___" per blank; answers = list of accepted strings per blank, e.g. [["bin"]] or ["bin"] for single blank
    {"id": "5", "type": "order", "skill": "Satzbau", "items": [{"words": ["nervös", "ich", "bin", "heute"], "answer": "Ich bin heute nervös.", "alt": ["Heute bin ich nervös."]}]},
    {"id": "6", "type": "open", "skill": "Schreiben", "items": [{"q": "Wann bist du glücklich? Schreiben Sie 3 Sätze."}], "model": "Ich bin glücklich, wenn ..."}
    // types: match | mc | tf | gap | order | open
  ],
  "speaking_mission": {"goal": "...", "prep": ["..."], "starters": ["Ich bin oft ...", "..."],
    "checklist": ["I used at least 5 feeling words", "..."], "duration": "1–2 minutes"},
  "review": {"quiz": [{"q": "What is 'proud' in German?", "a": "stolz"}],    // 5–8 items
    "can_do": ["I can say how I feel today."]},
  "sprachmemo": {"prompts": ["Was ist das Thema des Videos?", "..."]},
  "culture_note": {"title": "...", "text": "Short Landeskunde note in English (optional, only if grounded in the video)."}
}
```

## Hard editorial rules
1. Transcript = what speakers said. Add punctuation, capitalisation, paragraphing, speaker labels. Fix ASR errors ONLY when the
   correct word is clear from context (log every change in `editorial_log`). Never add, drop or paraphrase content.
   Remove only ASR artefacts (duplicated fragments). Keep spoken features (ja, halt, mal, äh only if meaningful).
2. If a passage cannot be resolved with confidence → keep best reading, set `"flag": "unclear"` with a `"note"`.
3. Speaker names only if they are said in the video (e.g. "Ich heiße …", "Janusch, …"). Otherwise neutral labels.
4. `example_video` must be copied verbatim from your edited transcript with its timestamp.
5. Grammar: A1-appropriate, accurate. Mark anything beyond A1 with `level_note`.
6. Article convention: der = blue, die = red, das = green (renderer handles colour; always give the article).
7. Everything you newly author (examples_new, real_life, exercises) is editorial material, never attributed to the speakers.
