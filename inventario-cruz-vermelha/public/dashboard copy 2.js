// dashboard.js - versão corrigida
let allProducts = [];
let filtered = [];
let currentPage = 1;
let pageSize = 10;
let currentSort = { field: "daysOld", direction: "asc" };

let chartFamilyInstance = null;
let chartLocationInstance = null;

function safeVal(v) {
    if (v === null || v === undefined) return '';
    return v;
}

function compare(a, b, field) {
    const A = a[field];
    const B = b[field];

    // tentar interpretar como número
    const nA = Number(A);
    const nB = Number(B);
    const aIsNum = !Number.isNaN(nA);
    const bIsNum = !Number.isNaN(nB);

    if (aIsNum && bIsNum) {
        return nA - nB;
    }

    const sA = String(A ?? '').toLowerCase();
    const sB = String(B ?? '').toLowerCase();
    if (sA < sB) return -1;
    if (sA > sB) return 1;
    return 0;
}

async function loadProducts() {
    try {
        let page = 1;
        const pageSize = 1000;
        let fetched = [];
        let finished = false;

        while (!finished) {
            const res = await fetch(`/api/products?pagination[page]=${page}&pagination[pageSize]=${pageSize}`);
            const json = await res.json();

            const items = json.data || [];
            fetched = fetched.concat(items);

            if (items.length < pageSize) {
                finished = true; // acabou
            } else {
                page++; // continua para a próxima página
            }
        }

        allProducts = fetched;

        // calcular daysOld + color
        const now = new Date();
        allProducts = allProducts.map(p => {
            const receivedDate = p.receivedDate || null;
            let daysOld = 0, color = 'green';
            if (receivedDate) {
                const diff = Math.floor((now - new Date(receivedDate)) / 86400000);
                daysOld = diff;
                if (diff >= 90) color = 'red';
                else if (diff >= 60) color = 'orange';
                else if (diff >= 30) color = 'yellow';
            }
            return { ...p, daysOld, color };
        });

        populateLocationFilter();
        applyFilters();
    } catch (err) {
        console.error('Erro a carregar produtos', err);
    }
}


function populateLocationFilter() {
    const select = document.getElementById('filterLocation');
    // limpa opções (mantém a primeira)
    select.innerHTML = '<option value="">Localização (todas)</option>';

    const locations = Array.from(new Set(allProducts.map(p => (p.location || '').trim()).filter(x => x)));
    locations.sort((a, b) => a.localeCompare(b));
    locations.forEach(loc => {
        const opt = document.createElement('option');
        opt.value = opt.text = loc;
        select.appendChild(opt);
    });
}

function applyFilters() {
    const search = (document.getElementById('search').value || '').toLowerCase();
    const filterColor = document.getElementById('filterColor').value;
    const filterLocation = document.getElementById('filterLocation').value;
    const start = document.getElementById('filterStart').value;
    const end = document.getElementById('filterEnd').value;

    filtered = allProducts.filter(p => {
        const matchesSearch = !search || (
            (p.name || '').toString().toLowerCase().includes(search) ||
            (p.family || '').toString().toLowerCase().includes(search) ||
            (p.location || '').toString().toLowerCase().includes(search)
        );

        const matchesColor = !filterColor || (p.color === filterColor);
        const matchesLocation = !filterLocation || ((p.location || '') === filterLocation);

        let matchesDate = true;
        if (start) {
            const s = new Date(start);
            matchesDate = matchesDate && p.receivedDate && (new Date(p.receivedDate) >= s);
        }
        if (end) {
            const e = new Date(end);
            // considerar até fim do dia
            e.setHours(23, 59, 59, 999);
            matchesDate = matchesDate && p.receivedDate && (new Date(p.receivedDate) <= e);
        }

        return matchesSearch && matchesColor && matchesLocation && matchesDate;
    });

    // ao filtrar, voltar à página 1
    currentPage = 1;
    sortData();
    renderTable();
    updateKPIs();
    renderCharts();
}

function sortData() {
    const { field, direction } = currentSort;
    filtered.sort((a, b) => {
        const c = compare(a, b, field);
        return direction === 'asc' ? c : -c;
    });
}

