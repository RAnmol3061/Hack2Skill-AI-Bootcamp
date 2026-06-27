/**
 * Chhattisgarh IT Investment Dashboard Application Logic
 * Powered by Chart.js & Vanilla JavaScript
 * Enhanced with Official Government Project & Report Links
 */

document.addEventListener("DOMContentLoaded", () => {
    // Application State
    const state = {
        theme: "dark",
        yearRange: "all",
        sector: "all",
        region: "all",
        searchQuery: "",
        charts: {}
    };

    // DOM Elements
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const exportDataBtn = document.getElementById("exportDataBtn");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    
    const yearRangeSelect = document.getElementById("yearRangeSelect");
    const sectorFilter = document.getElementById("sectorFilter");
    const regionFilter = document.getElementById("regionFilter");
    const tableSearchInput = document.getElementById("tableSearchInput");
    
    const dataTableBody = document.getElementById("dataTableBody");
    const tableRecordCount = document.getElementById("tableRecordCount");
    const timelineContainer = document.getElementById("timelineContainer");

    // KPI Elements
    const kpiTotalInvestment = document.getElementById("kpiTotalInvestment");
    const kpiExports = document.getElementById("kpiExports");
    const kpiEmployment = document.getElementById("kpiEmployment");
    const kpiClusters = document.getElementById("kpiClusters");

    // Initialize Application
    initApp();

    function initApp() {
        setupEventListeners();
        renderTimeline();
        initCharts();
        updateDashboard();
    }

    // Event Listeners Setup
    function setupEventListeners() {
        themeToggleBtn.addEventListener("click", toggleTheme);
        exportDataBtn.addEventListener("click", exportToCSV);
        resetFiltersBtn.addEventListener("click", resetFilters);

        yearRangeSelect.addEventListener("change", (e) => {
            state.yearRange = e.target.value;
            updateDashboard();
        });

        sectorFilter.addEventListener("change", (e) => {
            state.sector = e.target.value;
            updateDashboard();
        });

        regionFilter.addEventListener("change", (e) => {
            state.region = e.target.value;
            updateDashboard();
        });

        tableSearchInput.addEventListener("input", (e) => {
            state.searchQuery = e.target.value.toLowerCase().trim();
            renderTable();
        });
    }

    // Toggle Light / Dark Theme
    function toggleTheme() {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.body.className = `${state.theme}-theme`;
        
        const icon = themeToggleBtn.querySelector("i");
        if (state.theme === "light") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }

        // Update Chart Colors for Theme
        updateChartThemeColors();
    }

    // Reset All Filters
    function resetFilters() {
        state.yearRange = "all";
        state.sector = "all";
        state.region = "all";
        state.searchQuery = "";

        yearRangeSelect.value = "all";
        sectorFilter.value = "all";
        regionFilter.value = "all";
        tableSearchInput.value = "";

        updateDashboard();
    }

    // Filter Data Helper
    function getFilteredData() {
        return rawInvestmentData.filter(item => {
            // Year Filter
            if (state.yearRange !== "all") {
                const [start, end] = state.yearRange.split("-").map(Number);
                if (item.year < start || item.year > end) return false;
            }

            // Sector Filter
            if (state.sector !== "all") {
                if (item.primarySector !== state.sector) return false;
            }

            // Region Filter
            if (state.region !== "all") {
                if (item.primaryHub !== state.region) return false;
            }

            return true;
        });
    }

    // Update Entire Dashboard
    function updateDashboard() {
        const filtered = getFilteredData();
        updateKPIs(filtered);
        updateCharts(filtered);
        renderTable();
    }

    // Update KPI Metric Cards
    function updateKPIs(data) {
        if (data.length === 0) {
            kpiTotalInvestment.textContent = "₹0 Cr";
            kpiExports.textContent = "₹0 Cr";
            kpiEmployment.textContent = "0";
            kpiClusters.textContent = "N/A";
            return;
        }

        const totalInv = data.reduce((sum, item) => sum + item.totalInvestment, 0);
        const maxExport = Math.max(...data.map(item => item.softwareExports));
        const totalJobs = data.reduce((sum, item) => sum + item.jobsCreated, 0);
        const activeHubs = new Set(data.map(item => item.primaryHub)).size;

        kpiTotalInvestment.textContent = `₹${totalInv.toLocaleString("en-IN")} Cr`;
        kpiExports.textContent = `₹${maxExport.toFixed(1)} Cr`;
        kpiEmployment.textContent = `${totalJobs.toLocaleString("en-IN")}+`;
        kpiClusters.textContent = `${activeHubs} Active Hubs`;
    }

    // Chart.js Color Palette Helpers
    function getChartThemeColors() {
        const isDark = state.theme === "dark";
        return {
            textColor: isDark ? "#94a3b8" : "#475569",
            gridColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)",
            tooltipBg: isDark ? "rgba(19, 27, 46, 0.95)" : "rgba(255, 255, 255, 0.95)",
            tooltipText: isDark ? "#f1f5f9" : "#1e293b"
        };
    }

    function updateChartThemeColors() {
        const colors = getChartThemeColors();
        Object.values(state.charts).forEach(chart => {
            if (chart.options.scales) {
                Object.values(chart.options.scales).forEach(scale => {
                    if (scale.ticks) scale.ticks.color = colors.textColor;
                    if (scale.grid) scale.grid.color = colors.gridColor;
                });
            }
            if (chart.options.plugins && chart.options.plugins.legend) {
                chart.options.plugins.legend.labels.color = colors.textColor;
            }
            chart.update();
        });
    }

    // Initialize Chart Instances
    function initCharts() {
        const themeColors = getChartThemeColors();

        // Chart 1: Investment Inflow Bar Chart
        const ctx1 = document.getElementById("investmentTrendChart").getContext("2d");
        state.charts.investmentTrend = new Chart(ctx1, {
            type: "bar",
            data: { labels: [], datasets: [] },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: "top", labels: { color: themeColors.textColor } },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipText, bodyColor: themeColors.tooltipText }
                },
                scales: {
                    x: { ticks: { color: themeColors.textColor }, grid: { color: themeColors.gridColor } },
                    y: { 
                        ticks: { color: themeColors.textColor, callback: value => `₹${value}Cr` }, 
                        grid: { color: themeColors.gridColor } 
                    }
                }
            }
        });

        // Chart 2: Sector Distribution Doughnut Chart
        const ctx2 = document.getElementById("sectorDistributionChart").getContext("2d");
        state.charts.sectorDistribution = new Chart(ctx2, {
            type: "doughnut",
            data: { labels: [], datasets: [] },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: "bottom", labels: { color: themeColors.textColor, boxWidth: 12, padding: 14 } },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipText, bodyColor: themeColors.tooltipText }
                },
                cutout: "65%"
            }
        });

        // Chart 3: Exports Line Chart
        const ctx3 = document.getElementById("exportsTrendChart").getContext("2d");
        state.charts.exportsTrend = new Chart(ctx3, {
            type: "line",
            data: { labels: [], datasets: [] },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: "top", labels: { color: themeColors.textColor } },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipText, bodyColor: themeColors.tooltipText }
                },
                scales: {
                    x: { ticks: { color: themeColors.textColor }, grid: { color: themeColors.gridColor } },
                    y: { 
                        ticks: { color: themeColors.textColor, callback: value => `₹${value}Cr` }, 
                        grid: { color: themeColors.gridColor } 
                    }
                }
            }
        });

        // Chart 4: Regional Hub Horizontal Bar Chart
        const ctx4 = document.getElementById("regionalHubChart").getContext("2d");
        state.charts.regionalHub = new Chart(ctx4, {
            type: "bar",
            data: { labels: [], datasets: [] },
            options: {
                indexAxis: "y",
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipText, bodyColor: themeColors.tooltipText }
                },
                scales: {
                    x: { ticks: { color: themeColors.textColor, callback: value => `₹${value}Cr` }, grid: { color: themeColors.gridColor } },
                    y: { ticks: { color: themeColors.textColor }, grid: { color: themeColors.gridColor } }
                }
            }
        });
    }

    // Update Charts with Filtered Data
    function updateCharts(data) {
        const years = data.map(d => d.year);
        
        // Update Chart 1: Investment Inflow
        const totalInvestments = data.map(d => d.totalInvestment);
        
        state.charts.investmentTrend.data = {
            labels: years,
            datasets: [
                {
                    label: "Capital Investment Inflow (₹ Cr)",
                    data: totalInvestments,
                    backgroundColor: "rgba(0, 242, 254, 0.6)",
                    borderColor: "#00f2fe",
                    borderWidth: 2,
                    borderRadius: 6
                }
            ]
        };
        state.charts.investmentTrend.update();

        // Update Chart 2: Sector Distribution
        const sectorSums = { "Software & ITeS": 0, "ESDM Hardware": 0, "Data Center & Cloud": 0, "E-Governance Infra": 0 };
        data.forEach(d => {
            Object.keys(sectorSums).forEach(sec => {
                sectorSums[sec] += d.sectorBreakdown[sec] || 0;
            });
        });

        state.charts.sectorDistribution.data = {
            labels: Object.keys(sectorSums),
            datasets: [{
                data: Object.values(sectorSums),
                backgroundColor: ["#00f2fe", "#7f00ff", "#00e676", "#ff9100"],
                borderWidth: 0
            }]
        };
        state.charts.sectorDistribution.update();

        // Update Chart 3: Exports Trend
        const exports = data.map(d => d.softwareExports);
        state.charts.exportsTrend.data = {
            labels: years,
            datasets: [{
                label: "STPI Software & Tech Exports (₹ Cr)",
                data: exports,
                fill: true,
                backgroundColor: "rgba(0, 230, 118, 0.15)",
                borderColor: "#00e676",
                borderWidth: 3,
                tension: 0.3,
                pointBackgroundColor: "#00e676",
                pointRadius: 4
            }]
        };
        state.charts.exportsTrend.update();

        // Update Chart 4: Regional Hub
        const regionSums = { "Nava Raipur": 0, "Bhilai-Durg": 0, "Raipur City": 0, "Bilaspur & Others": 0 };
        data.forEach(d => {
            Object.keys(regionSums).forEach(reg => {
                regionSums[reg] += d.regionalBreakdown[reg] || 0;
            });
        });

        state.charts.regionalHub.data = {
            labels: Object.keys(regionSums),
            datasets: [{
                label: "Capital Inflow (₹ Cr)",
                data: Object.values(regionSums),
                backgroundColor: ["rgba(0, 242, 254, 0.8)", "rgba(127, 0, 255, 0.8)", "rgba(255, 145, 0, 0.8)", "rgba(148, 163, 184, 0.8)"],
                borderRadius: 6
            }]
        };
        state.charts.regionalHub.update();
    }

    // Render Policy Timeline Nodes with Project Report Links
    function renderTimeline() {
        timelineContainer.innerHTML = policyMilestones.map(item => `
            <div class="timeline-card">
                <span class="timeline-year">${item.year}</span>
                <h4 class="timeline-title">${item.title}</h4>
                <p class="timeline-desc">${item.description}</p>
                <a href="${item.reportLink}" target="_blank" rel="noopener" class="timeline-report-link">
                    <i class="fa-solid fa-file-pdf"></i> Official Report / Portal <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `).join("");
    }

    // Render Data Table with Interactive Source Links
    function renderTable() {
        let filtered = getFilteredData();

        // Search Query Filter
        if (state.searchQuery) {
            filtered = filtered.filter(d => 
                d.year.toString().includes(state.searchQuery) ||
                d.primarySector.toLowerCase().includes(state.searchQuery) ||
                d.initiatives.toLowerCase().includes(state.searchQuery) ||
                d.primaryHub.toLowerCase().includes(state.searchQuery) ||
                d.source.toLowerCase().includes(state.searchQuery)
            );
        }

        tableRecordCount.textContent = filtered.length;

        if (filtered.length === 0) {
            dataTableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 30px; color: var(--text-secondary);">
                        <i class="fa-solid fa-folder-open" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>
                        No investment records match your current filter criteria.
                    </td>
                </tr>
            `;
            return;
        }

        dataTableBody.innerHTML = filtered.map(d => `
            <tr>
                <td class="table-year">${d.year}</td>
                <td><span class="table-sector-tag">${d.primarySector}</span></td>
                <td style="max-width: 320px;">${d.initiatives}</td>
                <td style="font-weight: 700;">₹${d.totalInvestment.toLocaleString("en-IN")} Cr</td>
                <td>${d.jobsCreated.toLocaleString("en-IN")}</td>
                <td><i class="fa-solid fa-location-dot" style="color: var(--accent-cyan); margin-right: 4px;"></i> ${d.primaryHub}</td>
                <td>
                    <a href="${d.reportLink}" target="_blank" rel="noopener" class="source-report-link" title="Click to open official project report / portal">
                        <i class="fa-solid fa-file-invoice"></i> ${d.source}
                    </a>
                </td>
            </tr>
        `).join("");
    }

    // Export Data to CSV Helper
    function exportToCSV() {
        const filtered = getFilteredData();
        if (filtered.length === 0) {
            alert("No data available to export under current filters.");
            return;
        }

        const headers = ["Year", "Primary Sector", "Initiatives", "Total Investment (INR Cr)", "Software Exports (INR Cr)", "Jobs Created", "Primary Hub", "Data Source", "Report Link"];
        const rows = filtered.map(d => [
            d.year,
            `"${d.primarySector}"`,
            `"${d.initiatives.replace(/"/g, '""')}"`,
            d.totalInvestment,
            d.softwareExports,
            d.jobsCreated,
            `"${d.primaryHub}"`,
            `"${d.source.replace(/"/g, '""')}"`,
            `"${d.reportLink}"`
        ]);

        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `chhattisgarh_it_investment_data_${state.yearRange}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
});
