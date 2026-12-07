document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const message = document.getElementById("message");

            const userData = {
                fullName: document.getElementById("fullName").value.trim(),
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value,
                phoneNumber: document.getElementById("phoneNumber").value.trim(),
                organizationName: document.getElementById("organizationName").value.trim(),
                role: document.getElementById("role").value
            };

            try {
                const response = await fetch("/api/auth/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(userData)
                });

                const result = await response.json();

                if (response.ok) {
                    message.textContent = "Registration successful! Please log in.";
                    message.style.color = "green";
                    registerForm.reset();
                } else {
                    message.textContent = result.message || "Registration failed.";
                    message.style.color = "red";
                }

            } catch (error) {
                message.textContent = "Unable to connect to the server.";
                message.style.color = "red";
            }

        });
    }
        const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const message = document.getElementById("message");

            const loginData = {
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value
            };

            try {
                const response = await fetch("/api/auth/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(loginData)
                });

                const result = await response.json();

                if (response.ok) {

                    localStorage.setItem("token", result.token);
                    localStorage.setItem("userRole", result.role);
                    localStorage.setItem("userEmail", result.email);

                    message.textContent = "Login successful!";
                    message.style.color = "green";
                    setTimeout(() => {
    if (result.role === "DONOR") {
        window.location.href = "/pages/donor-dashboard.html";
    } else if (result.role === "NGO") {
        window.location.href = "/pages/ngo-dashboard.html";
    } else if (result.role === "VOLUNTEER") {
        window.location.href = "/pages/volunteer-dashboard.html";
    }
}, 1000);

                } else {
                    message.textContent =
                        result.message || "Invalid email or password.";
                    message.style.color = "red";
                }

            } catch (error) {
                message.textContent = "Unable to connect to server.";
                message.style.color = "red";
            }

        });
    }
});
