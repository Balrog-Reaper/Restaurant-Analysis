// ==============================
//  RAW DATASET
// ==============================
const RAW_DATA = [
    { id: "RES-001", date: "2026-12-04", day: "週五", segment: "紀念日", guests: 2, weather: "晴天", wagyuRate: 0.80, truffleRate: 0.50 },
    { id: "RES-002", date: "2026-12-04", day: "週五", segment: "商務宴請", guests: 4, weather: "晴天", wagyuRate: 0.20, truffleRate: 0.10 },
    { id: "RES-003", date: "2026-12-04", day: "週五", segment: "一般聚餐", guests: 4, weather: "晴天", wagyuRate: 0.15, truffleRate: 0.05 },
    { id: "RES-004", date: "2026-12-04", day: "週五", segment: "慶生", guests: 6, weather: "晴天", wagyuRate: 0.60, truffleRate: 0.70 },
    { id: "RES-005", date: "2026-12-05", day: "週六", segment: "一般聚餐", guests: 4, weather: "大雨", wagyuRate: 0.15, truffleRate: 0.05 },
    { id: "RES-006", date: "2026-12-05", day: "週六", segment: "慶生", guests: 6, weather: "大雨", wagyuRate: 0.60, truffleRate: 0.70 },
    { id: "RES-007", date: "2026-12-05", day: "週六", segment: "紀念日", guests: 2, weather: "大雨", wagyuRate: 0.85, truffleRate: 0.60 },
    { id: "RES-008", date: "2026-12-05", day: "週六", segment: "商務宴請", guests: 8, weather: "大雨", wagyuRate: 0.25, truffleRate: 0.15 },
    { id: "RES-009", date: "2026-12-06", day: "週日", segment: "紀念日", guests: 2, weather: "陰天", wagyuRate: 0.85, truffleRate: 0.60 },
    { id: "RES-010", date: "2026-12-06", day: "週日", segment: "一般聚餐", guests: 4, weather: "陰天", wagyuRate: 0.10, truffleRate: 0.05 },
    { id: "RES-011", date: "2026-12-06", day: "週日", segment: "慶生", guests: 4, weather: "陰天", wagyuRate: 0.65, truffleRate: 0.75 },
    { id: "RES-012", date: "2026-12-06", day: "週日", segment: "一般聚餐", guests: 2, weather: "陰天", wagyuRate: 0.12, truffleRate: 0.08 },
    { id: "RES-013", date: "2026-12-07", day: "週一", segment: "商務宴請", guests: 4, weather: "晴天", wagyuRate: 0.22, truffleRate: 0.12 },
    { id: "RES-014", date: "2026-12-07", day: "週一", segment: "商務宴請", guests: 6, weather: "晴天", wagyuRate: 0.18, truffleRate: 0.15 },
    { id: "RES-015", date: "2026-12-07", day: "週一", segment: "一般聚餐", guests: 2, weather: "晴天", wagyuRate: 0.10, truffleRate: 0.05 },
    { id: "RES-016", date: "2026-12-08", day: "週二", segment: "商務宴請", guests: 4, weather: "陰天", wagyuRate: 0.25, truffleRate: 0.10 },
    { id: "RES-017", date: "2026-12-08", day: "週二", segment: "紀念日", guests: 2, weather: "陰天", wagyuRate: 0.82, truffleRate: 0.55 },
    { id: "RES-018", date: "2026-12-09", day: "週三", segment: "一般聚餐", guests: 4, weather: "晴天", wagyuRate: 0.15, truffleRate: 0.05 },
    { id: "RES-019", date: "2026-12-09", day: "週三", segment: "慶生", guests: 6, weather: "晴天", wagyuRate: 0.58, truffleRate: 0.65 },
    { id: "RES-020", date: "2026-12-10", day: "週四", segment: "商務宴請", guests: 8, weather: "大雨", wagyuRate: 0.20, truffleRate: 0.10 },
    { id: "RES-021", date: "2026-12-10", day: "週四", segment: "商務宴請", guests: 4, weather: "大雨", wagyuRate: 0.24, truffleRate: 0.12 },
    { id: "RES-022", date: "2026-12-10", day: "週四", segment: "紀念日", guests: 2, weather: "大雨", wagyuRate: 0.88, truffleRate: 0.50 },
    { id: "RES-023", date: "2026-12-11", day: "週五", segment: "一般聚餐", guests: 6, weather: "陰天", wagyuRate: 0.14, truffleRate: 0.06 },
    { id: "RES-024", date: "2026-12-11", day: "週五", segment: "慶生", guests: 4, weather: "陰天", wagyuRate: 0.62, truffleRate: 0.72 },
    { id: "RES-025", date: "2026-12-11", day: "週五", segment: "紀念日", guests: 2, weather: "陰天", wagyuRate: 0.78, truffleRate: 0.60 },
    { id: "RES-026", date: "2026-12-11", day: "週五", segment: "商務宴請", guests: 4, weather: "陰天", wagyuRate: 0.26, truffleRate: 0.15 },
    { id: "RES-027", date: "2026-12-12", day: "週六", segment: "慶生", guests: 8, weather: "晴天", wagyuRate: 0.65, truffleRate: 0.70 },
    { id: "RES-028", date: "2026-12-12", day: "週六", segment: "紀念日", guests: 2, weather: "晴天", wagyuRate: 0.85, truffleRate: 0.55 },
    { id: "RES-029", date: "2026-12-12", day: "週六", segment: "一般聚餐", guests: 4, weather: "晴天", wagyuRate: 0.15, truffleRate: 0.08 },
    { id: "RES-030", date: "2026-12-12", day: "週六", segment: "紀念日", guests: 2, weather: "晴天", wagyuRate: 0.80, truffleRate: 0.65 },
    { id: "RES-031", date: "2026-12-12", day: "週六", segment: "商務宴請", guests: 6, weather: "晴天", wagyuRate: 0.22, truffleRate: 0.10 },
    { id: "RES-032", date: "2026-12-13", day: "週日", segment: "一般聚餐", guests: 4, weather: "晴天", wagyuRate: 0.12, truffleRate: 0.05 },
    { id: "RES-033", date: "2026-12-13", day: "週日", segment: "慶生", guests: 4, weather: "晴天", wagyuRate: 0.60, truffleRate: 0.68 },
    { id: "RES-034", date: "2026-12-13", day: "週日", segment: "紀念日", guests: 2, weather: "晴天", wagyuRate: 0.90, truffleRate: 0.60 },
    { id: "RES-035", date: "2026-12-14", day: "週一", segment: "商務宴請", guests: 6, weather: "陰天", wagyuRate: 0.20, truffleRate: 0.15 },
    { id: "RES-036", date: "2026-12-14", day: "週一", segment: "一般聚餐", guests: 2, weather: "陰天", wagyuRate: 0.10, truffleRate: 0.05 },
    { id: "RES-037", date: "2026-12-15", day: "週二", segment: "商務宴請", guests: 4, weather: "大雨", wagyuRate: 0.25, truffleRate: 0.10 },
    { id: "RES-038", date: "2026-12-15", day: "週二", segment: "商務宴請", guests: 8, weather: "大雨", wagyuRate: 0.18, truffleRate: 0.12 },
    { id: "RES-039", date: "2026-12-16", day: "週三", segment: "慶生", guests: 4, weather: "陰天", wagyuRate: 0.55, truffleRate: 0.65 },
    { id: "RES-040", date: "2026-12-16", day: "週三", segment: "紀念日", guests: 2, weather: "陰天", wagyuRate: 0.85, truffleRate: 0.50 },
    { id: "RES-041", date: "2026-12-17", day: "週四", segment: "一般聚餐", guests: 6, weather: "晴天", wagyuRate: 0.15, truffleRate: 0.08 },
    { id: "RES-042", date: "2026-12-17", day: "週四", segment: "商務宴請", guests: 4, weather: "晴天", wagyuRate: 0.20, truffleRate: 0.15 },
    { id: "RES-043", date: "2026-12-18", day: "週五", segment: "紀念日", guests: 2, weather: "晴天", wagyuRate: 0.88, truffleRate: 0.65 },
    { id: "RES-044", date: "2026-12-18", day: "週五", segment: "慶生", guests: 8, weather: "晴天", wagyuRate: 0.62, truffleRate: 0.75 },
    { id: "RES-045", date: "2026-12-18", day: "週五", segment: "一般聚餐", guests: 4, weather: "晴天", wagyuRate: 0.12, truffleRate: 0.05 },
    { id: "RES-046", date: "2026-12-18", day: "週五", segment: "商務宴請", guests: 6, weather: "晴天", wagyuRate: 0.28, truffleRate: 0.18 },
    { id: "RES-047", date: "2026-12-19", day: "週六", segment: "紀念日", guests: 2, weather: "大雨", wagyuRate: 0.82, truffleRate: 0.55 },
    { id: "RES-048", date: "2026-12-19", day: "週六", segment: "紀念日", guests: 2, weather: "大雨", wagyuRate: 0.80, truffleRate: 0.60 },
    { id: "RES-049", date: "2026-12-19", day: "週六", segment: "慶生", guests: 6, weather: "大雨", wagyuRate: 0.65, truffleRate: 0.80 },
    { id: "RES-050", date: "2026-12-19", day: "週六", segment: "一般聚餐", guests: 4, weather: "大雨", wagyuRate: 0.15, truffleRate: 0.05 },
];

