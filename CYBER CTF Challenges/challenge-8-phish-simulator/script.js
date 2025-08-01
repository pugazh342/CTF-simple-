document.querySelectorAll('.choice').forEach(button => {
  button.addEventListener('click', function () {
    const choice = this.getAttribute('data-id');
    const resultDiv = document.getElementById('result');

    if (choice === 'fake') {
      resultDiv.innerHTML = `
        🎉 <strong>Correct!</strong><br>
        This is a phishing page.<br>
        <strong>Clues:</strong>
        <ul style="text-align: left; margin-top: 10px;">
          <li>Domain is <code>secure-verify.net</code>, not <code>google.com</code></li>
          <li>Form action points to a suspicious external URL</li>
          <li>HTTPS does NOT guarantee legitimacy</li>
        </ul>
        <p>Flag: <code>CTF{ph1sh1ng_1s_tricky}</code></p>
      `;
      resultDiv.className = 'correct';
    } else {
      resultDiv.innerHTML = `
        ❌ <strong>Incorrect.</strong><br>
        The green page is legitimate.<br>
        The red one is fake — check the form action and domain.
      `;
      resultDiv.className = 'incorrect';
    }

    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth' });
  });
});

// Optional: Add console hint
console.log('%c💡 Tip: Always check the form action and domain before logging in!', 'color:blue; font-size:14px;');