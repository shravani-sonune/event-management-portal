const SCRIPT_URL="https://script.google.com/macros/s/AKfycbymCjvoufrusPMJwCLeHzBGpFa-QVFQQHgao2Od6042-utK7Ql_10ZOe73O15K8j1PwIA/exec";
const events = [
    {
        name: "Web Development Workshop",
        date: "15 December 2026",
        description: "Learn the basics of HTML, CSS and JavaScript."
    },
    {
        name: "Coding Competition",
        date: "20 December 2026",
        description: "Test your programming skills."
    },
    {
        name: "Technical Seminar",
        date: "25 December 2026",
        description: "Explore new technologies and innovations."
    }
];

const eventList = document.getElementById("eventList");
const eventSelect = document.getElementById("event");

events.forEach(function(event) {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>Date: ${event.date}</p>
        <p>${event.description}</p>
    `;

    eventList.appendChild(card);

    const option = document.createElement("option");
    option.value = event.name;
    option.textContent = event.name;

    eventSelect.appendChild(option);
});

const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const registration = {
        id: "REG" + Date.now(),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        event: document.getElementById("event").value,
        date: new Date().toLocaleString()
    };

    let registrations =
        JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.push(registration);

    localStorage.setItem("registrations", JSON.stringify(registrations));
    fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
        "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(registration)
});

    document.getElementById("successMessage").textContent =
        "Registration successful! Your ID is " + registration.id;

    registrationForm.reset();
});
function adminLogin() {
    const password = document.getElementById("adminPassword").value;

    if (password === "admin123") {
    document.getElementById("adminLogin").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        showRegistrations();
    } else {
        alert("Incorrect password!");
    }
}

function showRegistrations() {
  window.displayRegistrations = function(registrations) {
    const registrationList = document.getElementById("registrationList");
    registrationList.innerHTML = "";

    if (registrations.length === 0) {
      registrationList.textContent = "No registrations yet.";
      return;
    }

    registrations.forEach(function(registration) {
      const div = document.createElement("div");
      div.className = "event-card";

      div.innerHTML = `
        <h3>${registration["Name"]}</h3>
        <p>Registration ID: ${registration["Registration ID"]}</p>
        <p>Email: ${registration["Email"]}</p>
        <p>Phone: ${registration["Phone"]}</p>
        <p>Event: ${registration["Event"]}</p>
        <p>Date: ${registration["Date & Time"]}</p>
      `;
      registrationList.appendChild(div);
    });
  };

  const script = document.createElement("script");
  script.src = SCRIPT_URL + "?callback=displayRegistrations";
  document.body.appendChild(script);
}
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}
