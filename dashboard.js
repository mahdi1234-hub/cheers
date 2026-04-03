// ============================================================
// SolarVista - Solar Panel Performance Dashboard
// Comprehensive Frappe Charts implementation showcasing:
// - Axis Charts (bar, line, scatter)
// - Area and Trends
// - Annotations (yMarkers, yRegions)
// - Mixed Charts (axis-mixed)
// - Aggregate Charts (pie, percentage, donut)
// - Data Modification (addDataPoint, removeDataPoint, update)
// - Navigation (isNavigable)
// - Heatmap
// - Exporting (.toSVG)
// - Configuration (colors, tooltipOptions, barOptions, etc.)
// ============================================================

// Store chart instances globally for API access
const charts = {};

// ============ Utility Functions ============

function generateHourLabels() {
    return ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM',
            '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM'];
}

function generateMonthLabels() {
    return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
}

function generateWeekLabels() {
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
}

function randomInRange(min, max) {
    return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

function generateHeatmapData() {
    const dataPoints = {};
    const now = new Date();
    const start = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    for (let d = new Date(start); d <= now; d.setDate(d.getDate() + 1)) {
        const ts = Math.floor(d.getTime() / 1000);
        // Simulate solar output: higher in summer months, lower in winter
        const month = d.getMonth();
        const seasonFactor = Math.sin((month - 2) * Math.PI / 6) * 0.5 + 0.5;
        const base = Math.floor(seasonFactor * 30 + Math.random() * 15);
        // Weekends might have different patterns (less shading from industrial activity)
        const dayOfWeek = d.getDay();
        const weekendBonus = (dayOfWeek === 0 || dayOfWeek === 6) ? 3 : 0;
        dataPoints[ts] = Math.min(base + weekendBonus, 40);
    }
    return dataPoints;
}

// Set last updated timestamp
document.getElementById('lastUpdated').textContent = 
    'Last updated: ' + new Date().toLocaleString();

// ============================================================
// 1. MIXED AXIS CHART - Energy Production vs Consumption
//    Features: axis-mixed type, bar + line combo, colors, 
//    barOptions, lineOptions, tooltipOptions
// ============================================================

const mixedData = {
    labels: generateHourLabels(),
    datasets: [
        {
            name: "Production (kWh)",
            type: "bar",
            values: [2.1, 5.8, 12.4, 22.6, 31.2, 38.5, 42.1, 40.3, 36.7, 30.2, 22.8, 14.5, 8.2, 3.1, 0.4]
        },
        {
            name: "Consumption (kWh)",
            type: "line",
            values: [8.2, 7.5, 9.1, 12.3, 15.6, 18.2, 22.4, 24.1, 21.3, 19.8, 17.2, 15.6, 14.8, 16.2, 12.5]
        },
        {
            name: "Grid Export (kWh)",
            type: "line",
            values: [0, 0, 3.3, 10.3, 15.6, 20.3, 19.7, 16.2, 15.4, 10.4, 5.6, 0, 0, 0, 0]
        }
    ],
    yMarkers: [
        {
            label: "Peak Capacity",
            value: 45,
            options: { labelPos: 'left' }
        }
    ],
    yRegions: [
        {
            label: "Optimal Range",
            start: 30,
            end: 42,
            options: { labelPos: 'right' }
        }
    ]
};

charts.mixedChart = new frappe.Chart("#mixed-chart", {
    data: mixedData,
    type: 'axis-mixed',
    height: 320,
    colors: ['#f59e0b', '#3b82f6', '#10b981'],
    barOptions: {
        spaceRatio: 0.4,
        stacked: 0
    },
    lineOptions: {
        regionFill: 0,
        dotSize: 4,
        hideLine: 0,
        hideDots: 0,
        heatline: 0
    },
    tooltipOptions: {
        formatTooltipX: d => d + ' Hours',
        formatTooltipY: d => d + ' kWh'
    },
    axisOptions: {
        xAxisMode: 'tick',
        xIsSeries: 1
    },
    isNavigable: 0
});

// ============================================================
// 2. AREA CHART - Solar Irradiance Trends
//    Features: line type, regionFill, heatline, hideDots
// ============================================================

const areaData = {
    labels: generateHourLabels(),
    datasets: [
        {
            name: "Direct Irradiance (W/m²)",
            values: [50, 120, 280, 520, 720, 880, 950, 920, 810, 640, 420, 230, 100, 30, 5]
        },
        {
            name: "Diffuse Irradiance (W/m²)",
            values: [30, 65, 110, 180, 240, 280, 300, 290, 260, 210, 150, 90, 50, 20, 5]
        }
    ],
    yMarkers: [
        {
            label: "STC Reference (1000 W/m²)",
            value: 1000,
            options: { labelPos: 'left' }
        }
    ]
};

charts.areaChart = new frappe.Chart("#area-chart", {
    data: areaData,
    type: 'line',
    height: 300,
    colors: ['#f59e0b', '#06b6d4'],
    lineOptions: {
        regionFill: 1,
        dotSize: 3,
        hideLine: 0,
        hideDots: 0,
        heatline: 0,
        spline: 1
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' W/m²'
    },
    axisOptions: {
        xAxisMode: 'tick',
        xIsSeries: 1
    }
});

// ============================================================
// 3. PIE CHART - Energy Distribution
//    Features: pie type, aggregate chart
// ============================================================

const pieData = {
    labels: ["Self-Consumption", "Grid Export", "Battery Storage", "Losses"],
    datasets: [
        {
            values: [42, 31, 18, 9]
        }
    ]
};

charts.pieChart = new frappe.Chart("#pie-chart", {
    data: pieData,
    type: 'pie',
    height: 300,
    colors: ['#f59e0b', '#10b981', '#3b82f6', '#6b7185'],
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + '%'
    }
});