function renderTable() {
    const tbody = document.querySelector('#products tbody');
    tbody.innerHTML = '';

    pageSize = Number(document.getElementById('selectPageSize').value) || 10;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    pageItems.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td><span class="color-dot ${p.color}"></span> ${p.color}</td>
      <td>${safeVal(p.name)}</td>
      <td>${safeVal(p.family)}</td>
      <td>${safeVal(p.quantity)}</td>
      <td>${safeVal(p.location)}</td>
      <td>${safeVal(p.receivedDate)}</td>
      <td>${safeVal(p.daysOld)}</td>
    `;
        tbody.appendChild(tr);
    });

    document.getElementById('pageInfo').innerText = `Página ${currentPage} / ${totalPages} — Showing ${pageItems.length} de ${filtered.length} (total ${allProducts.length})`;
}

function updateKPIs() {
    // Totais filtrados
    const totalProdutos = filtered.length;
    const totalUnidades = filtered.reduce((s, p) => s + (Number(p.quantity || 0)), 0);

    document.getElementById('kpi-total-produtos').innerText = totalProdutos;
    document.getElementById('kpi-total-unidades').innerText = totalUnidades;

    // Cores (produtos e unidades)
    const counters = {
        green: { produtos: 0, unidades: 0 },
        yellow: { produtos: 0, unidades: 0 },
        orange: { produtos: 0, unidades: 0 },
        red: { produtos: 0, unidades: 0 }
    };

    filtered.forEach(p => {
        const q = Number(p.quantity || 0);
        if (counters[p.color]) {
            counters[p.color].produtos++;
            counters[p.color].unidades += q;
        }
    });

    document.getElementById('kpi-green-produtos').innerText = counters.green.produtos;
    document.getElementById('kpi-yellow-produtos').innerText = counters.yellow.produtos;
    document.getElementById('kpi-orange-produtos').innerText = counters.orange.produtos;
    document.getElementById('kpi-red-produtos').innerText = counters.red.produtos;

    document.getElementById('kpi-green-unidades').innerText = counters.green.unidades;
    document.getElementById('kpi-yellow-unidades').innerText = counters.yellow.unidades;
    document.getElementById('kpi-orange-unidades').innerText = counters.orange.unidades;
    document.getElementById('kpi-red-unidades').innerText = counters.red.unidades;
}


function renderCharts() {
    // family counts (por família) — count de items
    const familyCounts = filtered.reduce((acc, p) => {
        const k = p.family || 'Sem família';
        acc[k] = (acc[k] || 0) + 1;
        return acc;
    }, {});

    // location counts
    const locationCounts = filtered.reduce((acc, p) => {
        const k = p.location || 'Sem local';
        acc[k] = (acc[k] || 0) + 1;
        return acc;
    }, {});

    // destruir instâncias anteriores
    if (chartFamilyInstance) { chartFamilyInstance.destroy(); chartFamilyInstance = null; }
    if (chartLocationInstance) { chartLocationInstance.destroy(); chartLocationInstance = null; }

    const familyCtx = document.getElementById('chartFamily').getContext('2d');
    chartFamilyInstance = new Chart(familyCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(familyCounts),
            datasets: [{
                label: 'Produtos por família',
                data: Object.values(familyCounts)
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const locCtx = document.getElementById('chartLocation').getContext('2d');
    chartLocationInstance = new Chart(locCtx, {
        type: 'pie',
        data: {
            labels: Object.keys(locationCounts),
            datasets: [{ label: 'Por localização', data: Object.values(locationCounts) }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

/* Eventos */
document.getElementById('search').addEventListener('input', applyFilters);
document.getElementById('filterColor').addEventListener('change', applyFilters);
document.getElementById('filterLocation').addEventListener('change', applyFilters);
document.getElementById('filterStart').addEventListener('change', applyFilters);
document.getElementById('filterEnd').addEventListener('change', applyFilters);
document.getElementById('selectPageSize').addEventListener('change', () => { currentPage = 1; renderTable(); });

document.getElementById('btnClear').addEventListener('click', () => {
    document.getElementById('search').value = '';
    document.getElementById('filterColor').value = '';
    document.getElementById('filterLocation').value = '';
    document.getElementById('filterStart').value = '';
    document.getElementById('filterEnd').value = '';
    applyFilters();
});

document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener('click', () => {
        const field = th.dataset.sort;
        if (currentSort.field === field) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.field = field;
            currentSort.direction = 'asc';
        }
        sortData();
        renderTable();
    });
});

document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) { currentPage--; renderTable(); }
});
document.getElementById('nextPage').addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage < totalPages) { currentPage++; renderTable(); }
});

// iniciar
loadProducts();
