# ZAP by Checkmarx Scanning Report

ZAP by [Checkmarx](https://checkmarx.com/).


## Summary of Alerts

| Risk Level | Number of Alerts |
| --- | --- |
| High | 0 |
| Medium | 3 |
| Low | 0 |
| Informational | 2 |




## Alerts

| Name | Risk Level | Number of Instances |
| --- | --- | --- |
| Absence of Anti-CSRF Tokens | Medium | 6 |
| CSP: script-src unsafe-inline | Medium | 5 |
| CSP: style-src unsafe-inline | Medium | 5 |
| Information Disclosure - Suspicious Comments | Informational | 11 |
| Modern Web Application | Informational | 12 |




## Alert Detail



### [ Absence of Anti-CSRF Tokens ](https://www.zaproxy.org/docs/alerts/10202/)



##### Medium (Low)

### Description

No Anti-CSRF tokens were found in a HTML submission form.
A cross-site request forgery is an attack that involves forcing a victim to send an HTTP request to a target destination without their knowledge or intent in order to perform an action as the victim. The underlying cause is application functionality using predictable URL/form actions in a repeatable way. The nature of the attack is that CSRF exploits the trust that a web site has for a user. By contrast, cross-site scripting (XSS) exploits the trust that a user has for a web site. Like XSS, CSRF attacks are not necessarily cross-site, but they can be. Cross-site request forgery is also known as CSRF, XSRF, one-click attack, session riding, confused deputy, and sea surf.

CSRF attacks are effective in a number of situations, including:
    * The victim has an active session on the target site.
    * The victim is authenticated via HTTP auth on the target site.
    * The victim is on the same local network as the target site.

CSRF has primarily been used to perform an action against a target site using the victim's privileges, but recent techniques have been discovered to disclose information by gaining access to the response. The risk of information disclosure is dramatically increased when the target site is vulnerable to XSS, because XSS can be used as a platform for CSRF, allowing the attack to operate within the bounds of the same-origin policy.

* URL: http://127.0.0.1:8788/account/%3Fnext=/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fL">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "lLoginI" "lPwI" ].`
* URL: http://127.0.0.1:8788/account/%3Fnext=/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fF" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "fgLI" ].`
* URL: http://127.0.0.1:8788/account/%3Fnext=/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fR" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 3: "rFirstI" "rLastI" "rMailI" "rPhoneI" "rPwI" ].`
* URL: http://127.0.0.1:8788/admin/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="lf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "em" "pw" ].`
* URL: http://127.0.0.1:8788/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="qf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "qf_name" "qf_phone" ].`
* URL: http://127.0.0.1:8788/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="bf" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "bf_name" "bf_note" "bf_phone" ].`

Instances: 6

### Solution

Phase: Architecture and Design
Use a vetted library or framework that does not allow this weakness to occur or provides constructs that make this weakness easier to avoid.
For example, use anti-CSRF packages such as the OWASP CSRFGuard.

Phase: Implementation
Ensure that your application is free of cross-site scripting issues, because most CSRF defenses can be bypassed using attacker-controlled script.

Phase: Architecture and Design
Generate a unique nonce for each form, place the nonce into the form, and verify the nonce upon receipt of the form. Be sure that the nonce is not predictable (CWE-330).
Note that this can be bypassed using XSS.

Identify especially dangerous operations. When the user performs a dangerous operation, send a separate confirmation request to ensure that the user intended to perform that operation.
Note that this can be bypassed using XSS.

Use the ESAPI Session Management control.
This control includes a component for CSRF.

Do not use the GET method for any request that triggers a state change.

Phase: Implementation
Check the HTTP Referer header to see if the request originated from an expected page. This could break legitimate functionality, because users or proxies may have disabled sending the Referer for privacy reasons.

### Reference


* [ https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html ](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
* [ https://cwe.mitre.org/data/definitions/352.html ](https://cwe.mitre.org/data/definitions/352.html)


#### CWE Id: [ 352 ](https://cwe.mitre.org/data/definitions/352.html)


#### WASC Id: 9

#### Source ID: 3

### [ CSP: script-src unsafe-inline ](https://www.zaproxy.org/docs/alerts/10055/)



##### Medium (High)

### Description

Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks. Including (but not limited to) Cross Site Scripting (XSS), and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.

* URL: http://127.0.0.1:8788
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/app/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/cert/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/trial/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`

Instances: 5

### Solution

Ensure that your web server, application server, load balancer, etc. is properly configured to set the Content-Security-Policy header.

### Reference


* [ https://www.w3.org/TR/CSP/ ](https://www.w3.org/TR/CSP/)
* [ https://caniuse.com/#search=content+security+policy ](https://caniuse.com/#search=content+security+policy)
* [ https://content-security-policy.com/ ](https://content-security-policy.com/)
* [ https://github.com/HtmlUnit/htmlunit-csp ](https://github.com/HtmlUnit/htmlunit-csp)
* [ https://developers.google.com/web/fundamentals/security/csp#policy_applies_to_a_wide_variety_of_resources ](https://developers.google.com/web/fundamentals/security/csp#policy_applies_to_a_wide_variety_of_resources)


#### CWE Id: [ 693 ](https://cwe.mitre.org/data/definitions/693.html)


#### WASC Id: 15

#### Source ID: 3

### [ CSP: style-src unsafe-inline ](https://www.zaproxy.org/docs/alerts/10055/)



##### Medium (High)

### Description

Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks. Including (but not limited to) Cross Site Scripting (XSS), and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.

* URL: http://127.0.0.1:8788
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/app/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/cert/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: http://127.0.0.1:8788/trial/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`

Instances: 5

### Solution

Ensure that your web server, application server, load balancer, etc. is properly configured to set the Content-Security-Policy header.

### Reference


* [ https://www.w3.org/TR/CSP/ ](https://www.w3.org/TR/CSP/)
* [ https://caniuse.com/#search=content+security+policy ](https://caniuse.com/#search=content+security+policy)
* [ https://content-security-policy.com/ ](https://content-security-policy.com/)
* [ https://github.com/HtmlUnit/htmlunit-csp ](https://github.com/HtmlUnit/htmlunit-csp)
* [ https://developers.google.com/web/fundamentals/security/csp#policy_applies_to_a_wide_variety_of_resources ](https://developers.google.com/web/fundamentals/security/csp#policy_applies_to_a_wide_variety_of_resources)


#### CWE Id: [ 693 ](https://cwe.mitre.org/data/definitions/693.html)


#### WASC Id: 15

#### Source ID: 3

### [ Information Disclosure - Suspicious Comments ](https://www.zaproxy.org/docs/alerts/10027/)



##### Informational (Low)

### Description

The response appears to contain suspicious comments which may help an attacker.

* URL: http://127.0.0.1:8788
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/admin/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// paste many correction keys at once (admin and trainers). Each one is checked with its provider and works right away.", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/app/app.js%3Fv=b0ea9fb1b8
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// the free trial = the A1.1 sample (content/learn/trial.json) + book A1.1, for the hours set in the admin (settings «trial»)", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/app/interview.js%3Fv=1085132f20
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// Interview simulator (section «interview»: the packages the admin opens it for, see «plan_access»).", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/app/learn.js%3Fv=2fb294a00b
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `user`
  * Other Info: `The following pattern was used: \bUSER\b and was detected in likely comment: "// Progress is kept in this browser (localStorage "dd_learn_u<user id>") and on the server (/api/me/learn), so it follows", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/app/welcome.js%3Fv=ee4fd04351
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `where`
  * Other Info: `The following pattern was used: \bWHERE\b and was detected in likely comment: "// 1) why do you learn German (the goal decides the first page and the plan), 2) where do you stand (beginner / placement test /", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/assets/i18n.js%3Fv=8f245f037f
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// dabei Deutsch – UI translations (ar / en / de). Content from the admin uses {ar, en, de} objects and DD.L().", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/assets/site.js%3Fv=ad402183c3
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// (admin panel → overview → "أخطاء عند المستخدمين"), so problems on someone's own browser can be fixed.", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/learn-german-from-zero/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "//schema.org", "@graph": [{"@type": "EducationalOrganization", "@id": "https://dabeideutsch.com/#org", "name": "dabei Deutsch", ", see evidence field for the suspicious comment/snippet.`
* URL: http://127.0.0.1:8788/trial/app.js%3Fv=ae66b4d2db
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `where`
  * Other Info: `The following pattern was used: \bWHERE\b and was detected in likely comment: "// natural recorded voice where there is one", see evidence field for the suspicious comment/snippet.`

Instances: 11

### Solution

Remove all comments that return information that may help an attacker and fix any underlying problems they refer to.

### Reference



#### CWE Id: [ 615 ](https://cwe.mitre.org/data/definitions/615.html)


#### WASC Id: 13

#### Source ID: 3

### [ Modern Web Application ](https://www.zaproxy.org/docs/alerts/10109/)



##### Informational (Medium)

### Description

The application appears to be a modern web application. If you need to explore it automatically then the Ajax Spider may well be more effective than the standard one.

* URL: http://127.0.0.1:8788/account/%3Fnext=/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<a href="#" id="fgLink"></a>`
  * Other Info: `Links have been found that do not have traditional href attributes, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/app/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/arcade/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<noscript><p style="padding:20px">JavaScript is required.</p></noscript>`
  * Other Info: `A noScript tag has been found, which is an indication that the application works differently with JavaScript enabled compared to when it is not.`
* URL: http://127.0.0.1:8788/cert/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" integrity="sha512-CNgIRecGo7nphbeZ04Sc13ka07paqdeTu0WR1IM4kNcpmBAUSHSQX0FslNhTDadL4O5SAGapGt4FodqL8My0mA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/cert/%3Fid=$%257BencodeURIComponent(l.cert_id&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" integrity="sha512-CNgIRecGo7nphbeZ04Sc13ka07paqdeTu0WR1IM4kNcpmBAUSHSQX0FslNhTDadL4O5SAGapGt4FodqL8My0mA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/cert/%3Fid=$%257BencodeURIComponent(r.cert.id&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" integrity="sha512-CNgIRecGo7nphbeZ04Sc13ka07paqdeTu0WR1IM4kNcpmBAUSHSQX0FslNhTDadL4O5SAGapGt4FodqL8My0mA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": "https://dabeideutsch.com/"}, {"@type": "ListItem", "position": 2, "name": "كتب ألماني PDF", "item": "https://dabeideutsch.com/shop/"}]}, {"@type": "Product", "name": "كتب ألماني PDF من A1 لـ B2 – dabei Deutsch", "description": "نفس كتبنا التفاعلية بصيغة PDF تحمّلها وتذاكر منها في أي مكان: فيديوهات ألمانية حقيقية بالتوقيت، نص كل حوار، مفردات، قواعد، تمارين، والحلول في آخر الكتاب.", "image": "https://dabeideutsch.com/assets/og-shop.jpg", "brand": {"@type": "Brand", "name": "dabei Deutsch"}, "category": "German language course books (PDF)", "offers": {"@type": "AggregateOffer", "priceCurrency": "EGP", "lowPrice": "85", "highPrice": "999", "offerCount": "28", "availability": "https://schema.org/InStock", "url": "https://dabeideutsch.com/shop/", "seller": {"@id": "https://dabeideutsch.com/#org"}}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "إيه الفرق بين الـ PDF والكتاب التفاعلي؟", "acceptedAnswer": {"@type": "Answer", "text": "الـ PDF هو نفس محتوى الكتاب (النص، المفردات، القواعد، التمارين والحلول) وفيه لينك لكل فيديو على يوتيوب بالثانية. التفاعلي جوه المنصة فيه الفيديو جوه الكتاب، تمارين بتتصحح لوحدها، ونطق ومتابعة."}}, {"@type": "Question", "name": "الدفع إزاي؟", "acceptedAnswer": {"@type": "Answer", "text": "InstaPay أو تحويل على المحفظة، وبعدها ترفع صورة الإيصال هنا أو تبعتها على واتساب. بنراجع ونفعّل الكتب على حسابك."}}, {"@type": "Question", "name": "هحمّل إمتى؟", "acceptedAnswer": {"@type": "Answer", "text": "أول ما الدفع يتأكد – غالبًا خلال ساعات. الكتب بتفضل على حسابك وتقدر تحمّلها تاني في أي وقت."}}, {"@type": "Question", "name": "ينفع أطبع الكتاب؟", "acceptedAnswer": {"@type": "Answer", "text": "أيوه، مقاس A4 للاستخدام الشخصي. النسخة شخصية ومينفعش تتوزع أو تتباع."}}]}]}</script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/shop/orders/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/shop/orders/%3Fid=$%257BencodeURIComponent(o.id&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/test/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: http://127.0.0.1:8788/verify/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`

Instances: 12

### Solution

This is an informational alert and so no changes are required.

### Reference




#### Source ID: 3


