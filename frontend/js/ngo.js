const token = localStorage.getItem("token");
const userRole = localStorage.getItem("userRole");
const userEmail = localStorage.getItem("userEmail");

if (!token || userRole !== "NGO") {
    alert("Please login with an NGO account.");
    window.location.href = "../login.html";
}

const API_URL = "/api/donations";

const headers = {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
};

const availableDiv = document.getElementById("availableDonations");
const claimedDiv = document.getElementById("claimedDonations");
const message = document.getElementById("message");

// Load available donations
async function loadAvailableDonations() {
    try {
        const response = await fetch(`${API_URL}/ngo/available`, {
            headers
        });

        if (!response.ok) {
            throw new Error("Unable to load available donations.");
        }

        const donations = await response.json();
        availableDiv.replaceChildren();

        if (donations.length === 0) {
            availableDiv.textContent = "No available donations.";
            return;
        }

        donations.forEach(donation => {
            const card = document.createElement("div");
            const title = document.createElement("h3");
            const details = document.createElement("p");
            const button = document.createElement("button");

            title.textContent = donation.foodName;
            details.textContent =
                `Quantity: ${donation.quantity} ${donation.quantityUnit} | ` +
                `Food Type: ${donation.foodType}`;

            button.textContent = "Claim Donation";

            button.addEventListener("click", () => {
                claimDonation(donation.donationId);
            });

            card.append(title, details, button);
            availableDiv.appendChild(card);
        });

    } catch (error) {
        availableDiv.textContent = error.message;
    }
}

// Claim donation
async function claimDonation(donationId) {
    try {
        const response = await fetch(
            `${API_URL}/ngo/${donationId}/claim`,
            {
                method: "POST",
                headers
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to claim donation.");
        }

        message.textContent = "Donation claimed successfully!";

        loadAvailableDonations();
        loadClaimedDonations();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Load donations claimed by this NGO
async function loadClaimedDonations() {
    try {
        const response = await fetch(API_URL, {
            headers
        });

        if (!response.ok) {
            throw new Error("Unable to load claimed donations.");
        }

        const donations = await response.json();

        claimedDiv.replaceChildren();

        const myDonations = donations.filter(
            donation => donation.claimedByNgoEmail === userEmail
        );

        if (myDonations.length === 0) {
            claimedDiv.textContent = "You have not claimed any donations.";
            return;
        }

        myDonations.forEach(donation => {
            const card = document.createElement("div");
            const title = document.createElement("h3");
            const details = document.createElement("p");
            const input = document.createElement("input");
            const button = document.createElement("button");

            title.textContent = donation.foodName;
            details.textContent =
                `Status: ${donation.status} | Pickup: ${donation.pickupStatus}`;

            input.type = "email";
            input.placeholder = "Volunteer email";

            button.textContent = "Assign Volunteer";

            button.addEventListener("click", () => {
                assignVolunteer(donation.donationId, input.value);
            });

            card.append(title, details, input, button);
            claimedDiv.appendChild(card);
        });

    } catch (error) {
        claimedDiv.textContent = error.message;
    }
}

// Assign volunteer
async function assignVolunteer(donationId, volunteerEmail) {
    if (!volunteerEmail.trim()) {
        message.textContent = "Please enter a volunteer email.";
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/ngo/${donationId}/assign-volunteer`,
            {
                method: "POST",
                headers,
                body: JSON.stringify({ volunteerEmail })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to assign volunteer.");
        }

        message.textContent = "Volunteer assigned successfully!";
        loadClaimedDonations();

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
loadAvailableDonations();
loadClaimedDonations();
