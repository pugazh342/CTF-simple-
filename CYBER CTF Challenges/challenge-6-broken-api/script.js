// Simulated API Data
const weatherData = {
  london: "🌦️ London: Cloudy, 15°C",
  paris: "☀️ Paris: Sunny, 20°C",
  tokyo: "🌧️ Tokyo: Rainy, 18°C",
};

// Simulated User Database (IDOR Vulnerability Here!)
const users = {
  1: { name: "Alice", role: "user", email: "alice@company.com" },
  2: { name: "Bob", role: "user", email: "bob@company.com" },
  3: { name: "Admin", role: "admin", email: "admin@company.com", flag: "CTF{1d0r_1s_r34l}" }
};

// Get Weather
document.getElementById("getWeather").addEventListener("click", function () {
  const city = document.getElementById("city").value.trim().toLowerCase();
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.textContent = "Please enter a city.";
    return;
  }

  const weather = weatherData[city] || `🌤️ ${city.charAt(0).toUpperCase() + city.slice(1)}: Data not available.`;
  resultDiv.textContent = weather;
});

// Fetch User (Vulnerable to IDOR)
document.getElementById("fetchUser").addEventListener("click", function () {
  const userId = document.getElementById("userId").value;
  const resultDiv = document.getElementById("userResult");

  // ❌ No access control: anyone can fetch any user
  const user = users[userId];

  if (!user) {
    resultDiv.textContent = `User not found.`;
    return;
  }

  // ✅ Success: display user data
  let output = `Name: ${user.name}\nRole: ${user.role}\nEmail: ${user.email}`;
  
  if (user.flag) {
    output += `\n\n🎉 FLAG FOUND!\n${user.flag}`;
  }

  resultDiv.textContent = output;
});