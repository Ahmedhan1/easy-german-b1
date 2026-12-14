# ZAP by Checkmarx Scanning Report

ZAP by [Checkmarx](https://checkmarx.com/).


## Summary of Alerts

| Risk Level | Number of Alerts |
| --- | --- |
| High | 0 |
| Medium | 3 |
| Low | 2 |
| Informational | 5 |




## Alerts

| Name | Risk Level | Number of Instances |
| --- | --- | --- |
| Absence of Anti-CSRF Tokens | Medium | 16 |
| CSP: script-src unsafe-inline | Medium | 6 |
| CSP: style-src unsafe-inline | Medium | 6 |
| Cross-Domain JavaScript Source File Inclusion | Low | 3 |
| Strict-Transport-Security Header Not Set | Low | 7 |
| Information Disclosure - Suspicious Comments | Informational | 11 |
| Modern Web Application | Informational | 13 |
| Re-examine Cache-control Directives | Informational | 11 |
| Retrieved from Cache | Informational | 9 |
| User Controllable HTML Element Attribute (Potential XSS) | Informational | 11 |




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

* URL: https://dabeideutsch.com/account/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fL">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "lLoginI" "lPwI" ].`
* URL: https://dabeideutsch.com/account/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fF" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "fgLI" ].`
* URL: https://dabeideutsch.com/account/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fR" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 3: "rFirstI" "rLastI" "rMailI" "rPhoneI" "rPwI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fL">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "lLoginI" "lPwI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fF" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "fgLI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fR" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 3: "rFirstI" "rLastI" "rMailI" "rPhoneI" "rPwI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fL">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "lLoginI" "lPwI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fF" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "fgLI" ].`
* URL: https://dabeideutsch.com/account/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="fR" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 3: "rFirstI" "rLastI" "rMailI" "rPhoneI" "rPwI" ].`
* URL: https://dabeideutsch.com/admin/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="lf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "em" "pw" ].`
* URL: https://dabeideutsch.com/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="qf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "qf_name" "qf_phone" ].`
* URL: https://dabeideutsch.com/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="bf" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "bf_name" "bf_note" "bf_phone" ].`
* URL: https://dabeideutsch.com/contact%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="qf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "qf_name" "qf_phone" ].`
* URL: https://dabeideutsch.com/contact%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="bf" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "bf_name" "bf_note" "bf_phone" ].`
* URL: https://dabeideutsch.com/contact%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="qf">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 1: "qf_name" "qf_phone" ].`
* URL: https://dabeideutsch.com/contact%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<form method="post" action="#" id="bf" class="hide">`
  * Other Info: `No known Anti-CSRF token [anticsrf, CSRFToken, __RequestVerificationToken, csrfmiddlewaretoken, authenticity_token, OWASP_CSRFTOKEN, anoncsrf, csrf_token, _csrf, _csrfSecret, __csrf_magic, CSRF, _token, _csrf_token, _csrfToken] was found in the following HTML form: [Form 2: "bf_name" "bf_note" "bf_phone" ].`

Instances: 16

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

* URL: https://dabeideutsch.com
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/app/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/cert/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/test/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/trial/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `script-src includes unsafe-inline.`

Instances: 6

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

* URL: https://dabeideutsch.com
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/app/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/cert/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/test/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`
* URL: https://dabeideutsch.com/trial/
  * Method: `GET`
  * Parameter: `content-security-policy`
  * Attack: ``
  * Evidence: `default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.youtube.com https://s.ytimg.com https://accounts.google.com https://cdnjs.cloudflare.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://books.dabeideutsch.com https://i.ytimg.com https://*.googleusercontent.com https://accounts.google.com https://*.gstatic.com; media-src 'self' blob: data:; connect-src 'self' https://cloudflareinsights.com https://accounts.google.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com https://accounts.google.com; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'`
  * Other Info: `style-src includes unsafe-inline.`

Instances: 6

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

### [ Cross-Domain JavaScript Source File Inclusion ](https://www.zaproxy.org/docs/alerts/10017/)



##### Low (Medium)

### Description

The page includes one or more script files from a third-party domain.

* URL: https://dabeideutsch.com/cert/
  * Method: `GET`
  * Parameter: `https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js`
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>`
  * Other Info: ``
* URL: https://dabeideutsch.com/cert/%3Fid=$%257BencodeURIComponent(l.cert_id&29%257D
  * Method: `GET`
  * Parameter: `https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js`
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>`
  * Other Info: ``
* URL: https://dabeideutsch.com/cert/%3Fid=$%257BencodeURIComponent(r.cert.id&29%257D
  * Method: `GET`
  * Parameter: `https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js`
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>`
  * Other Info: ``

Instances: 3

### Solution

Ensure JavaScript source files are loaded from only trusted sources, and the sources can't be controlled by end users of the application.

### Reference



#### CWE Id: [ 829 ](https://cwe.mitre.org/data/definitions/829.html)


#### WASC Id: 15

#### Source ID: 3

### [ Strict-Transport-Security Header Not Set ](https://www.zaproxy.org/docs/alerts/10035/)



##### Low (High)

### Description

HTTP Strict Transport Security (HSTS) is a web security policy mechanism whereby a web server declares that complying user agents (such as a web browser) are to interact with it using only secure HTTPS connections (i.e. HTTP layered over TLS/SSL). HSTS is an IETF standards track protocol and is specified in RFC 6797.

* URL: https://dabeideutsch.com/api/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/api/admin/file%3Fkey=$%257BencodeURIComponent(D.audio_key&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/api/admin/file%3Fkey=$%257BencodeURIComponent(l.speaking_key&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/api/admin/hwfile%3Fkey=$%257BencodeURIComponent(s.audio_key&29%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/api/admin/shop/receipt%3Fid=$%257Bo.id%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/api/shop/pdf%3Fband=$%257Bb.band%257D&lang=$%257Blang%257D
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``
* URL: https://dabeideutsch.com/trial/book-data.js
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: ``
  * Other Info: ``

Instances: 7

### Solution

Ensure that your web server, application server, load balancer, etc. is configured to enforce Strict-Transport-Security.

### Reference


* [ https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Strict_Transport_Security_Cheat_Sheet.html ](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Strict_Transport_Security_Cheat_Sheet.html)
* [ https://owasp.org/www-community/Security_Headers ](https://owasp.org/www-community/Security_Headers)
* [ https://en.wikipedia.org/wiki/HTTP_Strict_Transport_Security ](https://en.wikipedia.org/wiki/HTTP_Strict_Transport_Security)
* [ https://caniuse.com/stricttransportsecurity ](https://caniuse.com/stricttransportsecurity)
* [ https://datatracker.ietf.org/doc/html/rfc6797 ](https://datatracker.ietf.org/doc/html/rfc6797)


#### CWE Id: [ 319 ](https://cwe.mitre.org/data/definitions/319.html)


#### WASC Id: 15

#### Source ID: 3

### [ Information Disclosure - Suspicious Comments ](https://www.zaproxy.org/docs/alerts/10027/)



##### Informational (Low)

### Description

The response appears to contain suspicious comments which may help an attacker.

* URL: https://dabeideutsch.com
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "// audit #55: the product pictures follow the page language (one set per language, taken from the real app)", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/account/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `user`
  * Other Info: `The following pattern was used: \bUSER\b and was detected in likely comment: "// Google One Tap: a returning Google user signs in with one tap (the button below stays for everyone else).", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/admin/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// paste many correction keys at once (admin and trainers). Each one is checked with its provider and works right away.", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/assets/i18n.js%3Fv=8f245f037f
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// dabei Deutsch – UI translations (ar / en / de). Content from the admin uses {ar, en, de} objects and DD.L().", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/assets/site.js%3Fv=ad402183c3
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `admin`
  * Other Info: `The following pattern was used: \bADMIN\b and was detected in likely comment: "// (admin panel → overview → "أخطاء عند المستخدمين"), so problems on someone's own browser can be fixed.", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/en/courses/a1/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `From`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "//schema.org", "@graph": [{"@type": "Course", "name": "German A1 Course for Beginners – Start From Zero the Right Way", "descrip", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/en/courses/a2/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `where`
  * Other Info: `The following pattern was used: \bWHERE\b and was detected in likely comment: "//schema.org", "@graph": [{"@type": "Course", "name": "German A2 Course – Talk About Yourself and Your Life With Confidence", "d", see evidence field for the suspicious comment/snippet.`
* URL: https://dabeideutsch.com/learn-german-from-zero/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `from`
  * Other Info: `The following pattern was used: \bFROM\b and was detected in likely comment: "//schema.org", "@graph": [{"@type": "EducationalOrganization", "@id": "https://dabeideutsch.com/#org", "name": "dabei Deutsch", ", see evidence field for the suspicious comment/snippet.`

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

* URL: https://dabeideutsch.com/account/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<a href="#" id="fgLink"></a>`
  * Other Info: `Links have been found that do not have traditional href attributes, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/app/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/cert/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/contact
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/contact%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/contact%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/shop/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": "https://dabeideutsch.com/"}, {"@type": "ListItem", "position": 2, "name": "كتب ألماني PDF", "item": "https://dabeideutsch.com/shop/"}]}, {"@type": "Product", "name": "كتب ألماني PDF من A1 لـ B2 – dabei Deutsch", "description": "نفس كتبنا التفاعلية بصيغة PDF تحمّلها وتذاكر منها في أي مكان: فيديوهات ألمانية حقيقية بالتوقيت، نص كل حوار، مفردات، قواعد، تمارين، والحلول في آخر الكتاب.", "image": "https://dabeideutsch.com/assets/og-shop.jpg", "brand": {"@type": "Brand", "name": "dabei Deutsch"}, "category": "German language course books (PDF)", "offers": {"@type": "AggregateOffer", "priceCurrency": "EGP", "lowPrice": "85", "highPrice": "999", "offerCount": "28", "availability": "https://schema.org/InStock", "url": "https://dabeideutsch.com/shop/", "seller": {"@id": "https://dabeideutsch.com/#org"}}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "إيه الفرق بين الـ PDF والكتاب التفاعلي؟", "acceptedAnswer": {"@type": "Answer", "text": "الـ PDF هو نفس محتوى الكتاب (النص، المفردات، القواعد، التمارين والحلول) وفيه لينك لكل فيديو على يوتيوب بالثانية. التفاعلي جوه المنصة فيه الفيديو جوه الكتاب، تمارين بتتصحح لوحدها، ونطق ومتابعة."}}, {"@type": "Question", "name": "الدفع إزاي؟", "acceptedAnswer": {"@type": "Answer", "text": "InstaPay أو تحويل على المحفظة، وبعدها ترفع صورة الإيصال هنا أو تبعتها على واتساب. بنراجع ونفعّل الكتب على حسابك."}}, {"@type": "Question", "name": "هحمّل إمتى؟", "acceptedAnswer": {"@type": "Answer", "text": "أول ما الدفع يتأكد – غالبًا خلال ساعات. الكتب بتفضل على حسابك وتقدر تحمّلها تاني في أي وقت."}}, {"@type": "Question", "name": "ينفع أطبع الكتاب؟", "acceptedAnswer": {"@type": "Answer", "text": "أيوه، مقاس A4 للاستخدام الشخصي. النسخة شخصية ومينفعش تتوزع أو تتباع."}}]}]}</script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/shop/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": "https://dabeideutsch.com/"}, {"@type": "ListItem", "position": 2, "name": "كتب ألماني PDF", "item": "https://dabeideutsch.com/shop/"}]}, {"@type": "Product", "name": "كتب ألماني PDF من A1 لـ B2 – dabei Deutsch", "description": "نفس كتبنا التفاعلية بصيغة PDF تحمّلها وتذاكر منها في أي مكان: فيديوهات ألمانية حقيقية بالتوقيت، نص كل حوار، مفردات، قواعد، تمارين، والحلول في آخر الكتاب.", "image": "https://dabeideutsch.com/assets/og-shop.jpg", "brand": {"@type": "Brand", "name": "dabei Deutsch"}, "category": "German language course books (PDF)", "offers": {"@type": "AggregateOffer", "priceCurrency": "EGP", "lowPrice": "85", "highPrice": "999", "offerCount": "28", "availability": "https://schema.org/InStock", "url": "https://dabeideutsch.com/shop/", "seller": {"@id": "https://dabeideutsch.com/#org"}}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "إيه الفرق بين الـ PDF والكتاب التفاعلي؟", "acceptedAnswer": {"@type": "Answer", "text": "الـ PDF هو نفس محتوى الكتاب (النص، المفردات، القواعد، التمارين والحلول) وفيه لينك لكل فيديو على يوتيوب بالثانية. التفاعلي جوه المنصة فيه الفيديو جوه الكتاب، تمارين بتتصحح لوحدها، ونطق ومتابعة."}}, {"@type": "Question", "name": "الدفع إزاي؟", "acceptedAnswer": {"@type": "Answer", "text": "InstaPay أو تحويل على المحفظة، وبعدها ترفع صورة الإيصال هنا أو تبعتها على واتساب. بنراجع ونفعّل الكتب على حسابك."}}, {"@type": "Question", "name": "هحمّل إمتى؟", "acceptedAnswer": {"@type": "Answer", "text": "أول ما الدفع يتأكد – غالبًا خلال ساعات. الكتب بتفضل على حسابك وتقدر تحمّلها تاني في أي وقت."}}, {"@type": "Question", "name": "ينفع أطبع الكتاب؟", "acceptedAnswer": {"@type": "Answer", "text": "أيوه، مقاس A4 للاستخدام الشخصي. النسخة شخصية ومينفعش تتوزع أو تتباع."}}]}]}</script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/shop/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "dabei Deutsch", "item": "https://dabeideutsch.com/"}, {"@type": "ListItem", "position": 2, "name": "كتب ألماني PDF", "item": "https://dabeideutsch.com/shop/"}]}, {"@type": "Product", "name": "كتب ألماني PDF من A1 لـ B2 – dabei Deutsch", "description": "نفس كتبنا التفاعلية بصيغة PDF تحمّلها وتذاكر منها في أي مكان: فيديوهات ألمانية حقيقية بالتوقيت، نص كل حوار، مفردات، قواعد، تمارين، والحلول في آخر الكتاب.", "image": "https://dabeideutsch.com/assets/og-shop.jpg", "brand": {"@type": "Brand", "name": "dabei Deutsch"}, "category": "German language course books (PDF)", "offers": {"@type": "AggregateOffer", "priceCurrency": "EGP", "lowPrice": "85", "highPrice": "999", "offerCount": "28", "availability": "https://schema.org/InStock", "url": "https://dabeideutsch.com/shop/", "seller": {"@id": "https://dabeideutsch.com/#org"}}}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "إيه الفرق بين الـ PDF والكتاب التفاعلي؟", "acceptedAnswer": {"@type": "Answer", "text": "الـ PDF هو نفس محتوى الكتاب (النص، المفردات، القواعد، التمارين والحلول) وفيه لينك لكل فيديو على يوتيوب بالثانية. التفاعلي جوه المنصة فيه الفيديو جوه الكتاب، تمارين بتتصحح لوحدها، ونطق ومتابعة."}}, {"@type": "Question", "name": "الدفع إزاي؟", "acceptedAnswer": {"@type": "Answer", "text": "InstaPay أو تحويل على المحفظة، وبعدها ترفع صورة الإيصال هنا أو تبعتها على واتساب. بنراجع ونفعّل الكتب على حسابك."}}, {"@type": "Question", "name": "هحمّل إمتى؟", "acceptedAnswer": {"@type": "Answer", "text": "أول ما الدفع يتأكد – غالبًا خلال ساعات. الكتب بتفضل على حسابك وتقدر تحمّلها تاني في أي وقت."}}, {"@type": "Question", "name": "ينفع أطبع الكتاب؟", "acceptedAnswer": {"@type": "Answer", "text": "أيوه، مقاس A4 للاستخدام الشخصي. النسخة شخصية ومينفعش تتوزع أو تتباع."}}]}]}</script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/test/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/test/%3Flang=de
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/test/%3Flang=en
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`
* URL: https://dabeideutsch.com/verify/
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `<script src="/assets/i18n.js?v=8f245f037f"></script>`
  * Other Info: `No links have been found while there are scripts, which is an indication that this is a modern web application.`

Instances: 13

### Solution

This is an informational alert and so no changes are required.

### Reference




#### Source ID: 3

### [ Re-examine Cache-control Directives ](https://www.zaproxy.org/docs/alerts/10015/)



##### Informational (Low)

### Description

The cache-control header has not been set properly or is missing, allowing the browser and proxies to cache content. For static assets like css, js, or image files this might be intended, however, the resources should be reviewed to ensure that no sensitive content will be cached.

* URL: https://dabeideutsch.com
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/admin/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `no-store`
  * Other Info: ``
* URL: https://dabeideutsch.com/app/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/cert/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/guide/german-level-for-germany/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/guide/how-long-to-learn-german/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/robots.txt
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=14400, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/sitemap.xml
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/test/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``
* URL: https://dabeideutsch.com/trial/
  * Method: `GET`
  * Parameter: `cache-control`
  * Attack: ``
  * Evidence: `public, max-age=0, must-revalidate`
  * Other Info: ``

Instances: 11

### Solution

For secure content, ensure the cache-control HTTP header is set with "no-cache, no-store, must-revalidate". If an asset should be cached consider setting the directives "public, max-age, immutable".

### Reference


* [ https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#web-content-caching ](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#web-content-caching)
* [ https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control ](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control)
* [ https://grayduck.mn/2021/09/13/cache-control-recommendations/ ](https://grayduck.mn/2021/09/13/cache-control-recommendations/)


#### CWE Id: [ 525 ](https://cwe.mitre.org/data/definitions/525.html)


#### WASC Id: 13

#### Source ID: 3

### [ Retrieved from Cache ](https://www.zaproxy.org/docs/alerts/10050/)



##### Informational (Medium)

### Description

The content was retrieved from a shared cache. If the response data is sensitive, personal or user-specific, this may result in sensitive information being leaked. In some cases, this may even result in a user gaining complete control of the session of another user, depending on the configuration of the caching components in use in their environment. This is primarily an issue where caching servers such as "proxy" caches are configured on the local network. This configuration is typically found in corporate or educational environments, for instance.

* URL: https://dabeideutsch.com/assets/i18n.js%3Fv=8f245f037f
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 269`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/logo-dark.svg
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 75`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/logo.svg
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 269`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/shots/book.webp
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 269`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/shots/cert.webp
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 4`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/site.css%3Fv=88d93f61a7
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 181`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/assets/site.js%3Fv=ad402183c3
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 181`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/favicon.ico
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 22216`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`
* URL: https://dabeideutsch.com/favicon.svg
  * Method: `GET`
  * Parameter: ``
  * Attack: ``
  * Evidence: `Age: 22212`
  * Other Info: `The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.`

Instances: 9

### Solution

Validate that the response does not contain sensitive, personal or user-specific information. If it does, consider the use of the following HTTP response headers, to limit, or prevent the content being stored and retrieved from the cache by another user:
Cache-Control: no-cache, no-store, must-revalidate, private
Pragma: no-cache
Expires: 0
This configuration directs both HTTP 1.0 and HTTP 1.1 compliant caching servers to not store the response, and to not retrieve the response (without validation) from the cache, in response to a similar request.

### Reference


* [ https://tools.ietf.org/html/rfc7234 ](https://tools.ietf.org/html/rfc7234)
* [ https://tools.ietf.org/html/rfc7231 ](https://tools.ietf.org/html/rfc7231)
* [ https://www.rfc-editor.org/rfc/rfc9110.html ](https://www.rfc-editor.org/rfc/rfc9110.html)



#### Source ID: 3

### [ User Controllable HTML Element Attribute (Potential XSS) ](https://www.zaproxy.org/docs/alerts/10031/)



##### Informational (Low)

### Description

This check looks at user-supplied input in query string parameters and POST data to identify where certain HTML attribute values might be controlled. This provides hot-spot detection for XSS (cross-site scripting) that will require further review by a security analyst to determine exploitability.

* URL: https://dabeideutsch.com/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=de

appears to include user input in:
a(n) [link] tag [hreflang] attribute

The user input found was:
lang=de

The user-controlled value was:
de`
* URL: https://dabeideutsch.com/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=de

appears to include user input in:
a(n) [meta] tag [content] attribute

The user input found was:
lang=de

The user-controlled value was:
de_de`
* URL: https://dabeideutsch.com/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=de

appears to include user input in:
a(n) [meta] tag [name] attribute

The user input found was:
lang=de

The user-controlled value was:
description`
* URL: https://dabeideutsch.com/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=de

appears to include user input in:
a(n) [small] tag [class] attribute

The user input found was:
lang=de

The user-controlled value was:
de`
* URL: https://dabeideutsch.com/%3Flang=en
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=en

appears to include user input in:
a(n) [link] tag [hreflang] attribute

The user input found was:
lang=en

The user-controlled value was:
en`
* URL: https://dabeideutsch.com/%3Flang=en
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/?lang=en

appears to include user input in:
a(n) [meta] tag [content] attribute

The user input found was:
lang=en

The user-controlled value was:
en_us`
* URL: https://dabeideutsch.com/test/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/test/?lang=de

appears to include user input in:
a(n) [link] tag [hreflang] attribute

The user input found was:
lang=de

The user-controlled value was:
de`
* URL: https://dabeideutsch.com/test/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/test/?lang=de

appears to include user input in:
a(n) [meta] tag [content] attribute

The user input found was:
lang=de

The user-controlled value was:
de_de`
* URL: https://dabeideutsch.com/test/%3Flang=de
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/test/?lang=de

appears to include user input in:
a(n) [meta] tag [name] attribute

The user input found was:
lang=de

The user-controlled value was:
description`
* URL: https://dabeideutsch.com/test/%3Flang=en
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/test/?lang=en

appears to include user input in:
a(n) [link] tag [hreflang] attribute

The user input found was:
lang=en

The user-controlled value was:
en`
* URL: https://dabeideutsch.com/test/%3Flang=en
  * Method: `GET`
  * Parameter: `lang`
  * Attack: ``
  * Evidence: ``
  * Other Info: `User-controlled HTML attribute values were found. Try injecting special characters to see if XSS might be possible. The page at the following URL:

https://dabeideutsch.com/test/?lang=en

appears to include user input in:
a(n) [meta] tag [content] attribute

The user input found was:
lang=en

The user-controlled value was:
en_us`

Instances: 11

### Solution

Validate all input and sanitize output it before writing to any HTML attributes.

### Reference


* [ https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html ](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)


#### CWE Id: [ 20 ](https://cwe.mitre.org/data/definitions/20.html)


#### WASC Id: 20

#### Source ID: 3