// ==============================
//  FILTER STATE
// ==============================
let filterState = {
    segments: new Set(["紀念日", "商務宴請", "一般聚餐", "慶生"]),
    weathers: new Set(["晴天", "陰天", "大雨"]),
    days: new Set(["週一", "週二", "週三", "週四", "週五", "週六", "週日"]),
    guestMin: 2,
    guestMax: 8,
};

function getFilteredData() {
    return RAW_DATA.filter(r =>
        filterState.segments.has(r.segment) &&
        filterState.weathers.has(r.weather) &&
        filterState.days.has(r.day) &&
        r.guests >= filterState.guestMin &&
        r.guests <= filterState.guestMax
    );
}

// ==============================
//  UTILITIES
// ==============================
const avg = arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;
const sum = arr => arr.reduce((a, b) => a + b, 0);
const groupBy = (arr, key) => arr.reduce((acc, r) => { (acc[r[key]] = acc[r[key]] || []).push(r); return acc; }, {});

const WEATHER_NSHOW = { "晴天": 1.0, "陰天": 0.85, "大雨": 0.70 };

// ==============================
//  PLOTLY SHARED LAYOUT CONFIG
// ==============================
const PLOTLY_LAYOUT_BASE = {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: "'Noto Sans TC','Inter',sans-serif", color: '#9aadce', size: 12 },
    xaxis: { gridcolor: 'rgba(99,120,200,0.12)', zerolinecolor: 'rgba(99,120,200,0.2)', tickfont: { color: '#9aadce' } },
    yaxis: { gridcolor: 'rgba(99,120,200,0.12)', zerolinecolor: 'rgba(99,120,200,0.2)', tickfont: { color: '#9aadce' } },
    legend: { font: { color: '#c0ceea' }, bgcolor: 'rgba(26,33,64,0.8)', bordercolor: 'rgba(99,120,200,0.3)', borderwidth: 1 },
    hoverlabel: { bgcolor: '#1a2140', bordercolor: '#4f8ef7', font: { color: '#e8eaf6', family: "'Noto Sans TC','Inter',sans-serif" } },
    margin: { l: 52, r: 20, t: 28, b: 50 },
    autosize: true,
    transition: { duration: 500, easing: 'cubic-in-out' },
};
const PLOTLY_CONFIG = {
    responsive: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['lasso2d', 'select2d', 'toImage'],
    toImageButtonOptions: { format: 'png', filename: 'SmartDine_chart', height: 600, width: 1000, scale: 2 },
    locale: 'zh-TW',
};

