# Challenge 4: Password Cracker Simulator

## Description
A password has been hashed using SHA-256. Your job is to crack it using a dictionary attack.

## Objective
Find the plaintext password that matches the given hash:




## Hints
- The password is in the wordlist shown.
- Try each one until the hash matches.
- The correct password is `letmein`.

## Flag
`CTF{h4shed_p4ss_cr4ck3d}`

## How It Works
- The frontend uses the Web Crypto API to hash your guess.
- If the hash matches the target, you win.
- Simulates real-world dictionary attacks.

## Concepts
- Cryptographic hashing (SHA-256)
- Dictionary attacks
- Weak password vulnerabilities
- Client-side security simulations

## Educational Notes
- Never store passwords in plaintext.
- Use strong hashing (bcrypt, scrypt, PBKDF2).
- Salting prevents rainbow table attacks.
- This is a simplified simulation for learning.