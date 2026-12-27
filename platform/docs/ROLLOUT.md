# Going live, and going back

Nothing here has been done. Production still runs the existing site only. Every step needs the owner's approval.

## What changes in production

| Part                     | Today                                | After going live                                                                                     |
| ------------------------ | ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Website                  | Pages project `dabeideutsch`         | Worker `dabei-platform` (`platform/src/edge/index.ts`), which contains the existing Worker unchanged |
| Database                 | D1 `dabei`                           | the same database, plus four `auth_*` tables; no existing column or row is changed                   |
| Voices, large PDFs       | in every deployment                  | R2 bucket `dabei-media`, uploaded once (`bun run media:sync`)                                        |
| Uploads, licences, books | R2 `dabei-uploads`, KV, books Worker | the same                                                                                             |

The Pages project stays in place with its last deployment. That is the way back.

## Before

1. The owner has reviewed the staging copy and agreed in writing.
2. `Platform staging` and `Platform regression` are green for the exact commit.
3. The daily backup (`dr.yml`) of that day is green. It restores the dump into the standby account and compares every table.
4. Note a Time Travel bookmark: `wrangler d1 time-travel info dabei`.
5. `bun run media:check` reports no missing file.
6. Decide the plan of the account (see "Limits").

## Going live

1. Add a production configuration: the bindings of `10_platform/wrangler.toml` including `AI`, the variables of `wrangler.jsonc`
   without the test keys, `PUBLIC_ORIGIN=https://dabeideutsch.com`, `LEGACY_COOKIES=keep`. Leave out `STANDBY`, `MAIL_MOCK` and `AI_MOCK`.
2. Set the same secrets as the Pages project. `SECRET` must be identical, otherwise everybody is signed out.
3. Apply `migrations/` to `dabei`. Both files only add tables and indexes, and can be tried on a restored copy first.
4. Deploy to a `workers.dev` address and run the read-only live checks against it (`12_ops/release/verify_live.sh`).
5. Open the start page, `/account/` and one signed-in page there. The first request after a release checks the tables once
   and needs more database queries than later ones.
6. Move the domain `dabeideutsch.com` from the Pages project to the Worker.
7. Watch errors, CPU time and sign-ins for a day.

## Going back

Moving the domain back to the Pages project is enough. No data has to be restored:

- `LEGACY_COOKIES=keep` hands out the old cookie next to the new one, so nobody is signed out.
- `users.pass` is still the reference for passwords. Changes made while the new site was live are in it.
- The old site does not read the `auth_*` tables. They can stay.

A single bad release of the Worker is undone with `wrangler rollback`.
Time Travel restores the database to a minute of the last days. It also undoes everything customers did since, so it is only for damaged data.

## After a quiet month

1. Set `LEGACY_COOKIES=drop`.
2. Remove `/voice` and the large PDFs from Git, and the media steps from the old release workflow.
3. Move the next part (see "Not migrated yet").

## Limits

- **Password hashing.** New hashes use 100,000 rounds (20,000 before). That costs CPU time at sign-in only. The Workers Free plan
  allows 10 ms of CPU per request; this account is on the Free plan (December 2026), and
  production already reached that limit 91 times on one day. Either take the Workers Paid plan, or set `PASSWORD_ITERATIONS` to 20000.
- **Queries.** The Free plan allows 50 D1 queries per request. `tests/d1_budget.js` checks the heaviest screens (46 at most). The
  very first signed-in request after a release checks the tables as well and needed 61: open one yourself before moving the domain.
- **Voices.** On Pages they are free static files. Behind the Worker each play that is not in the browser's cache is one Worker
  request and one R2 read. A domain of its own on the bucket (`media.dabeideutsch.com`) removes the Worker request.
- **Sessions** are read from the database at most every five minutes per browser. Signing out on all devices and a changed password
  still take effect at once, because the existing Worker checks both on every request.

## Not migrated yet

These parts run inside the new Worker as the existing JavaScript, unchanged: the student app, the admin and trainer area, the
arcade, shop and checkout, parents' area, public pages and the whole API except signing in. The order that carries the least
risk: public pages, shop, parents' area, student app, admin. Each one moves the way the account pages did: same address, same element
ids, the existing suites run against both.