// ============================================================
// 4. BAR CHART WITH ANNOTATIONS - Monthly Energy Yield
//    Features: bar type, yMarkers, yRegions, annotations
// ============================================================

const barAnnotationData = {
    labels: generateMonthLabels(),
    datasets: [
        {
            name: "Energy Yield (MWh)",
            type: "bar",
            values: [8.2, 10.5, 15.3, 22.1, 28.6, 32.4, 34.1, 31.8, 25.6, 18.2, 11.4, 7.8]
        }
    ],
    yMarkers: [
        {
            label: "Target (25 MWh)",
            value: 25,
            options: { labelPos: 'left' }
        },
        {
            label: "Break-even",
            value: 15,
            options: { labelPos: 'right' }
        }
    ],
    yRegions: [
        {
            label: "Peak Season",
            start: 28,
            end: 35,
            options: { labelPos: 'right' }
        }
    ]
};

charts.barAnnotationChart = new frappe.Chart("#bar-annotation-chart", {
    data: barAnnotationData,
    type: 'bar',
    height: 320,
    colors: ['#f59e0b'],
    barOptions: {
        spaceRatio: 0.35
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' MWh'
    },
    axisOptions: {
        xAxisMode: 'tick'
    }
});

// ============================================================
// 5. PERCENTAGE CHART - Panel Zone Performance
//    Features: percentage type, aggregate chart
// ============================================================

const percentageData = {
    labels: ["Zone A (Rooftop)", "Zone B (Ground)", "Zone C (Carport)", "Zone D (Facade)"],
    datasets: [
        {
            values: [38, 28, 22, 12]
        }
    ]
};

