
const reportForm = document.getElementById("reportForm");

reportForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("token");
    const message = document.getElementById("message");

    if (!token) {
        message.textContent = "Please log in before reporting an item.";
        message.style.color = "red";
        return;
    }

    const formData = new FormData();

    formData.append("name", document.getElementById("name").value.trim());
    formData.append("category", document.getElementById("category").value);
    formData.append("description", document.getElementById("description").value.trim());
    formData.append("location", document.getElementById("location").value.trim());
    formData.append("building", document.getElementById("building").value.trim());
    formData.append("date", document.getElementById("date").value);
    formData.append("type", document.getElementById("type").value);

    const imageFile = document.getElementById("image").files[0];

    if (imageFile) {
        formData.append("image", imageFile);
    }

    try {
        const response = await fetch("/api/items", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Item reported successfully!";
            message.style.color = "green";
            reportForm.reset();
        } else {
            message.textContent = data.message || "Failed to report item.";
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent = "Server connection failed.";
        message.style.color = "red";
    }
});
