# Easy German B1 – Editable Production Package

This package is the **editable source** of the book. Text, exercises, vocabulary and transcripts live in structured
content files; layout lives in templates and styles. Changing either one rebuilds all three editions
(print PDF, screen PDF, interactive edition), so nothing is typed twice.

All tools are free and open source (no InDesign licence needed): Python 3, WeasyPrint (layout/PDF engine),
Jinja2 (templates), open fonts (SIL OFL), Tabler icons (MIT).

## 1. Folder structure
```
00_project/        books.json (which video goes in which book), schema, scripts (build, validate, icons)
02_content/B1/     epNNN.json – ONE FILE PER VIDEO/CHAPTER (all text of the chapter)
03_assets/         authentic_stills/ (episode images), icons/, original_illustrations/, qr/
04_design/
   templates/      book.html.j2 (page modules), book.css (design system), print.css (bleed), cover.html.j2
   fonts/          Bowlby One SC, Oswald, Source Sans 3, Anton, Barlow Condensed (OFL)
05_digital/source/ interactive edition (HTML/CSS/JS)
```

## 1b. Chapter sources (B1)
Every chapter JSON is generated from a readable Python source `02_content/B1/src/epNNN.py`
(transcript lines, editorial log, vocabulary table, grammar, exercises). Edit the source, then run
`bash 00_project/scripts/ship_chapter.sh NNN` (builds the JSON, validates it, aligns timestamps).
Editing the JSON directly also works; the next ship of that chapter overwrites it.
Example sentences marked as "from the video" must be verbatim substrings of the transcript – validate.py checks this.

## 2. Install once (Windows / macOS / Linux)
```
pip install weasyprint jinja2 qrcode pikepdf
```

## 3. Typical edits
| I want to … | Edit | Then |
|---|---|---|
| fix a word in a transcript | `02_content/B1/epNNN.json` → `transcript[]` → `text` (and add a line to `editorial_log`) | build |
| add/remove an exercise item | same file → `exercises[]` | validate + build |
| change a vocabulary card | same file → `vocabulary[]` | build |
| move a video to another book / change order | `00_project/books.json` | build (TOC and page numbers update automatically) |
| change a colour or font size for the whole series | `04_design/templates/book.css` → `:root` tokens / style classes | build |
| change a page module (e.g. vocabulary card layout) | `04_design/templates/book.html.j2` | build |
| replace an episode image | put a JPG with the same name into `03_assets/authentic_stills/` | build |

Commands (run in the package root):
```
python3 00_project/scripts/validate.py 02_content/B1/*.json     # checks structure, answers, verbatim examples
python3 00_project/scripts/assign_icons.py 02_content/B1/*.json # adds icons to new vocabulary
python3 00_project/scripts/build.py --books 6                   # print + screen PDF + cover + interactive
python3 00_project/scripts/build.py --books 6 --only screen     # quick preview
```

## 4. Style names (InDesign-equivalent naming)
The CSS class names follow the paragraph/character/object style convention of the brief:

| Type | Name | Used for |
|---|---|---|
| Paragraph | `P-CHAPTER-NUMBER`, `P-CHAPTER-TITLE`, `P-CHAPTER-SUB` | chapter opener |
| Paragraph | `P-SECTION` (+ letter A–I) | section headings (Das Video, Transkript, Wortschatz …) |
| Paragraph | `P-SUBHEAD`, `P-BODY`, `P-INSTR`, `P-INSTR-EN`, `P-HOOK` | running text / instructions |
| Paragraph | `P-TRANSCRIPT`, `P-SPEAKER-LABEL` | transcript lines |
| Paragraph | `P-VOCAB-HEADWORD` | vocabulary headword |
| Character | `C-TIMESTAMP`, `C-ART der/die/das`, `C-KEYWORD`, `C-EN` | inline styles |
| Object | `O-OPENER-*`, `O-VIDEO-PANEL`, `O-VOCAB-CARD`, `O-VOCAB-MAP`, `O-GRAMMAR`, `O-PITFALL`, `O-QUICK`, `O-EX`, `O-DIALOG`, `O-CULTURE`, `O-MISSION`, `O-REFLECTION`, `O-GLANCE`, `O-NOTES` | reusable modules |
| Table | `T-GRAMMAR`, `T-MATCH` | tables |
| Label | `L-NOTE-VIDEO` (green = original video language), `L-NOTE-NEW` (black = newly written material) | provenance labels |
| Page master | `@page :left/:right`, `opener`, `toc`, `back` | parent pages, running heads, page numbers, chapter tab |

## 5. Grid & typography (A4, 210 × 297 mm)
- Margins: inside 22 mm, outside 16 mm, top 19 mm, bottom 21 mm; print bleed 3 mm with crop marks.
- Display: Bowlby One SC (chapter numbers/titles); headings: Oswald Bold; body: Source Sans 3 10.5 pt / 1.42;
  captions 7–8 pt Source Sans 3 SemiBold, uppercase, letter-spaced.
- Colours: Primary #2F6B26, Dark #0E3909, Medium #5A8754, Light #A8C2A4, Ink #111111, Paper #FFFFFF.
  Articles: der #1D5FA8 ▲, die #B3261E ●, das #2E7D32 ■ (shape + printed article: never colour alone).

## 6. Chapter structure (each video = one Kapitel)
Opener (episode image, QR, goals) → A Das Video (intro, before-you-watch, key words) → B Sehen & verstehen
(1st/2nd viewing) → C Transkript (timestamped, linked) → D Wortschatz (cards + word map) → E Grammatik →
F Aussprache → G Deutsch im Alltag (new dialogues, Landeskunde) → H Übungen → I Sprech-Mission, Quiz,
Can-do, Sprachmemo → ★ Auf einen Blick (summary + notes). Answer key, A–Z word list, sources at the back.

## 7. Source / rights notes
- Transcripts: edited from the videos' German caption track; every wording correction is logged in
  `editorial_log`; uncertain passages carry `"flag": "unclear"`. Human audio check still required before release.
- Episode images, transcripts and the Easy German name belong to Easy German: written permission is required
  for commercial publication.
