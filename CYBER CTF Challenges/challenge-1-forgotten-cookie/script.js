document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  // Set cookie: role=user
  document.cookie = "role=user; path=/";
  alert("Logged in! Check your cookies.");
  document.getElementById("dashboard").classList.remove("hidden");
});

document.getElementById("checkRole").addEventListener("click", function () {
  const role = getCookie("role");
  document.getElementById("accessStatus").textContent = `Access: ${role === "admin" ? "GRANTED" : "DENIED"} (Role: ${role})`;

  if (role === "admin") {
    document.getElementById("flag").classList.remove("hidden");
  }
});

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}