const SEG_COLORS = {
    "紀念日": { line: '#fb923c', fill: 'rgba(251,146,60,0.6)' },
    "商務宴請": { line: '#4f8ef7', fill: 'rgba(79,142,247,0.6)' },
    "一般聚餐": { line: '#4ade80', fill: 'rgba(74,222,128,0.6)' },
    "慶生": { line: '#9b72f7', fill: 'rgba(155,114,247,0.6)' },
};

// ==============================
//  CHART 1-A: Line Chart (Daily Trend)
// ==============================
function renderChart1Line(data) {
    const byDate = groupBy(data, 'date');
    const dates = Object.keys(byDate).sort();
    const labels = dates.map(d => d.slice(5));

    const booked = dates.map(d => sum(byDate[d].map(r => r.guests)));
    const noshow = dates.map(d => {
        const wMap = groupBy(byDate[d], 'weather');
        return Object.entries(wMap).reduce((ns, [w, rows]) => ns + sum(rows.map(r => r.guests)) * (1 - WEATHER_NSHOW[w]), 0);
    });
    const actual = booked.map((b, i) => Math.round(b - noshow[i]));

    // Build custom hover texts
    const hoverBooked = booked.map((b, i) =>
        `<b>📅 ${dates[i]}</b><br>預約人數：${b} 人<br>預估 No-show：${Math.round(noshow[i])} 人`);
    const hoverActual = actual.map((a, i) =>
        `<b>📅 ${dates[i]}</b><br>預估實際到店：${a} 人`);

    const traces = [
        {
            type: 'scatter', mode: 'lines+markers',
            name: '預約人數', x: labels, y: booked,
            text: hoverBooked, hovertemplate: '%{text}<extra></extra>',
            line: { color: '#4f8ef7', width: 2.5, shape: 'spline' },
            marker: { color: '#4f8ef7', size: 7, line: { color: '#fff', width: 1.5 } },
            fill: 'tozeroy', fillcolor: 'rgba(79,142,247,0.08)',
        },
        {
            type: 'scatter', mode: 'lines+markers',
            name: '預估實際到店', x: labels, y: actual,
            text: hoverActual, hovertemplate: '%{text}<extra></extra>',
            line: { color: '#4ade80', width: 2.5, shape: 'spline', dash: 'dot' },
            marker: { color: '#4ade80', size: 7, line: { color: '#fff', width: 1.5 } },
            fill: 'tozeroy', fillcolor: 'rgba(74,222,128,0.07)',
        },
    ];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        xaxis: { ...PLOTLY_LAYOUT_BASE.xaxis, type: 'category', tickangle: -35 },
        yaxis: { ...PLOTLY_LAYOUT_BASE.yaxis, title: { text: '人數 (人)', font: { color: '#7a8db5' } } },
        hovermode: 'x unified',
    };

    Plotly.react('chart1Line', traces, layout, PLOTLY_CONFIG);
}

