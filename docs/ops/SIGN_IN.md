# Signing in

State: 2 January 2027. Code: `platform/src/auth`, `platform/src/account`, `platform/src/admin/sign-in-links.ts`, pages in `platform/src/web/features/account`.

## For the team: a student cannot get in

1. The student taps "Forgot your password?" and types the number. With an e-mail address in the account a link goes there (one hour). Without one, or while no mail service is set up, the student
   appears at the top of "Students" and "My work today" in the admin area.
2. Press "🔑 رابط دخول", then the green WhatsApp button. The message goes to **the number saved in the account** (for a child: to the parent who made the account).
3. The student taps the link, then "Open my account now". A new password is possible there, but not needed.

The button is also on the page of every student. If somebody writes from another number, make sure first who it is: the link opens the whole account.

Who may: whoever may manage students, for all of them; every other trainer only for students assigned to them. Six links a day for one student, sixty an hour for one member of the team. Every link stands
in the log of operations, and the student gets a notification when it was used. Links never open accounts of trainers, administrators, the preview, or blocked and archived accounts.

## The move: nobody signs in again

The old site signs its cookies with a secret that Cloudflare shows to nobody, so the new one cannot check them. The old site can. It stays deployed at `dabeideutsch.pages.dev` with the same database.

- A browser that brings only an old cookie makes the new site ask the old one once, from server to server (`/api/me` or `/api/admin/whoami`). The answer counts only when it names the account in the cookie.
- Then the browser gets a session of the new site with the **date of the original sign-in**. So the move makes no session longer, and a later change of the password or "sign out everywhere" ends it as before.
- The old cookie stays in the browser for the way back. Signing out marks it as spent, so a copy opens nothing.
- If the old site does not answer, nobody is signed out: the app asks again. If it is gone (404, 410, 530), people see the sign-in page.
- Made-up cookies: 300 in 15 minutes from one address, then the old site is not asked for that address; real cookies never count, one that is over counts once, and nobody is signed out by it. A school behind one address stays far below.
- Links for parents and in weekly mails from before the move are answered by the old site as well.

Compared and not chosen: a shared new secret on both sites (signs everybody out once, and needs a release of the old site); a table of sessions written by the old site (needs a release of the old site).

Not carried over: codes for linking a parent (24 hours), free days of visitors without an account (24 hours), a test that is open in the browser at the minute of the move (it loads again).

**When the old deployment is switched off:** whoever has visited since the move notices nothing. The others sign in once, and links sent to parents before the move stop working. After 180 days no old
cookie is left; then remove `OLD_SITE` from `platform/wrangler.production.jsonc`.

## What makes it easy

- Students stay signed in for 180 days after their last visit (before: 180 days after the sign-in). The team: seven days, not extended.
- The name: phone, e-mail, or the user name of a child; with spaces, dashes, Arabic digits, +20, 0020 or 0, capital letters, and for 17 Arab countries, Germany, Austria, Switzerland and Turkey with or without the country code.
- The password: a space around it and Arabic digits are forgiven, nothing else. It can be shown; Caps Lock and an Arabic keyboard are pointed out. The fields are marked for password managers.
- Google stands above the form. Inside Facebook, Instagram or TikTok, where Google refuses it, a sentence says so.
- New account: first and last name (both are needed for the certificate, and without them the app asks at once), mobile number, password; e-mail is optional and says what it is good for. Every
  mistake stands at its field. What was typed, except the password, survives a reload. A number that has an account leads to the sign-in form and is taken along.

**Passkeys: not now.** The plugin brings 48 packages and makes the Worker 94 KB larger (compressed; measured on 1 January 2027: 156 KB to 250 KB for sign-in), needs a new table and a page to manage
keys, and somebody has to help when a phone is lost. Long sessions, Google and the WhatsApp link already solve the case.

## Threats and answers

| Threat | Answer |
| --- | --- |
| Guessing passwords | 40 wrong tries in 15 minutes per address, 200 an hour per login name from everywhere, 20 in 15 minutes for the name of a child. One address alone cannot shut a student out with the limit per name (160 an hour) |
| Finding out who has an account | Sign-in and "forgot" answer the same, with the same work. The form for a new account does say that a number is taken, as before; it has the bot check and 80 tries an hour per address |
| Stolen or reused link | 256 random bits, only the hash is stored, one use, an hour (mail) or a day (team); a newer link or a used one ends the others; behind a `#`, so it is in no log and no preview of a messenger uses it up |
| A member of the team abuses a link | Only own students, limits, log, notification to the student |
| Forged or copied old cookie | The old site checks the signature; spent after sign-out; over after a changed password |
| A session planted before the sign-in | Each sign-in makes a new session |
| Another site acts for the visitor | Cookies `__Secure-`, `HttpOnly`, `SameSite` (Lax for students, Strict for the team); changes from other sites are refused (`src/api/same-site.ts`) |
| Paid content with the wrong account | Every file asks for the subscription; tested for visitors, students without one, and sessions carried over |

Remaining: whoever holds the unlocked phone of a student, or reads the student's WhatsApp, can get in. That was so before, with passwords sent by WhatsApp.

## Cost in the database

Statements per request, counted in a local copy:

| | reads | writes |
| --- | --- | --- |
| Checking the session, within five minutes | 0 | 0 |
| after five minutes | 2 | 0 |
| once in 30 days (the session is extended) | 2 | 1 |
| Sign-in | 3 | 5 (9 the first time ever) |
| Wrong password | 3 | 3 (one more than before) |
| The move, once per browser | 4 | 4, and one request to the old site |

## Tests

`platform/tests/unit`: `old-site.test.ts`, `sign-in-links.test.ts`, `sign-in.test.ts`, `auth.test.ts`. Browser, phone and desktop in three languages: `platform/tests/e2e/sign-in.spec.ts`, `account.spec.ts`.
