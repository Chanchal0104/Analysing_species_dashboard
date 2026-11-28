
let categoryChart;
let trendChart;

async function loadDashboard() {
    const region = document.getElementById("regionFilter").value;
    const message = document.getElementById("dashboardMessage");

    message.textContent = "Loading biodiversity data...";

    try {
        const response = await fetch(
            `/api/dashboard/summary?region=${encodeURIComponent(region)}`
        );

        if (!response.ok) {
            throw new Error("Dashboard API is not available yet.");
        }

        const data = await response.json();

        document.getElementById("totalSpecies").textContent =
            Number(data.totalSpecies || 0).toLocaleString();

        document.getElementById("criticalSpecies").textContent =
            Number(data.CR || 0).toLocaleString();

        document.getElementById("endangeredSpecies").textContent =
            Number(data.EN || 0).toLocaleString();

        document.getElementById("vulnerableSpecies").textContent =
            Number(data.VU || 0).toLocaleString();

        message.textContent = "Data successfully loaded.";

        await loadCharts(region);

    } catch (error) {
        message.textContent =
            "Backend connection pending. Real IUCN data will appear after setup.";
        console.error(error);
    }
}

async function loadCharts(region) {
    try {
        const response = await fetch(
            `/api/dashboard/categories?region=${encodeURIComponent(region)}`
        );

        if (!response.ok) throw new Error("Category data unavailable");

        const data = await response.json();

        const labels = data.map(item => item.category);
        const values = data.map(item => item.total);

        if (categoryChart) categoryChart.destroy();

        categoryChart = new Chart(
            document.getElementById("categoryChart"),
            {
                type: "doughnut",
                data: {
                    labels,
                    datasets: [{
                        data: values,
                        backgroundColor: [
                            "#a52222", "#e67e22", "#f1c40f",
                            "#72a66a", "#218653", "#87939d",
                            "#aab1b8", "#55556b"
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { position: "bottom" }
                    }
                }
            }
        );

    } catch (error) {
        console.error("Category chart:", error);
    }

    try {
        const response = await fetch(
            `/api/dashboard/trends?region=${encodeURIComponent(region)}`
        );

        if (!response.ok) throw new Error("Trend data unavailable");

        const data = await response.json();

        if (trendChart) trendChart.destroy();

        trendChart = new Chart(
            document.getElementById("trendChart"),
            {
                type: "bar",
                data: {
                    labels: data.map(item => item.trend),
                    datasets: [{
                        label: "Species",
                        data: data.map(item => item.total),
                        backgroundColor: "#218653"
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { display: false }
                    }
                }
            }
        );

    } catch (error) {
        console.error("Trend chart:", error);
    }
}

document.getElementById("applyFilter")
    .addEventListener("click", loadDashboard);

loadDashboard();