// ==============================
//  CHART 1-B: Waterfall
// ==============================
function renderChart1Waterfall(data) {
    const totalBooked = sum(data.map(r => r.guests));
    if (totalBooked === 0) { Plotly.purge('chart1Waterfall'); return; }

    const byWeather = groupBy(data, 'weather');
    const sunnyNs = Math.round(sum((byWeather['晴天'] || []).map(r => r.guests)) * (1 - WEATHER_NSHOW['晴天']));
    const cloudyNs = Math.round(sum((byWeather['陰天'] || []).map(r => r.guests)) * (1 - WEATHER_NSHOW['陰天']));
    const rainyNs = Math.round(sum((byWeather['大雨'] || []).map(r => r.guests)) * (1 - WEATHER_NSHOW['大雨']));
    const actualTotal = totalBooked - sunnyNs - cloudyNs - rainyNs;

    // Keep only non-zero no-show items to avoid empty bars
    const labels = ['總預約人數'];
    const yVals = [totalBooked];
    const measures = ['absolute'];

    if (sunnyNs > 0) { labels.push('☀️ 晴天 No-show'); yVals.push(-sunnyNs); measures.push('relative'); }
    if (cloudyNs > 0) { labels.push('⛅ 陰天 No-show'); yVals.push(-cloudyNs); measures.push('relative'); }
    if (rainyNs > 0) { labels.push('🌧️ 大雨 No-show'); yVals.push(-rainyNs); measures.push('relative'); }
    labels.push('✅ 預估到店'); yVals.push(actualTotal); measures.push('total');

    const traces = [{
        type: 'waterfall',
        orientation: 'v',
        x: labels,
        y: yVals,
        measure: measures,
        text: yVals.map(v => (v > 0 ? '+' : '') + v + ' 人'),
        textposition: 'outside',
        textfont: { color: '#e8eaf6', size: 11 },
        connector: { line: { color: 'rgba(99,120,200,0.35)', width: 1.5 } },
        decreasing: { marker: { color: '#f77070', line: { color: '#f77070', width: 1 } } },
        increasing: { marker: { color: '#4f8ef7', line: { color: '#4f8ef7', width: 1 } } },
        totals: { marker: { color: '#4ade80', line: { color: '#4ade80', width: 1 } } },
        hovertemplate: '<b>%{x}</b><br>%{y} 人<extra></extra>',
    }];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        xaxis: { ...PLOTLY_LAYOUT_BASE.xaxis, type: 'category' },
        yaxis: { ...PLOTLY_LAYOUT_BASE.yaxis, title: { text: '人數 (人)', font: { color: '#7a8db5' } }, rangemode: 'tozero' },
        showlegend: false,
        margin: { l: 52, r: 20, t: 40, b: 80 },
    };
    Plotly.react('chart1Waterfall', traces, layout, PLOTLY_CONFIG);
}

