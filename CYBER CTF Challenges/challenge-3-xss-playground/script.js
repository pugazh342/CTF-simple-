document.getElementById("commentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const input = document.getElementById("commentInput").value;
  const comments = document.getElementById("comments");

  // ❌ Vulnerable: Direct innerHTML injection (simulates bad sanitization)
  const commentDiv = document.createElement("div");
  commentDiv.className = "comment";
  commentDiv.innerHTML = sanitizeInput(input);  // ← This is where XSS happens!
  comments.appendChild(commentDiv);

  // Reset form
  document.getElementById("commentInput").value = "";
});

// ✅ Partial sanitization: removes <script> but allows events
function sanitizeInput(str) {
  // Remove <script> tags (naive protection)
  let clean = str.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "<script> blocked");

  // Allow other HTML (dangerous!)
  return clean;
}

// 🎯 Detect XSS via monkey-patching alert (educational)
const originalAlert = window.alert;
window.alert = function (msg) {
  if (msg == "1") {
    document.getElementById("success").classList.remove("hidden");
    // Scroll to flag
    document.getElementById("success").scrollIntoView({ behavior: "smooth" });
  }
  return originalAlert(msg);
};