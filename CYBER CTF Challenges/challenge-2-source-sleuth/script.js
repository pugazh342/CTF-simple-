// This script is NOT executed because <script type="text/puzzle">
// But if you read this, you're on the right track!

/*
  Clue:
  The real flag is base64-encoded in the div#hidden-clue
  Use: atob("Q0RGe3NvdXJjZV9jb2RlX3NlbGZfZGlzY2xvc3VyZX0=")
  
  But wait... there's more.
  This file is included as 'text/puzzle' — not executed.
  Yet you're reading it. Smart.
*/

document.getElementById("investigate").addEventListener("click", function () {
  const encoded = document.getElementById("hidden-clue").getAttribute("data-info");
  const flag = atob(encoded); // Base64 decode

  const result = document.getElementById("result");
  result.textContent = `🔍 Found it! Flag: ${flag}`;
  result.style.opacity = 1;

  // Easter egg: log hint
  console.log("%c💡 Pro tip: Always check HTML, CSS, JS, and network!", "color:yellow; background:black; font-size:16px;");
});