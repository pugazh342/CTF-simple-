// Target hash: SHA-256 of "letmein"
const targetHash = "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f";

// Wordlist (for hint/reference)
const wordlist = ["password", "123456", "admin", "letmein", "qwerty"];

// Function to hash a string using SHA-256 (via Web Crypto API)
async function hashString(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Handle crack button
document.getElementById("crack").addEventListener("click", async function () {
  const guess = document.getElementById("guess").value.trim();
  const resultDiv = document.getElementById("result");

  if (!guess) {
    showMessage("Please enter a password to try.", "fail");
    return;
  }

  const hash = await hashString(guess);
  console.log(`Guess: ${guess} → Hash: ${hash}`);

  if (hash === targetHash) {
    showMessage(`🎉 Success! Password is: <strong>${guess}</strong><br>Flag: <code>CTF{h4shed_p4ss_cr4ck3d}</code>`, "success");
  } else {
    showMessage(`❌ Incorrect. Try another password.`, "fail");
  }
});

function showMessage(text, type) {
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = text;
  resultDiv.className = `result show ${type}`;
}

// Optional: Allow "Enter" key to submit
document.getElementById("guess").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    document.getElementById("crack").click();
  }
});