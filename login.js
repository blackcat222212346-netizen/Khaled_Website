// get data
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Find user
  const found = users.find(u => u.username === username && u.password === password);

  if (found) {
    sessionStorage.setItem("username", username); // Save session
    alert("Login successful! Redirecting...");
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password.");
  }
});