# Challenge 5: StegoPixels

## Description
An image appears blank, but it contains a hidden message in the least significant bits (LSB) of its pixels.

## Objective
Extract the hidden flag by analyzing the RGB values of the image pixels.

## Hints
- Use the "Analyze Pixels" button to start.
- The data is stored in LSBs of R, G, B channels (3 bits per pixel).
- Read 8 bits to form one character.
- Stop when you hit a null byte (`\0`).

## Flag
`CTF{p1xel_lsb_st3g0}`

## How It Works
- The flag is encoded in binary.
- Each bit replaces the LSB of a color channel.
- The JS reads pixels via Canvas API and reconstructs the message.

## Concepts
- LSB steganography
- Digital forensics
- Image processing
- Data hiding

## Educational Notes
- Steganography is used to hide data in images, audio, video.
- Real tools: `steghide`, `zsteg`, `binwalk`.
- This simulates LSB embedding in a safe, visual way.