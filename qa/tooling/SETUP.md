# Set-up

1. Tools (project folder only, git-ignored):

   ```bash
   npm run qa:setup
   ```

2. A local copy of the site with its own database:

   ```bash
   cd 10_platform && npx wrangler@4.176.0 pages dev --port 8788 --ip 127.0.0.1
   ```

3. A first check, then everything:

   ```bash
   npm run qa:smoke
   ```

   ```bash
   npm run qa:all
   ```

- Several copies at once (the suite is then about three times as fast): `node qa/run.mjs regression --lane DIR=URL --lane DIR=URL`. The first lane gets the tests that use the books Worker.
- Exit code: 0 all passed · 1 a test failed · 2 nothing ran · 3 no failure, but a tool or server was missing. A blocked test is never counted as passed.
- Logs: `qa/results/`. They are git-ignored.
- Never point these tests at the live site. Only the group `production-readiness` reads it, and it changes nothing.