charts.percentageChart = new frappe.Chart("#percentage-chart", {
    data: percentageData,
    type: 'percentage',
    height: 320,
    colors: ['#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
    barOptions: {
        height: 20,
        depth: 5
    }
});

// ============================================================
// 6. SCATTER CHART - Temperature vs Efficiency
//    Features: scatter type, dotSize configuration
// ============================================================

// Generate scatter data: as temperature increases, efficiency decreases
const tempValues = [];
const effValues = [];
for (let i = 0; i < 20; i++) {
    tempValues.push(randomInRange(15, 55));
}
tempValues.sort((a, b) => a - b);
tempValues.forEach(t => {
    // Efficiency decreases ~0.4% per degree C above 25
    const baseEff = 21.5;
    const tempCoeff = -0.4;
    const eff = baseEff + tempCoeff * (t - 25) + randomInRange(-0.8, 0.8);
    effValues.push(Math.round(eff * 10) / 10);
});

const scatterLabels = tempValues.map(t => t + '°C');

const scatterData = {
    labels: scatterLabels,
    datasets: [
        {
            name: "Panel Efficiency (%)",
            type: "scatter",
            values: effValues
        }
    ],
    yMarkers: [
        {
            label: "Rated Efficiency (21.5%)",
            value: 21.5,
            options: { labelPos: 'left' }
        }
    ]
};

charts.scatterChart = new frappe.Chart("#scatter-chart", {
    data: scatterData,
    type: 'scatter',
    height: 300,
    colors: ['#ef4444'],
    tooltipOptions: {
        formatTooltipX: d => 'Temp: ' + d,
        formatTooltipY: d => d + '%'
    },
    axisOptions: {
        xAxisMode: 'tick'
    }
});

// ============================================================
// 7. MULTI-LINE CHART - Voltage & Current Monitoring
//    Features: line type, multiple datasets, spline
// ============================================================

const lineData = {
    labels: generateHourLabels(),
    datasets: [
        {
            name: "String Voltage (V)",
            values: [280, 310, 350, 380, 395, 405, 410, 408, 400, 385, 360, 330, 300, 285, 270]
        },
        {
            name: "String Current (A x10)",
            values: [5, 15, 35, 65, 88, 105, 115, 110, 98, 80, 58, 35, 18, 8, 2]
        },
        {
            name: "Power Output (W/10)",
            values: [14, 47, 123, 247, 348, 425, 472, 449, 392, 308, 209, 116, 54, 23, 5]
        }
    ]
};

charts.lineChart = new frappe.Chart("#line-chart", {
    data: lineData,
    type: 'line',
    height: 300,
    colors: ['#f97316', '#06b6d4', '#a855f7'],
    lineOptions: {
        regionFill: 0,
        dotSize: 3,
        hideLine: 0,
        hideDots: 0,
        heatline: 1,
        spline: 1
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d.toFixed(1)
    },
    axisOptions: {
        xAxisMode: 'tick',
        xIsSeries: 1
    }
});

// ============================================================
// 8. HEATMAP - Annual Performance
//    Features: heatmap type, discreteDomains, countLabel,
//    color configuration
// ============================================================

const heatmapData = generateHeatmapData();

charts.heatmapChart = new frappe.Chart("#heatmap-chart", {
    data: {
        dataPoints: heatmapData,
        start: new Date(new Date().getFullYear() - 1, new Date().getMonth(), new Date().getDate()),
        end: new Date()
    },
    type: 'heatmap',
    height: 180,
    discreteDomains: 1,
    countLabel: 'kWh Output',
    colors: ['#fef3c7', '#fcd34d', '#f59e0b', '#d97706', '#92400e']
});

// ============================================================
// 9. NAVIGATION CHART - Historical Energy Production
//    Features: isNavigable, data-select event
// ============================================================

// Generate 30 days of historical data
const navLabels = [];
const navProduction = [];
const navConsumption = [];
const today = new Date();
for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    navLabels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    // Simulate with some weather variation
    const weather = Math.random();
    const prod = weather > 0.3 ? randomInRange(25, 45) : randomInRange(8, 20);
    navProduction.push(prod);
    navConsumption.push(randomInRange(15, 28));
}

