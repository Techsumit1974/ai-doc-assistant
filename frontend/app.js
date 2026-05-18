const API_BASE = "http://localhost:3000/api";

const statusBox = document.getElementById("status");
const outputBox = document.getElementById("output");

async function uploadFile() {
    try {
        const fileInput = document.getElementById("fileInput");
        const file = fileInput.files[0];

        if (!file) {
            alert("Please select a file");
            return;
        }

        statusBox.textContent = "Uploading document...";

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(`${API_BASE}/upload`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error);
        }

        statusBox.textContent =
            `Upload successful (${data.chunkCount} chunks created)`;

        outputBox.textContent = data.preview;

    } catch (error) {
        statusBox.textContent = "Upload failed";
        outputBox.textContent = error.message;
    }
}

async function askQuestion() {
    try {
        const question =
            document.getElementById("questionInput").value.trim();

        if (!question) {
            alert("Enter a question");
            return;
        }

        statusBox.textContent = "Thinking...";

        const response = await fetch(`${API_BASE}/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error);
        }

        statusBox.textContent = "Answer ready";

        outputBox.textContent = data.answer;

    } catch (error) {
        statusBox.textContent = "Error";
        outputBox.textContent = error.message;
    }
}