// ==============================
//  CHART 2-A: Grouped Bar
// ==============================
function renderChart2Grouped(data) {
    const segs = ["紀念日", "商務宴請", "一般聚餐", "慶生"];
    const getAvg = (s, key) => {
        const rows = data.filter(r => r.segment === s);
        return rows.length ? +(avg(rows.map(r => r[key])) * 100).toFixed(1) : 0;
    };
    const wagyuAvgs = segs.map(s => getAvg(s, 'wagyuRate'));
    const truffleAvgs = segs.map(s => getAvg(s, 'truffleRate'));

    const barColors = ['#fb923c', '#4f8ef7', '#4ade80', '#9b72f7'];
    const fillColors = barColors.map(c => c + 'aa');

    const traces = [
        {
            type: 'bar', name: '🥩 和牛加點率',
            x: segs, y: wagyuAvgs,
            marker: { color: fillColors, line: { color: barColors, width: 2 } },
            text: wagyuAvgs.map(v => v + '%'), textposition: 'outside',
            textfont: { color: '#e8eaf6', size: 11 },
            hovertemplate: '<b>%{x}</b><br>🥩 和牛加點率：%{y}%<extra></extra>',
        },
        {
            type: 'bar', name: '🍄 松露加點率',
            x: segs, y: truffleAvgs,
            marker: {
                color: barColors.map(c => c + '44'), line: { color: barColors, width: 2 },
                pattern: { shape: '/', size: 6, fgcolor: barColors }
            },
            text: truffleAvgs.map(v => v + '%'), textposition: 'outside',
            textfont: { color: '#9aadce', size: 11 },
            hovertemplate: '<b>%{x}</b><br>🍄 松露加點率：%{y}%<extra></extra>',
        },
    ];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        barmode: 'group',
        xaxis: { ...PLOTLY_LAYOUT_BASE.xaxis, type: 'category' },
        yaxis: { ...PLOTLY_LAYOUT_BASE.yaxis, title: { text: '加點率 (%)', font: { color: '#7a8db5' } }, range: [0, 115], ticksuffix: '%' },
        bargap: 0.3, bargroupgap: 0.08,
    };
    Plotly.react('chart2Grouped', traces, layout, PLOTLY_CONFIG);
}

// ==============================
//  CHART 2-B: Donut
// ==============================
function renderChart2Donut(data) {
    const segs = ["紀念日", "商務宴請", "一般聚餐", "慶生"];
    const counts = segs.map(s => data.filter(r => r.segment === s).length);
    const colors = ['#fb923c', '#4f8ef7', '#4ade80', '#9b72f7'];

    const traces = [{
        type: 'pie',
        hole: 0.58,
        labels: segs, values: counts,
        marker: { colors, line: { color: 'rgba(26,33,64,0.9)', width: 3 } },
        textinfo: 'label+percent',
        textfont: { color: '#e8eaf6', size: 12 },
        hovertemplate: '<b>%{label}</b><br>訂位：%{value} 筆<br>佔比：%{percent}<extra></extra>',
        pull: [0.04, 0.04, 0.04, 0.04],
        rotation: 30,
    }];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        showlegend: true,
        legend: { ...PLOTLY_LAYOUT_BASE.legend, orientation: 'v', x: 1.05, y: 0.5 },
        margin: { l: 10, r: 100, t: 20, b: 20 },
        annotations: [{
            text: '客群<br>組成',
            x: 0.5, y: 0.5, xref: 'paper', yref: 'paper',
            showarrow: false,
            font: { color: '#9aadce', size: 14, family: "'Noto Sans TC',sans-serif" },
        }],
    };

    Plotly.react('chart2Donut', traces, layout, PLOTLY_CONFIG);
}

