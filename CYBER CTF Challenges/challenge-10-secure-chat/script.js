// 🛠️ XOR Utilities
function xorEncrypt(text, key) {
  const keyBytes = strToBytes(key);
  const textBytes = strToBytes(text);
  let result = [];
  for (let i = 0; i < textBytes.length; i++) {
    result.push(textBytes[i] ^ keyBytes[i % keyBytes.length]);
  }
  return bytesToHex(result);
}

function xorDecrypt(hexStr, key) {
  const data = hexToBytes(hexStr);
  const keyBytes = strToBytes(key);
  let result = '';
  for (let i = 0; i < data.length; i++) {
    result += String.fromCharCode(data[i] ^ keyBytes[i % keyBytes.length]);
  }
  return result;
}

function strToBytes(str) {
  return Array.from(str, c => c.charCodeAt(0));
}

function bytesToHex(bytes) {
  return bytes.map(b => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const match = hex.match(/.{1,2}/g) || [];
  return match.map(byte => parseInt(byte, 16));
}

// 🔐 Static XOR key (weak security)
const XOR_KEY = "SEC";

// Simulated chat messages (plaintext)
const chatPlaintext = [
  { sender: "Alice", text: "Hi Bob!" },
  { sender: "Bob", text: "Hi Alice! Ready for the flag?" },
  { sender: "Alice", text: "Yes! Here it is: CTF{x0r_1s_n0t_secure}" },
  { sender: "Bob", text: "Got it. Thanks!" }
];

// Encrypt all messages
const encryptedChat = chatPlaintext.map(msg => ({
  sender: msg.sender,
  ciphertext: xorEncrypt(msg.text, XOR_KEY)
}));

// Render encrypted chat
const chatEl = document.getElementById("encrypted-chat");
encryptedChat.forEach(msg => {
  const div = document.createElement("div");
  div.className = `msg ${msg.sender.toLowerCase()}`;
  div.textContent = `${msg.sender}: ${msg.ciphertext}`;
  chatEl.appendChild(div);
});

// Intercept button
document.getElementById("intercept").addEventListener("click", function () {
  const firstCiphertext = encryptedChat[0].ciphertext;
  document.getElementById("hex-ciphertext").value = firstCiphertext;
  document.getElementById("key-result").textContent = "📡 Traffic intercepted! Try cracking the key.";
});

// Crack XOR key from known plaintext
document.getElementById("crack-key").addEventListener("click", function () {
  const knownPlain = document.getElementById("known-plaintext").value;
  const cipherHex = document.getElementById("hex-ciphertext").value;

  if (!cipherHex || cipherHex.length === 0) {
    document.getElementById("key-result").textContent = "❌ No ciphertext intercepted yet.";
    return;
  }

  const cipherBytes = hexToBytes(cipherHex);
  const plainBytes = strToBytes(knownPlain);

  if (plainBytes.length > cipherBytes.length) {
    document.getElementById("key-result").textContent = "❌ Known text longer than ciphertext.";
    return;
  }

  // Recover key bytes: key[i] = cipher[i] ^ plain[i]
  let keyBytes = [];
  for (let i = 0; i < plainBytes.length; i++) {
    keyBytes.push(cipherBytes[i] ^ plainBytes[i]);
  }

  const recoveredKey = bytesToString(keyBytes);
  document.getElementById("key-result").innerHTML = `
    🔍 Recovered Key Bytes: [${keyBytes.join(', ')}]<br>
    🔑 Possible Key: <strong>${recoveredKey}</strong><br>
    <em>Hint: Try "SEC" if partial.</em>
  `;

  // Auto-fill decrypt if key matches known
  if (recoveredKey === "SEC") {
    document.getElementById("decrypt").click();
  }
});

// Decrypt message
document.getElementById("decrypt").addEventListener("click", function () {
  const cipherHex = document.getElementById("hex-ciphertext").value;
  const key = "SEC"; // In real attack, user would try recovered key
  const decrypted = xorDecrypt(cipherHex, key);
  document.getElementById("decrypted-output").innerHTML = `
    <strong>Decrypted:</strong><br>
    <code>${decrypted}</code>
  `;
});

function bytesToString(bytes) {
  return String.fromCharCode(...bytes);
}

// Console hint
console.log('%c💡 Hint: Use known plaintext attack. "Hi Bob!" → XOR → recover key', 'color:cyan');