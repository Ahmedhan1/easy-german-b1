# Academic roadmap

The road the academic reviewer follows, stage by stage. A stage starts when the one before it has its proof.
Everything the reviewer writes is in English; what students read stays in Arabic, English and German.

```mermaid
mindmap
  root((Dabei Deutsch<br/>academic review))
    1 How people learn
      Second-language acquisition
      Institutions and their levels
      Hours per level
    2 Our course against the standard
      CEFR can-do goals
      Goethe and telc exam aims
      Order of the course books
    3 Films
      Questions against the spoken text
      Questions nobody can prove
    4 Student plan
      Day 1 strategy
      Recycling of words and grammar
      Balance of the skills
      Load per day
    5 Explanations
      Missing topics
      Errors
    6 Trainer
      Sessions follow the plan
      What to correct and how
    7 Proof
      Tests that keep it so
      List of what stays open
```

| Stage | Question | Work | Proof |
| -- | -- | -- | -- |
| 1 | What makes people acquire a language? | Read primary sources and the frameworks of the large institutions | `LEARNING_STRATEGY.md`: every rule with its source and with the place in our platform where it holds or is missing |
| 2 | Does every level teach what the level asks for? | Matrix: CEFR/exam aims and course-book topics against grammar, reading, listening, speaking, writing, words | `COVERAGE_MATRIX.md`: covered, partly, missing, with ids |
| 3 | Is every question of a film right? | Compare with the transcripts we have; decide what happens to a question that cannot be proven | numbers before and after, no unproven key that counts for a mark |
| 4 | Can a student simply follow the plan? | Check all daily plans by program against the rules of stage 1 | checks in the test suite; list of days changed |
| 5 | Is anything unexplained or wrong? | Close the gaps of stage 2 with own texts | content rebuilt, suites green, inventory renewed |
| 6 | Does the trainer have what the plan needs? | Compare the trainer's book and desk with the changed plan | trainer texts rebuilt |
| 7 | What is left? | Say what was not checked and why | `ACADEMIC_REPORT.md` |

## Rules

1. **Own words only.** Course books of publishers and films of others are compared by topic, order and goal. No sentence, exercise,
   picture or recording of theirs is copied into the platform or the repository.
2. **No evidence, no claim.** A correction names its source: transcript, Duden, exam handbook, framework.
3. **Closed doors stay closed.** A bot check, a sign-in or a written prohibition of automated reading is respected. Films play in
   the official player inside our pages.
4. **Small steps.** One subject per commit, sources changed and not the built files, tests before the commit.
5. **Student results of the past are never recalculated.**
