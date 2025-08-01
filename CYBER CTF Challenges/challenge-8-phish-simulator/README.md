# Challenge 8: PhishTank Simulator

## Description
Two login pages look identical — but one is a phishing attempt. Can you identify the fake?

## Objective
Choose the phishing login page by analyzing the form action, domain, and design cues.

## Hints
- Check the `action` attribute of the form
- Look at the domain in the "URL" hint
- Just because it has HTTPS doesn't mean it's safe

## Flag
`CTF{ph1sh1ng_1s_tricky}`

## Solution
- **Phishing Page**: The red one (Page B)
- **Why?**
  - Form action: `https://google-login.secure-verify.net/steal`
  - Domain is not `google.com`
  - Mimics Google but hosted on attacker-controlled domain

## Concepts
- Phishing detection
- URL inspection
- Form action validation
- HTTPS ≠ Trust
- Social engineering awareness

## Educational Notes
- Phishing is one of the most common attack vectors.
- Always verify the domain before entering credentials.
- Use password managers — they often refuse to auto-fill on fake sites.
- Enable 2FA to reduce impact of credential theft.