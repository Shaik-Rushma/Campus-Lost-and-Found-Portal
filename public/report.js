
const reportForm = document.getElementById("reportForm");

// Image selection elements
const imageInput = document.getElementById("image");
const imageLabel = document.querySelector(".choose-file-btn");
const uploadHint = document.querySelector(".upload-hint");
const imageUpload = document.querySelector(".image-upload");

let previewURL = null;

// Show selected image details and preview
imageInput.addEventListener("change", () => {
    const imageFile = imageInput.files[0];

    if (!imageFile) return;

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    previewURL = URL.createObjectURL(imageFile);

    // Hide original upload button and hint
    imageLabel.style.display = "none";
    uploadHint.style.display = "none";

    // Remove previous preview
    const oldPreview = document.getElementById("imagePreview");
    if (oldPreview) {
        oldPreview.remove();
    }

    // Create preview container
    const preview = document.createElement("div");
    preview.id = "imagePreview";

    const image = document.createElement("img");
    image.src = previewURL;
    image.alt = "Selected item image";
    image.style.width = "120px";
    image.style.height = "100px";
    image.style.objectFit = "cover";
    image.style.borderRadius = "10px";

    const fileName = document.createElement("p");
    fileName.textContent = imageFile.name;

    const changeButton = document.createElement("button");
    changeButton.type = "button";
    changeButton.textContent = "Change Image";

    changeButton.addEventListener("click", () => {
        imageInput.click();
    });

    preview.appendChild(image);
    preview.appendChild(fileName);
    preview.appendChild(changeButton);

    imageUpload.appendChild(preview);
});

// Reset image preview
function resetImagePreview() {
    const preview = document.getElementById("imagePreview");

    if (preview) {
        preview.remove();
    }

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
        previewURL = null;
    }

    imageLabel.style.display = "";
    uploadHint.style.display = "";
}

reportForm.addEventListener("reset", resetImagePreview);

// Submit report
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

    const imageFile = imageInput.files[0];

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
