 // ==========================
// 1️⃣ Mobile Navigation Toggle
// ==========================

const navLinks = document.querySelector(".nav-links");

// Create menu button dynamically
const menuButton = document.createElement("button");
menuButton.innerText = "☰";
menuButton.style.background = "white";
menuButton.style.color = "#6C63FF";
menuButton.style.border = "none";
menuButton.style.padding = "8px";
menuButton.style.cursor = "pointer";

document.querySelector(".navbar").appendChild(menuButton);

menuButton.addEventListener("click", () => {
    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
    }
});


// ==========================
// 2️⃣ Login Form Validation
// ==========================

const loginForm = document.querySelector("#login form");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (email === "" || password === "") {
            alert("Please fill in all login fields.");
        } else {
            alert("Login Successful!");
        }
    });
}


// ==========================
// 3️⃣ Signup Form Validation
// ==========================

const signupForm = document.querySelector("#signup form");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("newemail").value;
        const password = document.getElementById("newpassword").value;

        if (name === "" || email === "" || password === "") {
            alert("Please fill in all signup fields.");
        } else {
            alert("Account Created Successfully!");
        }
    });
}


// ==========================
// 4️⃣ Booking Confirmation
// ==========================

const bookingForm = document.querySelector("#booking form");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const tickets = document.getElementById("tickets").value;

        if (tickets < 1) {
            alert("Please select at least 1 ticket.");
        } else {
            alert("Your booking is confirmed!");
            window.location.hash = "#confirmation";
        }
    });
}


// ==========================
// 5️⃣ Smooth Scrolling
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});