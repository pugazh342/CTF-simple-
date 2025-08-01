# Challenge 1: The Forgotten Cookie

## Description
You've accessed a restricted admin panel, but your role is set to `user`. Can you escalate your privileges?

## Objective
Change your `role` cookie to `admin` to gain access and reveal the flag.

## Steps
1. Log in with any credentials.
2. Open DevTools → Application → Cookies.
3. Change `role=user` to `role=admin`.
4. Click "Check Role" to verify.

## Flag
`CTF{c00ki3_m4nipul4ti0n}`

## Concepts
- Cookie manipulation
- Client-side trust vulnerabilities
- Session management flaws