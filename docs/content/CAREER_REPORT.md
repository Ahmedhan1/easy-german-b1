# Career report: Ausbildung, visa, other ways to Germany, examinations

State: 2 January 2027. This document lists what was checked, against which source, and what is still open.

## What was built

- **Course "Your way to an Ausbildung"** (`#beruf/weg`): five stages, 14 units, in Arabic, English and German. Sources:
  `10_platform/content/learn/azubi/*.txt`; `tools/learn_build.py` puts it into `beruf.json` under `way`, so access is the same as for
  German for work. Every unit has goals, an explanation, facts with source and date, words, phrases, exercises (dialogue, reading,
  writing, speaking) and a check list kept with the account.
- **Tools inside the units**: which occupation suits me, timetable counted backwards, genuine or fraud, ten interview questions with
  sample answers, CV builder (stays on the device, print or copy), and "Am I ready?", which names what is missing and never promises a place.
- **Existing parts are linked, not doubled**: work dialogues, letter task, interview simulator, 14 occupations with their vocabulary.
- **Daily plans**: the units are optional steps of the weekly reviews of A2 and B1, and real steps of the career month.
- **Other ways** (`#germany`): au pair and voluntary year (FSJ, BFD) are new; skilled work, Opportunity Card, studies and family reunion
  were compared with the sources again.
- **Examinations** (`#prep/<level>`): Goethe, ÖSD, telc, TestDaF and DTZ beside each other with times, points and pass mark
  (`platform/src/web/features/lessons/exam-formats.ts`).
- The texts that promised a "certified trainer" and an answer "within 24 hours" no longer do.

## How the facts were checked

Most official sites could not be opened from the place of work. Three states are used, in the content and here:

- **open**: the page or document itself was read on that day;
- **seen**: the statement was read in the extract a search gives of the official page; the page itself was not opened;
- **open-question**: no official confirmation was found. The text in the course says so.

Before the facts are advertised as checked, somebody with free internet access should open the addresses of the "seen" ones once.

## Facts of the Ausbildung course

