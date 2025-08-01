# Challenge 7: Logic Lock

## Description
A digital lock requires a 4-digit code. The logic is hidden in the client-side code — can you reverse-engineer it?

## Objective
Discover the correct 4-digit combination by analyzing the JavaScript logic.

## Hints
- Open DevTools and inspect `script.js`
- Look for mathematical constraints on the digits
- The solution satisfies:
  - a + b = 7
  - c = d
  - a = 2 * c
  - b = d + 1

## Flag
`CTF{r3v3rs3_m3_th1s}`

## Solution
- Solve: a=4, b=3, c=2, d=2
- Enter: `4 3 2 2`

## Concepts
- Reverse engineering
- Client-side logic analysis
- Constraint solving
- Obfuscation techniques

## Educational Notes
- Never rely on client-side logic for security.
- Real RE challenges involve binaries, obfuscated JS, or mobile apps.
- Use logical deduction to reduce search space.