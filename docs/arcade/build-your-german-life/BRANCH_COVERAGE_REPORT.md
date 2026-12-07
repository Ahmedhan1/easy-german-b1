# BUILD YOUR GERMAN LIFE – branch coverage (S01E01)

S01E01 has 24 beats:

- 13 shots
- 1 explore
- 6 talks (Lina ×2, the phone call, the kiosk, Jonas; the phone call and the kiosk only show on their own route)
- 1 decision
- 1 recap
- plus conditional shots on the courtyard, kiosk and locksmith routes.

Every choice is checked by the server against the beat the player is actually on (`at`). Every accepted choice writes its state change to `life_log`.

## Choices and whether an automated test takes them

| Beat | Choice | Effect (server) | Covered by |
|---|---|---|---|
| meetlina | intro «Ich suche die Wohnung von Jonas Richter» | Lina +2, told_lina, phrase | life_api (yard, yard alone, kiosk again, locksmith) |
| meetlina | help «Können Sie mir helfen?» | Lina +1, confidence +1 | life_api call, life_play |
| meetlina | slow «Wie bitte? Langsamer, bitte.» (keeps the talk open) | confidence +1 once, Lina repeats slowly | life_api call (twice → counted once), life_play |
| meetlina | silent | silent_lina, Lina 0 | life_api kiosk |
| linagoal | where (keeps open) | clue locked_room, journal | life_api call, life_play |
| linagoal | number (keeps open) | hint_neumann | life_api call |
| linagoal | stay | lina_stays, Lina +1 → changes the courtyard card | life_api yard+lina, life_play |
| linagoal | bye | lina_left, confidence +1 | life_api call, kiosk, yard alone |
| decide | call Frau Neumann | +1 time block, energy −5, confidence +3, Neumann +2 | life_api call |
| decide | wait in the courtyard | +1 time block, energy +10, stress −5 | life_api yard+lina, yard alone, life_play |
| decide | kiosk | +1 time block | life_api kiosk, kiosk again |
| decide | locksmith | −89 Taler, stress +10, Neumann −2. Refused if not affordable | life_api locksmith, money gate |
| phone | rude «Wer spricht da?» (keeps open) | phrase only | life_api call |
| phone | polite | Neumann +1, return_key deadline day 2 midday | life_api call |
| yard_lina / yard_alone | (conditional shots) | Lina late (if she stays) | life_api yard+lina / yard alone |
| kiosk | meal | price 3,80, or 2,90 on the seeded offer, energy +15 | life_api kiosk |
| kiosk | water | 1,20, energy +5 | life_api kiosk again |
| smith | (conditional shot) | Jonas pays half back (+44,50) | life_api locksmith |
| jonastalk | nice | Jonas +2, jonas_tour | life_api locksmith, yard+lina, kiosk (default choice) |
| jonastalk | honest | Jonas +1, promise | life_api call |
| jonastalk | music | Jonas +2, jonas_music | life_api yard alone, life_play |
| explore | 5 hotspots (mail, keys, door, lamp, case), 3 needed | journal / clues, double inspect adds nothing | life_api (mail/keys/door on every route, lamp/case on «kiosk again»), life_play (mail, door, list) |
| house | optional hotspot «bells» | close look (picture + voiced line) | life_play |

**Result: 19/19 dialogue and decision choices, 6/6 hotspots and all 6 conditional beats (phone, yard_lina, yard_alone, kiosk, kiosk_back, smith) are taken by at least one automated run.**

## Invariants checked on every route (life_api `base()`)

- Housing becomes the shared room.
- The old key with tag «0» is in the inventory and the key ring is gone.
- Clue `tag_zero` and the hook flag are set.
- Jonas and Frau Neumann have been met.
- Checklist:
  - keys and room are done;
  - name plate and return key are open.
- The journal has at least 3 entries and at least 10 phrases are learned.
- energy, stress and confidence stay within 0–100, and money is ≥ 0.

## Negative paths

- An action without a session is refused.
- An action at the wrong beat (stale tab) returns 409 `moved`.
- A wrong action type or an unknown choice or hotspot is refused, and nothing changes.
- 5 parallel taps → exactly one is applied.
- The same idempotency key twice → applied once.
- An unaffordable choice is refused, and another option is still possible.

## Not covered

- Beyond S01E01: nothing is built yet.
- The narrative graph checks for the season arcs (QA matrix «Graph checks») are Planned, together with S01E02+.
