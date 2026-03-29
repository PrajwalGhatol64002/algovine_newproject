const API = "http://localhost:5000/api";

// Register
function register() {
  fetch(API + "/auth/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.text())
  .then(alert);
}

// Login
function login() {
  fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("user", JSON.stringify(data));
    window.location.href = "dashboard.html";
  })
  .catch(() => alert("Login Failed"));
}

// Add Shift
function addShift() {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(API + "/shifts", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      userId: user.id,
      start: document.getElementById("start").value,
      end: document.getElementById("end").value
    })
  })
  .then(res => res.text())
  .then(() => {
    alert("Shift Added");
    loadShifts();
  });
}

// Load Shifts
function loadShifts() {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(API + "/shifts/" + user.id)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("shiftList");
      list.innerHTML = "";

      data.forEach(shift => {
        const li = document.createElement("li");
        li.innerText = `${shift.start_time} → ${shift.end_time}`;
        list.appendChild(li);
      });
    });
}

// Auto load
if (window.location.pathname.includes("dashboard.html")) {
  loadShifts();
}