const navData = {
    labels: navLabels,
    datasets: [
        {
            name: "Daily Production (kWh)",
            type: "bar",
            values: navProduction
        },
        {
            name: "Daily Consumption (kWh)",
            type: "line",
            values: navConsumption
        }
    ]
};

charts.navigationChart = new frappe.Chart("#navigation-chart", {
    data: navData,
    type: 'axis-mixed',
    height: 300,
    colors: ['#f59e0b', '#ef4444'],
    isNavigable: 1,
    barOptions: {
        spaceRatio: 0.3
    },
    lineOptions: {
        dotSize: 4,
        regionFill: 0
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' kWh'
    },
    valuesOverPoints: 0
});

// Listen for navigation data-select event
charts.navigationChart.parent.addEventListener('data-select', (e) => {
    const { index, values, label } = e;
    if (label) {
        console.log('Selected:', label, 'Values:', values);
    }
});

// ============================================================
// 10. DONUT CHART - Inverter Status
//     Features: donut type (pie with maxSlices config feel)
// ============================================================

const donutData = {
    labels: ["Optimal", "Degraded", "Warning", "Offline"],
    datasets: [
        {
            values: [38, 7, 3, 2]
        }
    ]
};

charts.donutChart = new frappe.Chart("#donut-chart", {
    data: donutData,
    type: 'donut',
    height: 300,
    colors: ['#10b981', '#f59e0b', '#f97316', '#ef4444'],
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' inverters'
    }
});

// ============================================================
// 11. STACKED BAR CHART - Weekly Power by Array
//     Features: bar type with stacked option
// ============================================================

const stackedData = {
    labels: generateWeekLabels(),
    datasets: [
        {
            name: "Array A",
            values: [120, 135, 128, 142, 138, 95, 88]
        },
        {
            name: "Array B",
            values: [95, 102, 98, 110, 105, 78, 72]
        },
        {
            name: "Array C",
            values: [68, 75, 70, 82, 78, 55, 50]
        }
    ]
};

charts.stackedBarChart = new frappe.Chart("#stacked-bar-chart", {
    data: stackedData,
    type: 'bar',
    height: 300,
    colors: ['#f59e0b', '#3b82f6', '#10b981'],
    barOptions: {
        spaceRatio: 0.3,
        stacked: 1
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' kWh'
    },
    axisOptions: {
        xAxisMode: 'tick'
    }
});

// ============================================================
// 12. REAL-TIME CHART - Data Modification Demo
//     Features: addDataPoint(), removeDataPoint(), update() API
// ============================================================

let realtimeCounter = 0;
const realtimeLabels = ['T-7', 'T-6', 'T-5', 'T-4', 'T-3', 'T-2', 'T-1', 'Now'];
const realtimeValues = [32.4, 34.1, 33.8, 35.2, 36.1, 34.8, 35.5, 36.8];

const realtimeData = {
    labels: [...realtimeLabels],
    datasets: [
        {
            name: "Panel Output (kW)",
            type: "bar",
            values: [...realtimeValues]
        },
        {
            name: "Trend",
            type: "line",
            values: [...realtimeValues]
        }
    ]
};

charts.realtimeChart = new frappe.Chart("#realtime-chart", {
    data: realtimeData,
    type: 'axis-mixed',
    height: 280,
    colors: ['#f59e0b', '#10b981'],
    barOptions: {
        spaceRatio: 0.35
    },
    lineOptions: {
        dotSize: 5,
        regionFill: 0,
        spline: 1
    },
    tooltipOptions: {
        formatTooltipX: d => d,
        formatTooltipY: d => d + ' kW'
    },
    axisOptions: {
        xAxisMode: 'tick',
        xIsSeries: 1
    }
});

// ============================================================
// API Functions - Data Modification
// ============================================================

// Add a new data point to the real-time chart
function addRealtimeData() {
    realtimeCounter++;
    const newValue = randomInRange(30, 40);
    const label = 'T+' + realtimeCounter;
    charts.realtimeChart.addDataPoint(label, [newValue, newValue]);
}

