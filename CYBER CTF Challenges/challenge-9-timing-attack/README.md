# Challenge 9: The Timing Attack

## Description
A login system uses an insecure string comparison that leaks timing information. Can you exploit it to recover the password?

## Objective
Use a **timing attack** to brute-force the 4-character password by measuring response times.

## Hints
- Correct characters cause longer execution.
- Try each character in A-Z, 0-9.
- Average multiple measurements to reduce noise.
- The real password is `K3y7`.

## Flag
`CTF{t1m1ng_1s_ev3ryth1ng}`

## How It Works
- The comparison function exits early on mismatch → side-channel.
- Each correct character increases execution time.
- By measuring timing, you infer the password one char at a time.

## Concepts
- Side-channel attacks
- Timing vulnerabilities
- Constant-time comparison
- Secure coding practices

## Educational Notes
- Never use `==` or early-exit loops for secret comparison.
- Use constant-time functions (e.g., `crypto.timingSafeEqual` in Node.js).
- Real-world impact: cryptographic key leaks, password recovery.

## Prevention
- Use built-in secure comparison functions
- Avoid branching on secret data
- Add random delays (not recommended — degrades performance)