# Read-only visitor checks

Environment: **production** (https://dabeideutsch.com) · finished 2026-12-14T12:58:19.379Z

Passed 12 · Failed 76 · Blocked 0 · Skipped 0 · console errors 0 · failed requests 0

| # | route | who | step | status | reason | evidence |
|---|---|---|---|---|---|---|
| 001 | /sitemap.xml | - | sitemap lists the public pages (41) | Passed |  |  |
| 002 | / | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/x/002-desktop-page-opens-clean-after.jpg) |
| 003 | /test/ | visitor@desktop | desktop: page opens clean | Passed |  | [after](../../../qa/evidence/prod_readonly/test/003-desktop-page-opens-clean-after.jpg) |
| 004 | /shop/ | visitor@desktop | desktop: page opens clean | Passed |  | [after](../../../qa/evidence/prod_readonly/shop/004-desktop-page-opens-clean-after.jpg) |
| 005 | /contact | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks; heading skips h1→h3; axe: color-contrast(4: .card:nth-child(1) > div:nth-child(2) > .wa.sm.btn, .card:nth-child(2) > div > .wa.sm.btn) | [after](../../../qa/evidence/prod_readonly/contact/005-desktop-page-opens-clean-after.jpg) |
| 006 | /account/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/account/006-desktop-page-opens-clean-after.jpg) |
| 007 | /verify/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/verify/007-desktop-page-opens-clean-after.jpg) |
| 008 | /privacy | visitor@desktop | desktop: page opens clean | Passed |  | [after](../../../qa/evidence/prod_readonly/privacy/008-desktop-page-opens-clean-after.jpg) |
| 009 | /courses/a1/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/courses-a1/009-desktop-page-opens-clean-after.jpg) |
| 010 | /en/courses/a1/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-courses-a1/010-desktop-page-opens-clean-after.jpg) |
| 011 | /courses/a2/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/courses-a2/011-desktop-page-opens-clean-after.jpg) |
| 012 | /en/courses/a2/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-courses-a2/012-desktop-page-opens-clean-after.jpg) |
| 013 | /courses/b1/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/courses-b1/013-desktop-page-opens-clean-after.jpg) |
| 014 | /en/courses/b1/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-courses-b1/014-desktop-page-opens-clean-after.jpg) |
| 015 | /courses/b2/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/courses-b2/015-desktop-page-opens-clean-after.jpg) |
| 016 | /en/courses/b2/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-courses-b2/016-desktop-page-opens-clean-after.jpg) |
| 017 | /goethe-telc/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/goethe-telc/017-desktop-page-opens-clean-after.jpg) |
| 018 | /en/goethe-telc/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-goethe-telc/018-desktop-page-opens-clean-after.jpg) |
| 019 | /german-for-work/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/german-for-work/019-desktop-page-opens-clean-after.jpg) |
| 020 | /en/german-for-work/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-german-for-work/020-desktop-page-opens-clean-after.jpg) |
| 021 | /german-online-egypt/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/german-online-egypt/021-desktop-page-opens-clean-after.jpg) |
| 022 | /en/german-online-egypt/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-german-online-egypt/022-desktop-page-opens-clean-after.jpg) |
| 023 | /guide/german-level-for-germany/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-german-level-for-germany/023-desktop-page-opens-clean-after.jpg) |
| 024 | /en/guide/german-level-for-germany/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-german-level-for-germany/024-desktop-page-opens-clean-after.jpg) |
| 025 | /guide/how-long-to-learn-german/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-how-long-to-learn-german/025-desktop-page-opens-clean-after.jpg) |
| 026 | /en/guide/how-long-to-learn-german/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-how-long-to-learn-german/026-desktop-page-opens-clean-after.jpg) |
| 027 | /german-for-nursing/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/german-for-nursing/027-desktop-page-opens-clean-after.jpg) |
| 028 | /en/german-for-nursing/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-german-for-nursing/028-desktop-page-opens-clean-after.jpg) |
| 029 | /ausbildung-germany/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/ausbildung-germany/029-desktop-page-opens-clean-after.jpg) |
| 030 | /en/ausbildung-germany/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-ausbildung-germany/030-desktop-page-opens-clean-after.jpg) |
| 031 | /german-family-reunion/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/german-family-reunion/031-desktop-page-opens-clean-after.jpg) |
| 032 | /en/german-family-reunion/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-german-family-reunion/032-desktop-page-opens-clean-after.jpg) |
| 033 | /learn-german-from-zero/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/learn-german-from-zero/033-desktop-page-opens-clean-after.jpg) |
| 034 | /en/learn-german-from-zero/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-learn-german-from-zero/034-desktop-page-opens-clean-after.jpg) |
| 035 | /guide/egypt-germany-official-route/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-egypt-germany-official-route/035-desktop-page-opens-clean-after.jpg) |
| 036 | /en/guide/egypt-germany-official-route/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-egypt-germany-official-route/036-desktop-page-opens-clean-after.jpg) |
| 037 | /guide/ausbildung-paths-curricula/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-ausbildung-paths-curricula/037-desktop-page-opens-clean-after.jpg) |
| 038 | /en/guide/ausbildung-paths-curricula/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-ausbildung-paths-curricula/038-desktop-page-opens-clean-after.jpg) |
| 039 | /guide/german-job-ads/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-german-job-ads/039-desktop-page-opens-clean-after.jpg) |
| 040 | /en/guide/german-job-ads/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-german-job-ads/040-desktop-page-opens-clean-after.jpg) |
| 041 | /guide/free-german-resources/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/guide-free-german-resources/041-desktop-page-opens-clean-after.jpg) |
| 042 | /en/guide/free-german-resources/ | visitor@desktop | desktop: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/en-guide-free-german-resources/042-desktop-page-opens-clean-after.jpg) |
| 043 | / | visitor@phone | phone: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/x/043-phone-page-opens-clean-after.jpg) |
| 044 | /test/ | visitor@phone | phone: page opens clean | Passed |  | [after](../../../qa/evidence/prod_readonly/test/044-phone-page-opens-clean-after.jpg) |
| 045 | /shop/ | visitor@phone | phone: page opens clean | Passed |  | [after](../../../qa/evidence/prod_readonly/shop/045-phone-page-opens-clean-after.jpg) |
| 046 | /contact | visitor@phone | phone: page opens clean | Failed | 0 main landmarks; heading skips h1→h3 |  |
| 047 | /account/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks | [after](../../../qa/evidence/prod_readonly/account/047-phone-page-opens-clean-after.jpg) |
| 048 | /verify/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 049 | /privacy | visitor@phone | phone: page opens clean | Passed |  |  |
| 050 | /courses/a1/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 051 | /en/courses/a1/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 052 | /courses/a2/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 053 | /en/courses/a2/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 054 | /courses/b1/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 055 | /en/courses/b1/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 056 | /courses/b2/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 057 | /en/courses/b2/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 058 | /goethe-telc/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 059 | /en/goethe-telc/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 060 | /german-for-work/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 061 | /en/german-for-work/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 062 | /german-online-egypt/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 063 | /en/german-online-egypt/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 064 | /guide/german-level-for-germany/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 065 | /en/guide/german-level-for-germany/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 066 | /guide/how-long-to-learn-german/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 067 | /en/guide/how-long-to-learn-german/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 068 | /german-for-nursing/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 069 | /en/german-for-nursing/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 070 | /ausbildung-germany/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 071 | /en/ausbildung-germany/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 072 | /german-family-reunion/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 073 | /en/german-family-reunion/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 074 | /learn-german-from-zero/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 075 | /en/learn-german-from-zero/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 076 | /guide/egypt-germany-official-route/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 077 | /en/guide/egypt-germany-official-route/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 078 | /guide/ausbildung-paths-curricula/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 079 | /en/guide/ausbildung-paths-curricula/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 080 | /guide/german-job-ads/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 081 | /en/guide/german-job-ads/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 082 | /guide/free-german-resources/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 083 | /en/guide/free-german-resources/ | visitor@phone | phone: page opens clean | Failed | 0 main landmarks |  |
| 084 | links | - | every same-site link on the public pages answers (25) | Passed |  |  |
| 085 | headers | - | security headers on the home page and the app | Passed |  |  |
| 086 | GET private API (visitor) | - | private API routes refuse a visitor | Passed |  |  |
| 087 | paid files (visitor) | - | paid arcade media and learning files are not served to a visitor | Passed |  |  |
| 088 | /app/ + /admin/ (visitor) | - | the app and the admin panel send a visitor to sign in (no data shown) | Passed |  |  |