// ==============================
//  CHART 3: Bullet (Grouped Bar simulation)
// ==============================
function renderChart3Bullet(data) {
    const wagyuStock = parseFloat(document.getElementById('wagyu-stock').value) || 20;
    const truffleStock = parseFloat(document.getElementById('truffle-stock').value) || 10;
    const weatherRate = parseFloat(document.getElementById('weather-rate').value) || 0.70;
    const buffer = parseFloat(document.getElementById('safety-buffer').value) / 100 || 0.15;

    let wagyuDemand = 0, truffleDemand = 0;
    ["紀念日", "商務宴請", "一般聚餐", "慶生"].forEach(s => {
        const rows = data.filter(r => r.segment === s);
        const totalGuests = sum(rows.map(r => r.guests)) * weatherRate;
        wagyuDemand += totalGuests * avg(rows.map(r => r.wagyuRate)) / 4;
        truffleDemand += totalGuests * avg(rows.map(r => r.truffleRate)) / 4;
    });
    wagyuDemand = Math.ceil(wagyuDemand);
    truffleDemand = Math.ceil(truffleDemand);
    const wagyuBuffer = Math.ceil(wagyuDemand * (1 + buffer));
    const truffleBuffer = Math.ceil(truffleDemand * (1 + buffer));

    const foods = ['🥩 A5 和牛', '🍄 黑松露'];
    const stocks = [wagyuStock, truffleStock];
    const demands = [wagyuDemand, truffleDemand];
    const buffers = [wagyuBuffer, truffleBuffer];

    const stockColor = stocks.map((s, i) => s < demands[i] ? '#f77070' : s < buffers[i] ? '#f7b84e' : '#4ade80');

    const traces = [
        {
            // Background range: 0 → buffer (grey)
            type: 'bar', name: '安全緩衝需求', x: buffers, y: foods,
            orientation: 'h',
            marker: { color: 'rgba(99,120,200,0.12)', line: { color: 'rgba(99,120,200,0.3)', width: 1 } },
            hovertemplate: '<b>%{y}</b><br>含緩衝：%{x} 份<extra></extra>',
        },
        {
            // Demand bar
            type: 'bar', name: '預估需求量', x: demands, y: foods,
            orientation: 'h',
            marker: { color: ['rgba(79,142,247,0.55)', 'rgba(74,222,128,0.55)'], line: { color: ['#4f8ef7', '#4ade80'], width: 2 } },
            hovertemplate: '<b>%{y}</b><br>預估需求：%{x} 份<extra></extra>',
        },
        {
            // Stock marker (scatter)
            type: 'scatter', mode: 'markers', name: '現有庫存',
            x: stocks, y: foods,
            marker: { symbol: 'diamond', size: 18, color: stockColor, line: { color: '#fff', width: 2 } },
            hovertemplate: '<b>%{y}</b><br>現有庫存：%{x} 份<extra></extra>',
        },
    ];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        barmode: 'overlay',
        xaxis: { ...PLOTLY_LAYOUT_BASE.xaxis, title: { text: '份量 (份)', font: { color: '#7a8db5' } } },
        yaxis: { ...PLOTLY_LAYOUT_BASE.yaxis, automargin: true },
        margin: { l: 100, r: 30, t: 28, b: 50 },
        height: 220,
        shapes: [
            // Demand reference lines
            { type: 'line', x0: demands[0], x1: demands[0], y0: -0.5, y1: 0.5, line: { color: '#f7b84e', width: 2, dash: 'dot' } },
            { type: 'line', x0: demands[1], x1: demands[1], y0: 0.5, y1: 1.5, line: { color: '#f7b84e', width: 2, dash: 'dot' } },
            // Buffer reference lines
            { type: 'line', x0: buffers[0], x1: buffers[0], y0: -0.5, y1: 0.5, line: { color: '#f77070', width: 1.5, dash: 'dash' } },
            { type: 'line', x0: buffers[1], x1: buffers[1], y0: 0.5, y1: 1.5, line: { color: '#f77070', width: 1.5, dash: 'dash' } },
        ],
        annotations: [
            { x: demands[0], y: 0, xref: 'x', yref: 'y', text: `需求 ${demands[0]}份`, showarrow: false, font: { color: '#f7b84e', size: 10 }, yshift: 14 },
            { x: demands[1], y: 1, xref: 'x', yref: 'y', text: `需求 ${demands[1]}份`, showarrow: false, font: { color: '#f7b84e', size: 10 }, yshift: 14 },
            { x: buffers[0], y: 0, xref: 'x', yref: 'y', text: `緩衝 ${buffers[0]}份`, showarrow: false, font: { color: '#f77070', size: 10 }, yshift: -16 },
            { x: buffers[1], y: 1, xref: 'x', yref: 'y', text: `緩衝 ${buffers[1]}份`, showarrow: false, font: { color: '#f77070', size: 10 }, yshift: -16 },
        ],
    };

    Plotly.react('chart3Bullet', traces, layout, PLOTLY_CONFIG);
    renderProcurementResult(wagyuStock, truffleStock, wagyuDemand, truffleDemand, wagyuBuffer, truffleBuffer);
}

function renderProcurementResult(ws, ts, wd, td, wb, tb) {
    const el = document.getElementById('procurementResult');
    const items = [
        { label: '和牛現有庫存', value: ws, demand: wd, buffer: wb, isOrder: false },
        { label: '松露現有庫存', value: ts, demand: td, buffer: tb, isOrder: false },
        { label: '需採購和牛', value: Math.max(0, wb - ws), isOrder: true },
        { label: '需採購松露', value: Math.max(0, tb - ts), isOrder: true },
    ];
    el.innerHTML = items.map(it => {
        let cls = 'r-ok', status = '✅ 庫存充足';
        if (!it.isOrder) {
            if (it.value < it.demand) { cls = 'r-alert'; status = '🚨 庫存不足！'; }
            else if (it.value < it.buffer) { cls = 'r-warn'; status = '⚠️ 建議補貨'; }
        } else {
            if (it.value > 0) { cls = it.value > 5 ? 'r-alert' : 'r-warn'; status = `📦 需補 ${it.value} 份`; }
            else { status = '✅ 無需補貨'; }
        }
        return `<div class="result-item ${cls}">
      <div class="result-label">${it.label}</div>
      <div class="result-value">${it.value}</div>
      <div class="result-unit">份</div>
      <div class="result-status">${status}</div>
    </div>`;
    }).join('');
}

