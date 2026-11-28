
async function loadThreats() {
    const message = document.getElementById("threatMessage");

    try {
        const response = await fetch("/api/threats");

        if (!response.ok) throw new Error("Threat API unavailable");

        const result = await response.json();
        const threats = result.data || [];

        if (!threats.length) {
            message.textContent = "No threat records available.";
            return;
        }

        message.textContent = `${threats.length} threat records loaded.`;

        new Chart(document.getElementById("threatChart"), {
            type: "bar",
            data: {
                labels: threats.map(item => item.threat_name),
                datasets: [{
                    label: "Linked assessment records",
                    data: threats.map(item => item.total),
                    backgroundColor: "#218653"
                }]
            },
            options: {
                indexAxis: "y",
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });

    } catch (error) {
        message.textContent =
            "Backend connection pending. Threat data will appear after setup.";
        console.error(error);
    }
}

loadThreats();
