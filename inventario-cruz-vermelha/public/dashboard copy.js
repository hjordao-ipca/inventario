let allProducts = [];
let filtered = [];
let currentPage = 1;
const pageSize = 10;
let currentSort = { field: "daysOld", direction: "asc" }; // padrão: mais antigos primeiro

async function loadProducts() {
    const response = await fetch('/api/products');
    const json = await response.json();
    allProducts = json.data;

    applyFilters();
    populateLocationFilter();
    updateKPIs();
    renderTable();
    renderCharts();
}

function applyFilters() {
    const search = document.getElementById('search').value.toLowerCase();
    const filterColor = document.getElementById('filterColor').value;
    const filterLocation = document.getElementById('filterLocation').value;
    const filterDate = document.getElementById('filterDate').value;

    filtered = allProducts.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search)
            || p.family.toLowerCase().includes(search)
            || p.location.toLowerCase().includes(search);

        const matchesColor = filterColor ? p.color === filterColor : true;
        const matchesLocation = filterLocation ? p.location === filterLocation : true;
        const matchesDate = filterDate ? p.receivedDate === filterDate : true;

        return matchesSearch && matchesColor && matchesLocation && matchesDate;
    });

    sortData();
    renderTable();
    renderCharts();
    updateKPIs();
}

function sortData() {
    const { field, direction } = currentSort;

    filtered.sort((a, b) => {
        if (a[field] < b[field]) return direction === "asc" ? -1 : 1;
        if (a[field] > b[field]) return direction === "asc" ? 1 : -1;
        return 0;
    });
}

function renderTable() {
    const tbody = document.querySelector('#products tbody');
    tbody.innerHTML = '';

    const start = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    pageItems.forEach(p => {
        const row = document.createElement('tr');

        row.innerHTML = `
      <td><span class="color-dot ${p.color}"></span> ${p.color}</td>
      <td>${p.name}</td>
      <td>${p.family}</td>
      <td>${p.quantity}</td>
      <td>${p.location}</td>
      <td>${p.receivedDate}</td>
      <td>${p.daysOld}</td>
    `;

        tbody.appendChild(row);
    });

    document.getElementById('pageInfo').innerText =
        `Página ${currentPage} de ${Math.ceil(filtered.length / pageSize)}`;
}

function populateLocationFilter() {
    const select = document.getElementById('filterLocation');
    const locations = [...new Set(allProducts.map(p => p.location))];

    locations.forEach(loc => {
        const opt = document.createElement('option');
        opt.value = opt.text = loc;
        select.appendChild(opt);
    });
}

function updateKPIs() {
    const counters = { green: 0, yellow: 0, orange: 0, red: 0 };
    filtered.forEach(p => counters[p.color]++);

    document.getElementById("kpi-green").innerText = counters.green;
    document.getElementById("kpi-yellow").innerText = counters.yellow;
    document.getElementById("kpi-orange").innerText = counters.orange;
    document.getElementById("kpi-red").innerText = counters.red;
}

function renderCharts() {
    const familyCounts = {};
    const locationCounts = {};

    filtered.forEach(p => {
        familyCounts[p.family] = (familyCounts[p.family] || 0) + 1;
        locationCounts[p.location] = (locationCounts[p.location] || 0) + 1;
    });

    new Chart(document.getElementById('chartFamily'), {
        type: 'bar',
        data: {
            labels: Object.keys(familyCounts),
            datasets: [{
                data: Object.values(familyCounts)
            }]
        }
    });

    new Chart(document.getElementById('chartLocation'), {
        type: 'pie',
        data: {
            labels: Object.keys(locationCounts),
            datasets: [{
                data: Object.values(locationCounts)
            }]
        }
    });
}

// EVENTOS
document.getElementById('search').addEventListener('input', applyFilters);
document.getElementById('filterColor').addEventListener('change', applyFilters);
document.getElementById('filterLocation').addEventListener('change', applyFilters);
document.getElementById('filterDate').addEventListener('change', applyFilters);

document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
        const field = th.dataset.sort;

        if (currentSort.field === field) {
            currentSort.direction = currentSort.direction === "asc" ? "desc" : "asc";
        } else {
            currentSort.field = field;
            currentSort.direction = "asc";
        }

        sortData();
        renderTable();
    });
});

document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) { currentPage--; renderTable(); }
});
document.getElementById('nextPage').addEventListener('click', () => {
    if (currentPage < Math.ceil(filtered.length / pageSize)) {
        currentPage++;
        renderTable();
    }
});

// Start
loadProducts();
