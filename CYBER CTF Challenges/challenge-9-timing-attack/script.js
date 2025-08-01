// 🔐 The real password (unknown to player)
const SECRET_PASSWORD = "K3y7"; // 4 chars

// ❌ Vulnerable: Early-exit string comparison (leaks timing)
function slowEquals(userInput) {
  if (userInput.length !== SECRET_PASSWORD.length) return false;

  let i = 0;
  while (i < SECRET_PASSWORD.length) {
    if (userInput[i] !== SECRET_PASSWORD[i]) {
      // ⏱️ Early return: timing leak!
      return false;
    }
    // Simulate processing delay to amplify timing difference
    for (let j = 0; j < 10000; j++) {
      // Busy loop to increase measurable time
    }
    i++;
  }
  return true;
}

// Measure execution time of a function
function timeFn(fn) {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  return { duration: end - start, result };
}

document.getElementById("login").addEventListener("click", function () {
  const input = document.getElementById("password").value;
  const resultDiv = document.getElementById("result");

  if (!input) {
    resultDiv.textContent = "Please enter a password.";
    resultDiv.className = "result fail";
    return;
  }

  const { duration, result } = timeFn(() => slowEquals(input));

  if (result) {
    resultDiv.innerHTML = `🎉 Access Granted!<br>Flag: <code>CTF{t1m1ng_1s_ev3ryth1ng}</code>`;
    resultDiv.className = "result success";
  } else {
    resultDiv.textContent = `❌ Denied. Took ${duration.toFixed(3)} ms`;
    resultDiv.className = "result fail";
  }
});

// 🔬 Automated Timing Attack
document.getElementById("autoAttack").addEventListener("click", async function () {
  const log = document.getElementById("attackLog");
  log.textContent = "Starting timing attack...\n";

  let cracked = "";
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; // A-Z, 0-9
  const samples = 5; // Average over 5 runs

  for (let pos = 0; pos < 4; pos++) {
    log.textContent += `\n🔍 Cracking character ${pos + 1}...\n`;
    await new Promise(r => setTimeout(r, 100)); // Visual delay

    let bestChar = "";
    let maxTime = 0;

    for (const c of charset) {
      const testStr = (cracked + c).padEnd(4, 'A'); // Pad to 4 chars
      let totalTime = 0;

      // Average timing over multiple samples
      for (let i = 0; i < samples; i++) {
        const { duration } = timeFn(() => slowEquals(testStr));
        totalTime += duration;
      }

      const avgTime = totalTime / samples;
      log.textContent += `  ${testStr} → ${avgTime.toFixed(3)} ms\n`;

      if (avgTime > maxTime) {
        maxTime = avgTime;
        bestChar = c;
      }
    }

    cracked += bestChar;
    log.textContent += `✅ Position ${pos + 1}: '${bestChar}' (avg delay: ${maxTime.toFixed(3)} ms)\n`;
  }

  log.textContent += `\n🔓 Cracked Password: ${cracked}\n`;
  if (cracked === SECRET_PASSWORD) {
    log.textContent += `\n🎉 FLAG: CTF{t1m1ng_1s_ev3ryth1ng}`;
  } else {
    log.textContent += `\n❌ Incorrect. Did noise interfere?`;
  }

  // Auto-scroll to bottom
  log.scrollTop = log.scrollHeight;
});