document.getElementById("analyze").addEventListener("click", function () {
  const img = document.getElementById("secretImage");
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  // Draw image to canvas to access pixel data
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Get pixel data
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  let binaryString = "";
  let charCode = 0;
  let message = "";

  // Read LSBs from RGB channels
  for (let i = 0; i < data.length; i += 4) {
    // Skip alpha channel (i+3), use R,G,B (i, i+1, i+2)
    for (let j = 0; j < 3; j++) {
      if (i + j >= data.length) break;
      const bit = data[i + j] & 1; // Extract LSB
      binaryString += bit;
    }

    // After every 8 bits, convert to a character
    if (binaryString.length >= 8) {
      const byte = binaryString.substring(0, 8);
      binaryString = binaryString.substring(8);

      charCode = parseInt(byte, 2);
      if (charCode === 0) break; // Null terminator = end of message
      message += String.fromCharCode(charCode);
    }
  }

  const resultDiv = document.getElementById("result");

  if (message.includes("CTF{")) {
    resultDiv.innerHTML = `🎉 Flag found!<br><code>${message}</code>`;
  } else {
    resultDiv.innerHTML = `🔍 Extracted data:<br><small>${message || '(No readable message)'}</small>`;
  }
});