// ==============================
//  CHART 4: Heatmap
// ==============================
function renderChart4Heatmap(data) {
    const segs = ["紀念日", "慶生", "商務宴請", "一般聚餐"];
    const foods = ['🥩 和牛', '🍄 松露'];
    const foodKeys = ['wagyuRate', 'truffleRate'];

    const z = segs.map(s =>
        foodKeys.map(fk => {
            const rows = data.filter(r => r.segment === s);
            return rows.length ? +(avg(rows.map(r => r[fk])) * 100).toFixed(1) : 0;
        })
    );

    const customdata = segs.map((s, si) =>
        foods.map((f, fi) => `<b>${s}</b> × <b>${f}</b><br>推銷接受率：<b>${z[si][fi]}%</b>`)
    );

    const traces = [{
        type: 'heatmap',
        z, x: foods, y: segs,
        customdata,
        hovertemplate: '%{customdata}<extra></extra>',
        colorscale: [
            [0, 'rgba(30,40,72,0.9)'],
            [0.15, 'rgba(56,189,248,0.55)'],
            [0.4, 'rgba(74,222,128,0.7)'],
            [0.65, 'rgba(247,184,78,0.85)'],
            [1, 'rgba(251,100,60,1)'],
        ],
        showscale: true,
        zmin: 0, zmax: 100,
        colorbar: {
            title: { text: '接受率 %', side: 'right', font: { color: '#9aadce', size: 11 } },
            tickfont: { color: '#9aadce' },
            ticksuffix: '%',
            bgcolor: 'rgba(26,33,64,0)',
            bordercolor: 'rgba(99,120,200,0.3)',
            outlinecolor: 'rgba(99,120,200,0.3)',
            thickness: 14,
        },
        text: z.map(row => row.map(v => v + '%')),
        texttemplate: '<b>%{text}</b>',
        textfont: { color: 'white', size: 15 },
        xgap: 6, ygap: 6,
    }];

    const layout = {
        ...PLOTLY_LAYOUT_BASE,
        xaxis: { ...PLOTLY_LAYOUT_BASE.xaxis, type: 'category', side: 'bottom', tickfont: { color: '#b0c4de', size: 13 } },
        yaxis: { ...PLOTLY_LAYOUT_BASE.yaxis, type: 'category', tickfont: { color: '#b0c4de', size: 13 }, automargin: true },
        margin: { l: 100, r: 80, t: 28, b: 60 },
    };

    Plotly.react('chart4Heatmap', traces, layout, PLOTLY_CONFIG);
    renderUpsellGuide(data, segs);
}

function renderUpsellGuide(data, segs) {
    const foodDefs = [
        { label: '🥩 和牛', key: 'wagyuRate', color: '#fb923c' },
        { label: '🍄 松露', key: 'truffleRate', color: '#9b72f7' },
    ];
    const items = [];
    segs.forEach(s => foodDefs.forEach(f => {
        const rows = data.filter(r => r.segment === s);
        items.push({ seg: s, food: f.label, rate: rows.length ? avg(rows.map(r => r[f.key])) : 0, color: f.color });
    }));
    items.sort((a, b) => b.rate - a.rate);

    const el = document.getElementById('upsellGrid');
    el.innerHTML = items.map((item, idx) => {
        const badges = ['🥇 最優先', '🥈 優先', '🥉 次選'];
        const priority = idx < 3 ? badges[idx] : '';
        const tagBg = ['rgba(247,184,78,0.2)', 'rgba(154,173,206,0.15)', 'rgba(79,142,247,0.1)', ''];
        const tagColor = ['#f7b84e', '#9aadce', '#4f8ef7', ''];
        return `<div class="upsell-item">
      <div class="upsell-seg">${item.seg}</div>
      <div class="upsell-food">${item.food}</div>
      <div class="upsell-rate" style="color:${item.color}">${(item.rate * 100).toFixed(1)}%</div>
      <div class="upsell-bar-bg"><div class="upsell-bar" style="width:${(item.rate * 100).toFixed(1)}%;background:${item.color}"></div></div>
      ${priority ? `<span class="upsell-tag" style="background:${tagBg[idx]};color:${tagColor[idx]}">${priority}</span>` : ''}
    </div>`;
    }).join('');
}

// ==============================
//  KPI CARDS
// ==============================
function updateKPIs(data) {
    document.getElementById('kpiTotal').textContent = data.length;
    document.getElementById('kpiGuests').textContent = sum(data.map(r => r.guests));
    document.getElementById('kpiWagyu').textContent = (avg(data.map(r => r.wagyuRate)) * 100).toFixed(1) + '%';
    document.getElementById('kpiTruffle').textContent = (avg(data.map(r => r.truffleRate)) * 100).toFixed(1) + '%';
}

