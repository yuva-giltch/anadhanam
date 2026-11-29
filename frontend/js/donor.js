document.addEventListener("DOMContentLoaded", function () {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");

    if (!token || role !== "DONOR") {
        alert("Please login with a Donor account.");
        window.location.href = "../login.html";
        return;
    }

    const donationForm = document.getElementById("donationForm");
    const message = document.getElementById("message");

    // Create Donation
    donationForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const donation = {
            foodName: document.getElementById("foodName").value.trim(),
            foodDescription: document.getElementById("foodDescription").value.trim(),
            quantity: Number(document.getElementById("quantity").value),
            quantityUnit: document.getElementById("quantityUnit").value.trim(),
            foodType: document.getElementById("foodType").value.trim(),
            preparedAt: document.getElementById("preparedAt").value,
            expiryAt: document.getElementById("expiryAt").value,
            pickupAddress: document.getElementById("pickupAddress").value.trim()
        };

        try {

            const response = await fetch("/api/donations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify(donation)
            });

            const result = await response.json();

            if (response.ok) {
                message.textContent = "Food donation created successfully!";
                message.style.color = "green";

                donationForm.reset();
                loadDonations();

            } else {
                message.textContent = "Failed to create donation.";
                message.style.color = "red";
            }

        } catch (error) {
            message.textContent = "Server connection failed.";
            message.style.color = "red";
        }

    });

    // Load Donations
    async function loadDonations() {

        try {

            const response = await fetch("/api/donations", {
                headers: {
                    "Authorization": "Bearer " + token
                }
            });

            if (!response.ok) {
                throw new Error("Unable to load donations");
            }

            const donations = await response.json();

            const donationList = document.getElementById("donationList");

            donationList.innerHTML = "";

            const myDonations = donations.filter(
                donation => donation.donorEmail === localStorage.getItem("userEmail")
            );

            if (myDonations.length === 0) {
                donationList.textContent = "No donations created yet.";
                return;
            }

            myDonations.forEach(donation => {

                const card = document.createElement("div");
                card.className = "card";

                const title = document.createElement("h3");
                title.textContent = donation.foodName;

                const details = document.createElement("p");
                details.textContent =
                    "Quantity: " + donation.quantity + " " + donation.quantityUnit +
                    " | Status: " + donation.status;

                card.appendChild(title);
                card.appendChild(details);

                donationList.appendChild(card);

            });

        } catch (error) {
            document.getElementById("donationList").textContent =
                "Unable to load donations.";
        }
    }

    // Logout
    document.getElementById("logoutButton").addEventListener("click", function () {
        localStorage.clear();
        window.location.href = "../login.html";
    });

    loadDonations();

});