| Fact | State | Date | Source |
|---|---|---|---|
| Minimum pay for an Ausbildung starting in 2027: €764 in year 1, €902 in year 2, €1,031 in year 3 and €1,070 in year 4 (gross, per month). | seen | 2027-01-01 | [BIBB, Mindestausbildungsvergütung 2027](https://www.bibb.de/de/pressemitteilung_229684.php) |
| Average in companies with a collective agreement in 2025: €1,209 gross a month over all years; industry and trade €1,266, crafts €1,093, public service €1,329. | seen | 2027-01-01 | [BIBB, Tarifliche Ausbildungsvergütungen 2025](https://www.bibb.de/de/pressemitteilung_218108.php) |
| Nursing training under the TVAöD-Pflege agreement since 1 May 2026: €1,490.69 / €1,552.07 / €1,653.38 gross in years 1, 2 and 3. Other employers may pay differently. | seen | 2027-01-01 | [BMI, TVAöD – Besonderer Teil Pflege](https://www.bmi.bund.de/SharedDocs/downloads/DE/veroeffentlichungen/themen/oeffentlicher-dienst/tarifvertraege/auszubildende_pflege.pdf) |
| The probation period of an Ausbildung lasts at least one and at most four months (§ 20 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 20](https://www.gesetze-im-internet.de/bbig_2005/__20.html) |
| During probation both sides can end the contract at any time without notice. After that the company needs a serious reason; trainees can leave with four weeks' notice if they give up or change the occupation. Always in writing (§ 22 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 22](https://www.gesetze-im-internet.de/bbig_2005/__22.html) |
| An agreement that you must pay for your training is void; so are contractual penalties (§ 12 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 12](https://www.gesetze-im-internet.de/bbig_2005/__12.html) |
| The company provides the tools, materials and specialist books you need for training and exams free of charge (§ 14 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 14](https://www.gesetze-im-internet.de/bbig_2005/__14.html) |
| The company releases you for vocational school, exams and the working day directly before the written final exam; your pay continues (§§ 15, 19 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 15](https://www.gesetze-im-internet.de/bbig_2005/__15.html) |
| Without a report book signed off by you and your trainer you are not admitted to the final exam (§ 43 BBiG). | seen | 2027-01-01 | [Berufsbildungsgesetz § 43](https://www.gesetze-im-internet.de/bbig_2005/__43.html) |
| Adults have at least 24 "Werktage" of holiday a year, which is 20 working days in a 5-day week. Many collective agreements give more. | seen | 2027-01-01 | [IHK Region Stuttgart, Urlaubsanspruch](https://www.ihk.de/stuttgart/fuer-unternehmen/fachkraefte-und-ausbildung/ausbildung/waehrend-der-ausbildung/urlaubsanspruch-von-auszubildenden-688582) |
| Working hours for adults: in principle 8 a day, at most 48 a week. Under 18: at most 8 a day and 40 a week. | seen | 2027-01-01 | [IHK Ulm, Fit für die Ausbildung](https://www.ihk.de/ulm/hauptnavigation/ausbildungsbetriebe-azubis/beratung-und-infos/infos-fuer-ausbildungsbetriebe/fit-fuer-die-ausbildung/fit-fuer-die-ausbildung-7212870) |
| Ill? Report it at once, before work starts. If it lasts more than three calendar days, a doctor's certificate is due on the next working day; the company may ask for it earlier (§ 5 EntgFG). | seen | 2027-01-01 | [Entgeltfortzahlungsgesetz § 5](https://www.gesetze-im-internet.de/entgfg/__5.html) |
| Anyone who places trainees may only take money for it from the employer, not from you (§ 296a SGB III). | seen | 2027-01-01 | [Sozialgesetzbuch III § 296a](https://www.gesetze-im-internet.de/sgb_3/__296a.html) |
| The embassy in Cairo advises caution when someone asks for money for visa information. Its leaflets and forms are free. Forged papers lead to refusal and can mean an entry ban. | seen | 2027-01-01 | [Deutsche Botschaft Kairo, FAQ der Visastelle](https://kairo.diplo.de/eg-de/service/05-visaeinreise/22-7faqundkontaktvisastelle) |
| Apply about a year before the start; banks, insurers and the public service often look 1.5 years ahead. Most Ausbildungen begin in August or September. | seen | 2027-01-01 | [Bundesagentur für Arbeit, Ausbildungsplatz finden](https://www.arbeitsagentur.de/bildung/ausbildung/ausbildungsplatz-finden) |
| For the Ausbildung visa B1 German is usually required. The embassy in Cairo asks for a B1 certificate; other missions have their own leaflets (Beirut names A2 for many occupations and B1 for nursing). The leaflet of your embassy decides. | seen | 2027-01-01 | [Deutsche Botschaft Kairo, Merkblatt Ausbildung (August 2026)](https://kairo.diplo.de/resource/blob/2696788/b1cbf7bef7b13a8b6b3b75014f1d5e90/250122-aufnahme-einer-ausbildung-oder-ausbildungsplatzsuche-deu-data.pdf) |
| The national visa costs €75, paid in local currency; the service provider (TLScontact in Cairo) adds a service fee. | seen | 2027-01-01 | [Deutsche Botschaft Kairo, Merkblatt Ausbildung (August 2026)](https://kairo.diplo.de/resource/blob/2696788/b1cbf7bef7b13a8b6b3b75014f1d5e90/250122-aufnahme-einer-ausbildung-oder-ausbildungsplatzsuche-deu-data.pdf) |
| Dual Ausbildung: in 2026 a pay of €1,048 gross (€822 net) a month counted as enough to live on. If you earn less, you prove the difference, for example with a blocked account. | seen | 2027-01-01 | [Make it in Germany, Auszubildende aus dem Ausland gewinnen 2026](https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/b_Arbeitgeber/PDF-Dateien/Auszubildende_Ausland_gewinnen_2026_DE.pdf) |
| School-based Ausbildung: in 2026 you had to prove €959 net a month. Rent-free housing lowers the amount by €380. | seen | 2027-01-01 | [Make it in Germany, Lebensunterhalt – Übersicht 2026](https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_DE/Lebensunterhaltssicherung_Uebersicht_DE.pdf) |
| The amounts for 2027 were not confirmed yet on 1 January 2027. Ask your embassy before you open a blocked account. | open-question | 2027-01-01 | [Make it in Germany, Visum zur Ausbildung](https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training) |
| For company-based training the embassy asks the Federal Employment Agency for its approval during the procedure. It checks that you get the same conditions as German trainees. | seen | 2027-01-01 | [Make it in Germany, Visum für Auszubildende](https://www.make-it-in-germany.com/de/unternehmen/einreise-beschaeftigung/visum-voraussetzungen/auszubildende) |
| Visa to look for a training place (§ 17 AufenthG): up to nine months, only under 35, with B1 and a school certificate that gives access to university. Allowed: 20 hours of work a week and trial work of up to two weeks. In 2026 €1,091 a month had to be proved. | seen | 2027-01-01 | [Make it in Germany, Visum zur Ausbildungsplatzsuche](https://www.make-it-in-germany.com/fileadmin/1_Rebrush_2022/a_Fachkraefte/PDF-Dateien/3_Visum_u_Aufenthalt/Visagrafik_DE/Visum_Ausbildungsplatzsuche_DE.pdf) |
| With the residence permit for training you may do an extra job of up to 20 hours a week (§ 16a AufenthG). Agree it with your company first: the training comes first. | seen | 2027-01-01 | [Aufenthaltsgesetz § 16a](https://www.gesetze-im-internet.de/aufenthg_2004/__16a.html) |
| If the training ends early through no fault of yours, you get up to six months to find a new place (§ 16a AufenthG). Talk to the foreigners' office at once. | seen | 2027-01-01 | [Aufenthaltsgesetz § 16a](https://www.gesetze-im-internet.de/aufenthg_2004/__16a.html) |
| After passing your Ausbildung you can look for a job in your occupation for up to 18 months (§ 20 AufenthG). After two years as a skilled worker and 24 months of pension contributions permanent residence is possible (§ 18c AufenthG). | seen | 2027-01-01 | [Aufenthaltsgesetz §§ 18c, 20](https://www.gesetze-im-internet.de/aufenthg_2004/__18c.html) |
| Egypt is not part of the Apostille Convention: Egyptian documents are legalised by the German embassy. For Morocco and Tunisia the apostille does not apply towards Germany; for Saudi Arabia it does. | seen | 2027-01-01 | [Auswärtiges Amt, Haager Apostille-Übereinkommen](https://www.auswaertiges-amt.de/de/2570832-2570832) |
| The ZAB statement on a university degree costs €208, a further copy €104; it takes at most three months once everything is complete. You usually do not need it for an Ausbildung. | seen | 2027-01-01 | [ZAB, Statement of Comparability – FAQ](https://zab.kmk.org/en/statement-of-comparability/faq) |
| With your power of attorney the company can apply for the fast-track procedure (€411, § 81a AufenthG). After the preliminary approval the embassy is to offer an appointment within three weeks. It does not guarantee the visa. | seen | 2027-01-01 | [Make it in Germany, Beschleunigtes Fachkräfteverfahren](https://www.make-it-in-germany.com/de/visum-anerkennung/beschleunigtes-fachkraefteverfahren) |
| Nursing training: an intermediate school certificate or ten years of general schooling; the state checks whether a foreign certificate is equivalent. Many schools ask for B2. | seen | 2027-01-01 | [Pflegeausbildung.net, Voraussetzungen](https://www.pflegeausbildung.net/ausbildung/voraussetzungen-und-ablauf/) |
| Nursing training contains at least 2,100 hours of lessons and 2,500 hours of practice (§ 1 PflAPrV). | seen | 2027-01-01 | [Pflegeberufe-Ausbildungs- und -Prüfungsverordnung § 1](https://www.gesetze-im-internet.de/pflaprv/__1.html) |
| New since 1 January 2027: the nationwide training as a nursing assistant (Pflegefachassistenz), usually 18 months, with pay. | seen | 2027-01-01 | [BMBFSFJ, Pflegefachassistenzausbildung ab 2027](https://www.bmbfsfj.bund.de/bmbfsfj/themen/aeltere-menschen/berufsfeld-pflege/die-neue-bundeseinheitliche-pflegefachassistenzausbildung-ab-2027-242842) |
| The Employment Agency's Assisted Training (AsA) helps free of charge with tutoring, German and problems at work. | seen | 2027-01-01 | [Bundesagentur für Arbeit, Assistierte Ausbildung](https://www.arbeitsagentur.de/bildung/ausbildung/assistierte-ausbildung-machen) |
| Whether you can get the training grant BAB with an Ausbildung visa is not confirmed. Do not count on it; ask the Employment Agency. | open-question | 2027-01-01 | [Bundesagentur für Arbeit, Berufsausbildungsbeihilfe](https://www.arbeitsagentur.de/bildung/ausbildung/berufsausbildungsbeihilfe-bab) |
| The deposit for a flat is at most three months' basic rent and may be paid in three instalments (§ 551 BGB). | seen | 2027-01-01 | [Bürgerliches Gesetzbuch § 551](https://www.gesetze-im-internet.de/bgb/__551.html) |
| After moving in you register at the citizens' office within two weeks (§ 17 BMG). | seen | 2027-01-01 | [Bundesmeldegesetz § 17](https://www.gesetze-im-internet.de/bmg/__17.html) |
| The Deutschlandticket costs €66.80 a month since 1 January 2027. Ask about a cheaper ticket for trainees. | seen | 2027-01-01 | [Bundesregierung, Das ändert sich ab Januar 2027](https://www.bundesregierung.de/breg-de/aktuelles/gesetzliche-neuregelungen-2027-2467604) |
| The broadcasting fee is paid once per flat: €18.36 a month. An increase to €18.64 was recommended; whether it applies was not confirmed on 1 January 2027. | seen | 2027-01-01 | [Rundfunkbeitrag, Informationen zur Zahlung](https://www.rundfunkbeitrag.de/buergerinnen-und-buerger/informationen/zahlung) |
| telc Deutsch B1: reading and language elements 90 minutes, listening about 30, writing 30, speaking about 15 minutes in pairs after 20 minutes of preparation. | open | 2027-01-01 | [telc, Zertifikat Deutsch / telc Deutsch B1](https://www.telc.net/sprachpruefungen/deutsch/zertifikat-deutsch-telc-deutsch-b1/) |
| Goethe-Zertifikat B1: four modules you can take one by one: reading 65 minutes, listening about 40, writing 60, speaking about 15. Each module is passed with 60 of 100 points. | seen | 2027-01-01 | [Goethe-Institut, Durchführungsbestimmungen B1](https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B1.pdf) |

## Facts of the other ways

| Fact | State | Source |
|---|---|---|
| Opportunity Card: EUR 1,091 net a month in 2026; no figure for 2027 found | seen | https://www.make-it-in-germany.com/de/visum-aufenthalt/arten/chancenkarte |
| Study visa: EUR 11,904 a year, 992 a month in 2026; nothing newer found | seen | https://www.auswaertiges-amt.de/de/sperrkonto/375488 |
| Au pair: pocket money EUR 280 a month, at most 6 hours a day and 30 a week, four free evenings | seen | https://www.arbeitsagentur.de/datei/au-pair-merkblatt_ba031460.pdf |
| Au pair: EUR 70 a month for a language course | seen | https://familienportal.de/ |
| Au pair: A1, once only, at most one year | seen | embassy leaflets (Bern, Jakarta July 2026) |
| Au pair: upper age limit 26 or 27 | sources differ | embassy leaflets say 26, a leaflet of the Employment Agency 27; the page tells the student to ask |
| Voluntary year: FSJ up to 26, BFD without an upper limit | seen | embassy leaflets, https://www.bundesfreiwilligendienst.de/ |
| Voluntary year: EUR 302 pocket money with room and meals counts as enough (1 January 2025) | seen | guidelines of the Bundesfreiwilligendienst |
| Voluntary year: German A1 certificate or a confirmation of the organisation | differs by embassy | https://jakarta.diplo.de/resource/blob/1891402/d1b0af1af62acd2038ab27fa591f68c1/merkblatt-freiwilligendienst-data.pdf |
| New law on voluntary services planned for 2027 | open-question | https://www.bundestag.de/resource/blob/1183454/260610_bfd.pdf |

## Examinations

| Examination | Times and marks | State | Source |
|---|---|---|---|
| Goethe A1 | 20/25/20/15 min; 100 points, pass 60, all parts taken | seen | goethe.de |
| Goethe A2 | 30/30/30/15 min; pass 60 of 100; at least 45 of 75 written and 15 of 25 spoken | seen | goethe.de, Durchführungsbestimmungen A2 |
| Goethe/ÖSD B1 | 65/40/60/15 min; 60 of 100 in each module | seen | osd.at, rules of October 2023 |
| Goethe B2 | 65/40/75/15 min; 60 of 100 in each module | seen | goethe.de, Cairo |
| Goethe C1 | 65/40/75/20 min; 60 of 100 in each module | seen | goethe.de, Cairo |
| telc B1 | 90/30/30/15 min; 225 + 75 points | open | telc.net |
| telc B2 | 90/20/30/15 min | open | handbook, telc.net |
| telc B1, B2: 60 % in each of the two parts | the text asks the student to have it confirmed | open-question | read only in the handbook of C1 Hochschule |
| telc C1 Hochschule | 90/40/70/16 min; 214 points; 60 % overall, written and oral | open | handbook, telc.net |
| ÖSD B2 | 90/30/90/15 min (rules of 2019) | seen | osd.at |
| ÖSD C1 | 90/40/90/20 min; 70 + 30 points, pass 42 and 18 | seen | osd.at, rules of October 2023 |
| TestDaF digital | about 55/40/60/35 min; TDN 3 to 5 for each part | seen | University of Passau |
| DTZ | 25/45/30/16 min; A2 from 20, B1 from 33 of 45; B1 overall with speaking and one written part | seen | bamf.de, handbook |

Our own practice: the 20 short tests (200 questions) were checked by program: one key inside the options, no double option, an explanation
with every question. The mock examinations are shorter than the real ones; the page shows the official time beside ours.

## Audio

The dialogues, model answers, interview questions, words and phrases of the course were recorded with the platform's voices and listened to
by speech recognition; up to four takes, the clearest one kept. Supertonic recordings (letters s and n) lie in `05_digital/scale/voice`.

## Still to do

- Open the addresses of all "seen" facts, and the Cairo leaflet of August 2026 in full.
- Look for the amounts of 2027 (Opportunity Card, study, Ausbildung) when they are published.
- No person of the trade (chamber, nursing school) has read the course yet; an hour of a trainer's time per stage would be worth it.
- The PDF editions of the daily plans have to be made again (`tools/milestones/daily.py pdf`).
