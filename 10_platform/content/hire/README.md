# Train to Hire · Kundenservice auf Deutsch (B1 → C1)

The full Train to Hire course: 24 units, from B1 to C1. It trains German for customer service and call centers, up to a
mock interview the team can pass to partner companies. Everything is written by hand: dialogues, words, grammar, exercises,
translations, writing and speaking tasks, role cards and trainer notes. The YouTube videos are embedded from the
creators' own channels (oembed 200). Their timed transcripts are short excerpts of the creators' own YouTube captions,
used so the cursor follows the speaker; a creator's wish to remove one is followed at once.

```bash
python3 tools/hire_video.py <dir with *.json3>   # captions of the video segments -> content/hire/video/<id>.json
python3 tools/hire_build.py [--online]           # units -> public/learn/lv/paid/hire.json (checks every unit; --online: every video embeddable)
/opt/tts/bin/python3 tools/voice_build.py        # records the dialogue lines, phrases and words (hire.json is a source)
node tools/hire_book.js [outdir] [--licensee "Name"]  # Arbeitsbuch + Trainerhandbuch (A4 PDF) -> ../out/hire (not in git)
node tests/hire.js                               # site on :8788
```

| File | What |
|---|---|
| `course.txt` | the course frame: phases, hours, session rules, homework rule, assessment, referral criteria |
| `units/<id>.txt` | one unit = one week = two live sessions + homework (format below) |
| `video/<id>.json` | timed transcript of the video segment a unit uses (built by `hire_video.py`) |

## Unit format (one line per entry, `|` separates fields, `#` starts a comment)

| Key | Fields |
|---|---|
| `@unit` | id \| level \| icon \| title de \| title ar \| title en |
| `goal` | can-do de \| ar (3–4) |
| `warm` | warm-up / topic of the week question de \| ar |
| `video` | YouTube id \| start s \| end s \| channel \| title |
| `vpre` | task before watching de \| ar |
| `vq` | question \| right ; wrong ; wrong \| explanation ar |
| `more` | YouTube id \| channel \| title \| note ar (extra video, embedded, no transcript) |
| `listen` | name \| url \| note ar (podcast or daily listening, link only) |
| `w` | word \| ar \| en \| example sentence |
| `r` | function \| phrase de \| ar (Redemittel) |
| `who` | letter \| name and role de \| ar |
| `sit` | situation de \| ar |
| `A:` … `D:` | dialogue line de \| ar |
| `g` | grammar title de \| ar \| en |
| `gr` | rule ar \| en |
| `gt` | table row, cells separated by `\|` (the first `gt` is the header) |
| `gx` | example de \| ar |
| `gq` | sentence with `___` \| right ; wrong ; wrong \| explanation ar |
| `mist` | typical mistake \| correct \| why ar (Arabic speakers) |
| `q` | question on the dialogue \| right ; wrong ; wrong \| explanation ar |
| `rf` | statement on the dialogue \| r or f \| explanation ar |
| `tr` | Arabic sentence \| German model translation |
| `shadow` | numbers of the dialogue lines to shadow (1-based, comma separated) |
| `dict` | numbers of the dialogue lines for the dictation |
| `role` | A or B \| role title de \| card de \| card ar |
| `write` | task de \| task ar \| min words \| max words |
| `model` | one line of the model answer (several lines are joined) |
| `speak` | voice-memo task de \| ar \| seconds |
| `hw` | extra homework de \| ar |
| `plan` | S1 or S2 \| minutes \| phase \| what the trainer does (de) |
| `tip` | trainer tip (de) |
| `key` | answer-key note for the trainer (de) |

The right option of every question is always first; the app shuffles. The books shuffle with a fixed seed (unit id + part +
number), so the letters in the trainer's key match the student's page. The model answer must have at least `min` words.

## The two books (`hire_book.js`)

- **Arbeitsbuch** (student, ~260 pages): course map, rules and the homework gate, daily listening with QR codes, the rubric;
  per unit a homework checklist, video (QR to the segment) with questions, word table + matching, Redemittel, dialogue with
  questions, grammar with exercises, translation, dictation and shadowing sheets, role cards, writing and speaking tasks with
  lines, extra homework and a self-check signed by the trainer.
- **Trainerhandbuch** (~130 pages): how to run the course, the 24-week curriculum table, the rubric; per unit both
  120-minute session plans with clock times, trainer tips, role cards and every answer (letters + words), the model text,
  the dialogue with translation; at the end a homework tracker and an assessment sheet to copy.
- The books are paid content: they are written to `out/` (ignored by git), never to `public/`. `--licensee` prints the buyer
  on every page.