// ==============================
//  RENDER ALL
// ==============================
function renderAll() {
    const data = getFilteredData();
    updateKPIs(data);
    renderChart1Line(data);
    renderChart1Waterfall(data);
    renderChart2Grouped(data);
    renderChart2Donut(data);
    renderChart3Bullet(data);
    renderChart4Heatmap(data);
    document.getElementById('filteredCount').textContent = data.length;
    updateFilterBadge();
}

// ==============================
//  FILTER LOGIC
// ==============================
function readFilterPanel() {
    filterState.segments = new Set();
    document.querySelectorAll('#segmentFilter input:checked').forEach(inp => filterState.segments.add(inp.value));
    filterState.weathers = new Set();
    document.querySelectorAll('#weatherFilter input:checked').forEach(inp => filterState.weathers.add(inp.value));
    filterState.days = new Set();
    document.querySelectorAll('#dayFilter input:checked').forEach(inp => filterState.days.add(inp.value));
    filterState.guestMin = parseInt(document.getElementById('guestMin').value);
    filterState.guestMax = parseInt(document.getElementById('guestMax').value);
}

function resetFilter() {
    document.querySelectorAll('#segmentFilter input,#weatherFilter input,#dayFilter input').forEach(i => { i.checked = true; });
    document.getElementById('guestMin').value = 2;
    document.getElementById('guestMax').value = 8;
    document.getElementById('guestMinVal').textContent = 2;
    document.getElementById('guestMaxVal').textContent = 8;
    filterState = {
        segments: new Set(["紀念日", "商務宴請", "一般聚餐", "慶生"]),
        weathers: new Set(["晴天", "陰天", "大雨"]),
        days: new Set(["週一", "週二", "週三", "週四", "週五", "週六", "週日"]),
        guestMin: 2, guestMax: 8,
    };
    renderAll();
}

function updateFilterBadge() {
    const active =
        (4 - filterState.segments.size) +
        (3 - filterState.weathers.size) +
        (7 - filterState.days.size) +
        (filterState.guestMin > 2 ? 1 : 0) +
        (filterState.guestMax < 8 ? 1 : 0);
    const badge = document.getElementById('filterBadge');
    badge.textContent = active;
    badge.dataset.count = active;
}

// ==============================
//  UI: FILTER PANEL
// ==============================
function openFilterPanel() {
    document.getElementById('filterPanel').classList.add('open');
    document.getElementById('filterOverlay').classList.add('active');
}
function closeFilterPanel() {
    document.getElementById('filterPanel').classList.remove('open');
    document.getElementById('filterOverlay').classList.remove('active');
}

document.getElementById('filterToggleBtn').addEventListener('click', openFilterPanel);
document.getElementById('filterCloseBtn').addEventListener('click', closeFilterPanel);
document.getElementById('filterOverlay').addEventListener('click', closeFilterPanel);
document.getElementById('filterApply').addEventListener('click', () => { readFilterPanel(); renderAll(); closeFilterPanel(); });
document.getElementById('filterReset').addEventListener('click', resetFilter);

document.getElementById('guestMin').addEventListener('input', function () {
    document.getElementById('guestMinVal').textContent = this.value;
    if (+this.value > +document.getElementById('guestMax').value) {
        document.getElementById('guestMax').value = this.value;
        document.getElementById('guestMaxVal').textContent = this.value;
    }
});
document.getElementById('guestMax').addEventListener('input', function () {
    document.getElementById('guestMaxVal').textContent = this.value;
    if (+this.value < +document.getElementById('guestMin').value) {
        document.getElementById('guestMin').value = this.value;
        document.getElementById('guestMinVal').textContent = this.value;
    }
});

// ==============================
//  UI: SIDEBAR
// ==============================
const sidebar = document.getElementById('sidebar');
const mainContent = document.querySelector('.main-content');
document.getElementById('sidebarToggle').addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
    // Resize charts after sidebar animation
    setTimeout(() => { Plotly.Plots.resize(); }, 320);
});

// ==============================
//  UI: NAV ACTIVE
// ==============================
const sections = document.querySelectorAll('.section');
const navItems = document.querySelectorAll('.nav-item');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            navItems.forEach(n => n.classList.toggle('active', n.dataset.section === e.target.id));
        }
    });
}, { threshold: 0.35 });
sections.forEach(s => sectionObserver.observe(s));

// ==============================
//  PROCUREMENT RECALC
// ==============================
document.getElementById('calcProcurement').addEventListener('click', () => {
    renderChart3Bullet(getFilteredData());
});

// ==============================
//  WINDOW RESIZE
// ==============================
window.addEventListener('resize', () => { Plotly.Plots.resize(); });

// ==============================
//  INIT
// ==============================
window.addEventListener('DOMContentLoaded', () => { renderAll(); });
