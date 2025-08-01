# Challenge 10: Secure Chat (MITM)

## Description
Alice and Bob are chatting over an "encrypted" channel using XOR. But the encryption is weak. Can you intercept and decrypt their messages?

## Objective
Perform a **known-plaintext attack** to recover the XOR key and decrypt the flag.

## Hints
- The first message is likely "Hi Bob!"
- XOR encryption: `ciphertext = plaintext ⊕ key`
- Key is reused and static
- Use: `key = ciphertext ⊕ known_plaintext`

## Flag
`CTF{x0r_1s_n0t_secure}`

## How It Works
- Messages are XOR-encrypted with a static 3-byte key `"SEC"`.
- You see hex-encoded ciphertexts.
- By guessing the first message is "Hi Bob!", you can recover the key.
- Use the key to decrypt all messages.

## Concepts
- XOR encryption
- Known-plaintext attacks
- Key reuse vulnerability
- Man-in-the-Middle (MITM)
- Weak cryptography

## Educational Notes
- XOR with a static key is not secure.
- Always use strong encryption (AES, etc.).
- Keys must be random, long, and never reused.
- This simulates how real MITM attacks exploit weak crypto.

## Prevention
- Use authenticated encryption (AES-GCM)
- Secure key exchange (e.g., Diffie-Hellman)
- Never roll your own crypto