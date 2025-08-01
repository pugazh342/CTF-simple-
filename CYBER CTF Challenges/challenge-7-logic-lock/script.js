// Simulated "obfuscated" logic — real CTF style
(function () {
  const inputs = document.querySelectorAll('.digit');
  const button = document.getElementById('unlock');
  const message = document.getElementById('message');

  // 🔐 Secret combination logic (not brute-forceable, but deducible)
  // Constraints:
  // a + b == 9
  // c - d == 2
  // a == d
  // b == 2 * c

  button.addEventListener('click', () => {
    const vals = Array.from(inputs).map(inp => {
      const v = inp.value.trim();
      return v === '' ? NaN : parseInt(v);
    });

    if (vals.some(isNaN)) {
      show('⚠️ All digits required!', 'fail');
      return;
    }

    const [a, b, c, d] = vals;

    // Apply logic constraints
    if (
      (a + b === 9) &&
      (c - d === 2) &&
      (a === d) &&
      (b === 2 * c)
    ) {
      show(`🎉 Access Granted!\nFlag: CTF{r3v3rs3_m3_th1s}`, 'success');
    } else {
      show('❌ Access Denied. Logic mismatch.', 'fail');
    }
  });

  // Auto-advance to next input
  inputs.forEach((input, index) => {
    input.addEventListener('input', () => {
      if (input.value.length === 1 && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });
  });

  function show(text, type) {
    message.textContent = text;
    message.className = type;
  }

  // Easter egg: hint in console
  console.log('%c💡 Hint: a + b = 9, c - d = 2, a = d, b = 2c', 'color:cyan');
})();