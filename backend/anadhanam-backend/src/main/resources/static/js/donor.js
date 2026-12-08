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
    const submitButton = donationForm.querySelector('button[type="submit"]');

    donationForm.addEventListener("submit", async function (event) {

        event.preventDefault();
        submitButton.disabled = true;

        try {

            let foodImageKey = null;
            const imageFile = document.getElementById("foodImage").files[0];

            // Step 1: Upload image to S3
            if (imageFile) {

                const allowedTypes = [
                    "image/jpeg",
                    "image/png",
                    "image/webp"
                ];

                if (!allowedTypes.includes(imageFile.type)) {
                    throw new Error("Only JPG, PNG and WEBP images are allowed.");
                }

                if (imageFile.size > 5 * 1024 * 1024) {
                    throw new Error("Image must not exceed 5 MB.");
                }

                message.textContent = "Uploading image to AWS S3...";

                const formData = new FormData();
                formData.append("file", imageFile);

                const uploadResponse = await fetch("/api/images/upload", {
                    method: "POST",
                    headers: {
                        "Authorization": "Bearer " + token
                    },
                    body: formData
                });

                const uploadResult = await uploadResponse.json();

                if (!uploadResponse.ok) {
                    throw new Error(
                        typeof uploadResult === "string"
                            ? uploadResult
                            : "Image upload failed."
                    );
                }

                foodImageKey = uploadResult.imageKey;
            }

            // Step 2: Prepare donation
            const donation = {
                foodName: document.getElementById("foodName").value.trim(),
                foodDescription: document.getElementById("foodDescription").value.trim(),
                foodImageKey: foodImageKey,
                quantity: Number(document.getElementById("quantity").value),
                quantityUnit: document.getElementById("quantityUnit").value.trim(),
                foodType: document.getElementById("foodType").value.trim(),
                preparedAt: document.getElementById("preparedAt").value,
                expiryAt: document.getElementById("expiryAt").value,
                pickupAddress: document.getElementById("pickupAddress").value.trim()
            };

            // Step 3: Save donation in DynamoDB
            message.textContent = "Creating food donation...";

            const response = await fetch("/api/donations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify(donation)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    typeof result === "string"
                        ? result
                        : "Failed to create donation."
                );
            }

            message.textContent = "Food donation created successfully! 💚";
            message.style.color = "green";

            donationForm.reset();
            loadDonations();

        } catch (error) {

            message.textContent = error.message || "Something went wrong.";
            message.style.color = "red";

        } finally {
            submitButton.disabled = false;
        }
    });

    // Load donations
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
                donation =>
                    donation.donorEmail === localStorage.getItem("userEmail")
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
                    "Quantity: " + donation.quantity + " " +
                    donation.quantityUnit +
                    " | Status: " + donation.status;

                card.appendChild(title);
                card.appendChild(details);

                if (donation.foodImageUrl) {
                    const image = document.createElement("img");
                    image.src = donation.foodImageUrl;
                    image.alt = donation.foodName;
                    image.style.width = "100%";
                    image.style.maxWidth = "320px";
                    image.style.height = "200px";
                    image.style.objectFit = "cover";
                    image.style.borderRadius = "12px";
                    image.style.marginTop = "12px";
                    card.appendChild(image);
                }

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
