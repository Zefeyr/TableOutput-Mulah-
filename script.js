// Main application logic
const CONFIG = {
    csvUrl: 'Table 1.csv',
};

// Calculations for Table 2
function calculateTable2(data) {
    // Helper to find value by Index
    // PapaParse with header: true produces objects like { Index: "A1", Value: "5" }
    // Note: CSV values are strings by default, so we parse them to integers.
    const getValue = (index) => {
        const row = data.find(item => item.Index === index);
        return row ? parseInt(row.Value, 10) : 0;
    };

    const A5 = getValue("A5");
    const A20 = getValue("A20");
    const A15 = getValue("A15");
    const A7 = getValue("A7");
    const A13 = getValue("A13");
    const A12 = getValue("A12");

    return [
        {
            Category: "Alpha",
            Value: A5 + A20
        },
        {
            Category: "Beta",
            Value: Math.round(A15 / A7) // Ensure integer result if division isn't clean
        },
        {
            Category: "Charlie",
            Value: A13 * A12
        }
    ];
}

// Render functions
function renderTable(containerId, data, headers) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = '<p>No data available.</p>';
        return;
    }

    const table = document.createElement('table');

    // Create Header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    headers.forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create Body
    const tbody = document.createElement('tbody');
    data.forEach(row => {
        const tr = document.createElement('tr');
        headers.forEach(header => {
            const td = document.createElement('td');
            td.textContent = row[header];
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    container.innerHTML = '';
    container.appendChild(table);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Use PapaParse to fetch and parse the CSV
    Papa.parse(CONFIG.csvUrl, {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: function (results) {
            if (results.errors.length) {
                console.error("CSV Parsing Error:", results.errors);
                document.getElementById('table1-container').innerHTML = '<p class="error">Error loading data.</p>';
                return;
            }

            const tableData = results.data;

            // Render Table 1
            renderTable('table1-container', tableData, ['Index', 'Value']);

            // Calculate and Render Table 2
            const table2Data = calculateTable2(tableData);
            renderTable('table2-container', table2Data, ['Category', 'Value']);
        },
        error: function (err) {
            console.error("Fetch Error:", err);
            document.getElementById('table1-container').innerHTML = '<p class="error">Failed to fetch data files. Please ensure you are running this on a server (e.g. python -m http.server).</p>';
        }
    });
});
