
async function searchSpecies() {
    const search = document.getElementById("speciesSearch").value.trim();
    const category = document.getElementById("categoryFilter").value;
    const message = document.getElementById("speciesMessage");
    const table = document.getElementById("speciesTable");

    message.textContent = "Searching species...";
    table.innerHTML = "";

    try {
        const params = new URLSearchParams();

        if (search) params.set("search", search);
        if (category) params.set("category", category);

        const response = await fetch(`/api/species?${params.toString()}`);

        if (!response.ok) throw new Error("Species API unavailable");

        const result = await response.json();
        const species = result.data || [];

        if (species.length === 0) {
            message.textContent = "No species found.";
            table.innerHTML =
                '<tr><td colspan="4">No matching records.</td></tr>';
            return;
        }

        message.textContent = `${species.length} species found.`;

        species.forEach(item => {
            const row = document.createElement("tr");

            const values = [
                item.scientific_name,
                item.category,
                item.population_trend || "Unknown",
                item.assessment_year || "Not available"
            ];

            values.forEach((value, index) => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "Not available";

                if (index === 1) {
                    const badge = document.createElement("span");
                    badge.className = `status ${value}`;
                    badge.textContent = value || "Unknown";
                    cell.replaceChildren(badge);
                }

                row.appendChild(cell);
            });

            table.appendChild(row);
        });

    } catch (error) {
        message.textContent =
            "Backend connection pending. Please try again after setup.";
        console.error(error);
    }
}

document.getElementById("searchButton")
    .addEventListener("click", searchSpecies);

document.getElementById("speciesSearch")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") searchSpecies();
    });

document.getElementById("categoryFilter")
    .addEventListener("change", searchSpecies);