// Remove the oldest data point
function removeRealtimeData() {
    charts.realtimeChart.removeDataPoint(0);
}

// Update all data with new random values
function updateRealtimeData() {
    const newValues1 = realtimeLabels.map(() => randomInRange(28, 42));
    const newValues2 = [...newValues1];
    charts.realtimeChart.update({
        labels: [...realtimeLabels],
        datasets: [
            { name: "Panel Output (kW)", type: "bar", values: newValues1 },
            { name: "Trend", type: "line", values: newValues2 }
        ]
    });
}

// Add data point to mixed chart
function addDataPoint() {
    const hour = charts.mixedChart.data ? '9PM' : '9PM';
    const prod = randomInRange(0, 5);
    const cons = randomInRange(10, 18);
    const exp = 0;
    charts.mixedChart.addDataPoint(hour, [prod, cons, exp]);
}

// Remove data point from mixed chart
function removeDataPoint() {
    charts.mixedChart.removeDataPoint(0);
}

// Update line chart data
function updateLineData() {
    const newVoltage = generateHourLabels().map(() => randomInRange(260, 420));
    const newCurrent = generateHourLabels().map(() => randomInRange(2, 120));
    const newPower = newVoltage.map((v, i) => Math.round(v * newCurrent[i] / 100));
    
    charts.lineChart.update({
        labels: generateHourLabels(),
        datasets: [
            { name: "String Voltage (V)", values: newVoltage },
            { name: "String Current (A x10)", values: newCurrent },
            { name: "Power Output (W/10)", values: newPower }
        ]
    });
}

// ============================================================
// EXPORT FUNCTION - .toSVG() API
// ============================================================

function exportChart(chartName) {
    const chart = charts[chartName];
    if (chart && chart.export) {
        chart.export();
    } else if (chart) {
        // Fallback: try to get SVG content
        try {
            const svgContent = chart.parent.querySelector('svg');
            if (svgContent) {
                const svgData = new XMLSerializer().serializeToString(svgContent);
                const blob = new Blob([svgData], { type: 'image/svg+xml' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = chartName + '-export.svg';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }
        } catch (e) {
            console.warn('Export not available for this chart type');
        }
    }
}

// ============================================================
// HEATMAP COLOR UPDATE - Configuration API
// ============================================================

function updateHeatmapColor() {
    const select = document.getElementById('heatmapColorSelect');
    const colorSchemes = {
        'default': ['#fef3c7', '#fcd34d', '#f59e0b', '#d97706', '#92400e'],
        'green':   ['#d1fae5', '#6ee7b7', '#10b981', '#059669', '#064e3b'],
        'blue':    ['#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8', '#1e3a5f'],
        'orange':  ['#ffedd5', '#fdba74', '#f97316', '#c2410c', '#7c2d12']
    };
    
    const colors = colorSchemes[select.value] || colorSchemes['default'];
    
    // Recreate heatmap with new colors
    document.getElementById('heatmap-chart').innerHTML = '';
    charts.heatmapChart = new frappe.Chart("#heatmap-chart", {
        data: {
            dataPoints: generateHeatmapData(),
            start: new Date(new Date().getFullYear() - 1, new Date().getMonth(), new Date().getDate()),
            end: new Date()
        },
        type: 'heatmap',
        height: 180,
        discreteDomains: 1,
        countLabel: 'kWh Output',
        colors: colors
    });
}

// ============================================================
// Auto-refresh simulation
// ============================================================

// Simulate KPI updates every 30 seconds
setInterval(() => {
    document.getElementById('lastUpdated').textContent = 
        'Last updated: ' + new Date().toLocaleString();
}, 30000);

console.log('SolarVista Dashboard initialized with', Object.keys(charts).length, 'charts');
console.log('Features demonstrated: Axis Charts, Area & Trends, Annotations, Mixed Charts, Aggregate Charts, Data Modification, Navigation, Heatmap, Exporting, Configuration');
