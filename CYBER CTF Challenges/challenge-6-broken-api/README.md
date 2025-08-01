# Challenge 6: The Broken API

## Description
A weather app includes a user API endpoint that leaks sensitive data due to poor access controls.

## Objective
Access the admin user's data by exploiting an IDOR (Insecure Direct Object Reference) vulnerability.

## Hints
- Try changing the User ID to `2`, then `3`.
- The admin user has a `flag` field in their data.
- No login is required — that's the problem!

## Flag
`CTF{1d0r_1s_r34l}`

## How It Works
- The frontend simulates API calls using a JavaScript object.
- `users[3]` contains the flag.
- No authorization check — any user can access any ID.

## Concepts
- IDOR (Insecure Direct Object Reference)
- API security
- Access control flaws
- Parameter tampering

## Educational Notes
- Always validate user permissions on the server.
- Never expose internal IDs without checks.
- Use UUIDs or indirect references where possible.
- Real-world impact: data breaches, account takeover.

## Prevention
- Implement role-based access control (RBAC)
- Validate that the requesting user owns the resource
- Audit API endpoints for direct object references