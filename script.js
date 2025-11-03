const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

let darkMode = true; 
themeToggle.textContent = "☀️"; 


themeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  body.classList.toggle("dark-mode");
  themeToggle.textContent = darkMode ? "☀️" : "🌙";
});