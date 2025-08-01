# Challenge 2: Source Code Sleuth

## Description
The page says "nothing to see here", but something feels suspicious. Can you uncover what's hidden?

## Objective
Find the flag by inspecting the source code — including HTML, CSS, and JavaScript.

## Hints
- Right-click → "View Page Source"
- Check for comments, hidden attributes, and unusual script types
- Look for base64 strings
- Don't forget the DevTools Console

## Flag
`CTF{s0urce_c0de_self_disclosure}`

## How It Works
- Flag is base64-encoded in `data-info`
- Decoded via `atob()` in JS (visible only in source)
- CSS contains a fake flag to mislead
- HTML comment gives a clue about base64

## Concepts
- Information disclosure
- Client-side security
- Source code analysis
- Obfuscation techniques