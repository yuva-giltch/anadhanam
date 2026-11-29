const token = localStorage.getItem("token");
const userRole = localStorage.getItem("userRole");

if (!token || userRole !== "VOLUNTEER") {
    alert("Please login with a Volunteer account.");
    window.location.href = "../login.html";
}

const API_URL = "/api/donations";
const assignedDiv = document.getElementById("assignedDonations");
const message = document.getElementById("message");

const headers = {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
};

// Load assigned donations
async function loadAssignedDonations() {
    try {
        const response = await fetch(
            `${API_URL}/volunteer/assigned`,
            { headers }
        );

        if (!response.ok) {
            throw new Error("Unable to load assigned donations.");
        }

        const donations = await response.json();
        assignedDiv.replaceChildren();

        if (donations.length === 0) {
            assignedDiv.textContent = "No assigned pickups yet.";
            return;
        }

        donations.forEach(donation => {
            const card = document.createElement("div");
            const title = document.createElement("h3");
            const details = document.createElement("p");
            const address = document.createElement("p");
            const button = document.createElement("button");

            title.textContent = donation.foodName;

            details.textContent =
                `Quantity: ${donation.quantity} ${donation.quantityUnit} | ` +
                `Status: ${donation.pickupStatus}`;

            address.textContent =
                `Pickup Address: ${donation.pickupAddress}`;

            if (donation.pickupStatus === "ASSIGNED") {
                button.textContent = "Mark as Picked Up";
                button.addEventListener("click", () => {
                    updatePickupStatus(donation.donationId, "PICKED_UP");
                });
            } else if (donation.pickupStatus === "PICKED_UP") {
                button.textContent = "Mark as Delivered";
                button.addEventListener("click", () => {
                    updatePickupStatus(donation.donationId, "DELIVERED");
                });
            } else {
                button.textContent = "Delivered";
                button.disabled = true;
            }

            card.append(title, details, address, button);
            assignedDiv.appendChild(card);
        });

    } catch (error) {
        assignedDiv.textContent = error.message;
    }
}

// Update pickup status
async function updatePickupStatus(donationId, pickupStatus) {
    try {
        const response = await fetch(
            `${API_URL}/volunteer/${donationId}/pickup-status`,
            {
                method: "PUT",
                headers,
                body: JSON.stringify({ pickupStatus })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to update pickup status."
            );
        }

        message.textContent =
            `Donation status updated to ${pickupStatus}!`;

        loadAssignedDonations();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Logout
document.getElementById("logoutButton").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "../login.html";
});

// Initial loading
loadAssignedDonations();
