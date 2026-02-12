const fileInput = document.getElementById("csvFile");
const uploadBtn = document.getElementById("uploadBtn");
const btnText = document.getElementById("btnText");
const loader = document.getElementById("loader");
const resultsSection = document.getElementById("resultsSection");
const output = document.getElementById("output");
const statsGrid = document.getElementById("statsGrid");
const dropZone = document.getElementById("dropZone");
const fileNameDisplay = document.getElementById("fileNameDisplay");

fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        fileNameDisplay.innerText = e.target.files[0].name;
        dropZone.classList.add("selected");
    }
});

async function upload() {
    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload a CSV file first.");
        return;
    }

    // UI Feedback
    uploadBtn.disabled = true;
    btnText.style.display = "none";
    loader.style.display = "block";
    resultsSection.style.display = "none";

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("http://127.0.0.1:5000/segment", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            renderResults(data);
        } else {
            throw new Error(data.error || "Processing failed");
        }
    } catch (err) {
        console.error(err);
        alert("Backend error: " + err.message);
    } finally {
        uploadBtn.disabled = false;
        btnText.style.display = "block";
        loader.style.display = "none";
    }
}

function renderResults(data) {
    resultsSection.style.display = "block";

    // Summary Stats
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-label">Total Customers</div>
            <div class="stat-value">${data.total_customers}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Clusters Identified</div>
            <div class="stat-value">${Object.keys(data.cluster_distribution).length}</div>
        </div>
    `;

    // Distribution
    const distCard = document.createElement("div");
    distCard.className = "stat-card";
    distCard.innerHTML = `<div class="stat-label">Distribution</div>`;
    const distList = document.createElement("div");
    distList.style.marginTop = "0.5rem";

    for (const [cluster, count] of Object.entries(data.cluster_distribution)) {
        distList.innerHTML += `<div style="display:flex; justify-content:space-between; font-size: 0.9rem; margin-top:4px;">
            <span>Cluster ${cluster}</span>
            <span style="color: var(--accent); font-weight:600">${count} customers</span>
        </div>`;
    }
    distCard.appendChild(distList);
    statsGrid.appendChild(distCard);

    // Sample Output
    output.innerText = JSON.stringify(data.sample_output, null, 2);

    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}
