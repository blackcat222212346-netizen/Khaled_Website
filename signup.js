// get data
document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const msgBox = document.getElementById("signup-message");

  // load array
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Checking user
  if (users.some(u => u.username === username)) {
    msgBox.style.color = "red";
    msgBox.innerText = "Username already taken.";
    return;
  }

  // Addition
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  msgBox.style.color = "green";
  msgBox.innerText = "Signup successful! Redirecting...";

  // Redirection
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
});