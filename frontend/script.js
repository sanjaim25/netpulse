/* ═══════════════════════════════════════════════
   NetPulse — Enhanced script.js v3.0
═══════════════════════════════════════════════ */

const API_URL = '../backend/api.php';
let bandwidthChart, nodeChart;
let isLive = true;
let lastUpdateTime = null;
let allTrafficData = [];
let filteredData   = [];
let currentPage    = 1;
const PAGE_SIZE    = 15;
let sortCol        = 'timestamp';
let sortDir        = 'desc';
let nodeSortAsc    = true;
let currentKPIs    = {};

// ══ SPLASH ══════════════════════════════════════
const splashMessages = [
  'Initialising systems…',
  'Connecting to network nodes…',
  'Loading AI models…',
  'Calibrating sensors…',
  'Fetching live telemetry…',
  'Ready.',
];

function runSplash() {
  const fill   = document.getElementById('splash-fill');
  const status = document.getElementById('splash-status');
  const pct    = document.getElementById('splash-pct');
  const splash = document.getElementById('splash-screen');
  const shell  = document.getElementById('app-shell');

  let progress = 0, msgIdx = 0;
  const steps = splashMessages.length;
  const stepSize = 100 / steps;
  const stepInterval = 2600 / steps;

  const tick = setInterval(() => {
    progress = Math.min(progress + stepSize, 100);
    msgIdx   = Math.min(msgIdx + 1, steps - 1);
    fill.style.width   = progress + '%';
    pct.textContent    = Math.round(progress) + '%';
    status.textContent = splashMessages[msgIdx];

    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        splash.classList.add('hidden');
        shell.classList.add('visible');
        setTimeout(initApp, 300);
      }, 340);
    }
  }, stepInterval);
}

document.addEventListener('DOMContentLoaded', runSplash);

// ══ INIT ══════════════════════════════════════
function initApp() {
  initNavigation();
  initSidebar();
  initCharts();
  loadDashboard();
  updateLastRefreshTime(); // Set initial time immediately
  updateAlertBadge(); // Load alert count immediately
  startAutoRefresh();
  startLiveSimulation();
  startAlertMonitoring(); // Start continuous alert monitoring
}

// ══ NAVIGATION ═════════════════════════════════
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      switchPage(item.dataset.page);
      // Close mobile sidebar
      if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('mobile-open');
        document.getElementById('mobile-overlay').classList.remove('active');
      }
    });
  });
}

function switchPage(page) {
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`${page}-page`).classList.add('active');

  const titles = { dashboard:'Dashboard', traffic:'Traffic Analysis', alerts:'Alerts', optimization:'AI Optimization', reports:'Reports' };
  const crumbs = { dashboard:'OVERVIEW', traffic:'ANALYSIS', alerts:'MONITORING', optimization:'INTELLIGENCE', reports:'REPORTING' };

  document.getElementById('page-title').textContent = titles[page];
  const bc = document.querySelector('#breadcrumb');
  if (bc) bc.textContent = crumbs[page];

  const ha = document.getElementById('header-actions');
  if (ha) ha.style.display = page === 'dashboard' ? 'flex' : 'none';

  if (page === 'traffic')      loadTrafficTable();
  if (page === 'alerts')       loadAlerts();
  if (page === 'optimization') loadOptimizations();
}

// ══ SIDEBAR ════════════════════════════════════
function initSidebar() {
  const collapseBtn  = document.getElementById('sidebar-collapse-btn');
  const sidebar      = document.getElementById('sidebar');
  const mainContent  = document.getElementById('main-content');
  const mobileBtn    = document.getElementById('mobile-menu-btn');
  const overlay      = document.getElementById('mobile-overlay');

  collapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    // Sync main content margin
    if (sidebar.classList.contains('collapsed')) {
      mainContent.style.marginLeft = '68px';
      mainContent.style.width = 'calc(100% - 68px)';
    } else {
      mainContent.style.marginLeft = '';
      mainContent.style.width = '';
    }
  });

  mobileBtn.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
  });
}

// ══ API ════════════════════════════════════════
async function fetchAPI(action) {
  try {
    const res  = await fetch(`${API_URL}?action=${action}`);
    const data = await res.json();
    if (data.error) { console.error('API Error:', data.error); return []; }
    return data;
  } catch (err) {
    console.warn('API unavailable, using demo data');
    return getDemoData(action);
  }
}

// Demo data fallback when API unavailable
function getDemoData(action) {
  const nodes = ['Node-1','Node-2','Node-3','Node-4','Node-5'];
  const now   = Date.now();

  if (action === 'getKPIs') {
    return { avg_latency:'42.3', avg_bandwidth:'78.6', avg_packet_loss:'1.24' };
  }
  if (action === 'getRecentTraffic') {
    return Array.from({length:20}, (_,i) => ({
      timestamp: new Date(now - i*3000).toISOString(),
      bandwidth: (Math.random()*50+50).toFixed(2),
      latency:   (Math.random()*60+20).toFixed(2),
      packet_loss:(Math.random()*3).toFixed(2),
      node: nodes[i % 5],
    })).reverse();
  }
  if (action === 'getTrafficByNode') {
    return nodes.map(n => ({ node:n, total_bandwidth:(Math.random()*300+200).toFixed(1) }));
  }
  if (action === 'getTrafficData') {
    return Array.from({length:80}, (_,i) => ({
      timestamp: new Date(now - i*60000).toISOString(),
      bandwidth: (Math.random()*50+50).toFixed(2),
      latency:   (Math.random()*90+10).toFixed(2),
      packet_loss:(Math.random()*5).toFixed(2),
      node: nodes[i % 5],
    }));
  }
  if (action === 'getAlerts') {
    return [
      { type:'High Latency Detected', message:'Node-3 latency exceeded 85ms threshold for 5 consecutive samples.', severity:'critical', timestamp: new Date(now-300000).toISOString() },
      { type:'Bandwidth Spike', message:'Node-1 recorded unusual bandwidth surge of 142 Mbps.', severity:'high', timestamp: new Date(now-600000).toISOString() },
      { type:'Packet Loss Elevated', message:'Node-5 packet loss at 3.8%, above warning threshold.', severity:'medium', timestamp: new Date(now-900000).toISOString() },
      { type:'Node-2 Performance', message:'Node-2 operating within normal parameters.', severity:'low', timestamp: new Date(now-1200000).toISOString() },
    ];
  }
  if (action === 'getOptimizations') {
    return [
      { type:'Load Balancing Recommended', message:'Traffic distribution is uneven across nodes. Redirecting 20% of Node-3 traffic to Node-4 could reduce average latency by ~18ms.', priority:'critical', timestamp: new Date().toISOString() },
      { type:'QoS Policy Update', message:'Real-time traffic classification shows video streaming consuming 34% of bandwidth. Applying QoS policies could improve latency-sensitive workloads.', priority:'high', timestamp: new Date().toISOString() },
      { type:'MTU Optimisation', message:'Packet fragmentation detected on Node-5 link. Adjusting MTU from 1500 to 9000 (Jumbo Frames) could reduce overhead by 12%.', priority:'medium', timestamp: new Date().toISOString() },
      { type:'Scheduled Maintenance Window', message:'Node-3 firmware update available. Recommend scheduling during off-peak hours (02:00–04:00) this weekend.', priority:'low', timestamp: new Date().toISOString() },
    ];
  }
  return [];
}

// ══ CHARTS ═════════════════════════════════════
const COLORS = {
  teal:'#5ec4b0', amber:'#d4a853', rose:'#c97b8c', slate:'#7b8fc4', sage:'#85b89a',
  grid:'rgba(255,255,255,0.05)', text:'#545c72',
};

const baseChartOptions = {
  responsive:true,
  animation:{ duration:500, easing:'easeInOutQuart' },
  plugins:{
    legend:{ display:false },
    tooltip:{
      backgroundColor:'#1c2030', borderColor:'rgba(255,255,255,0.08)', borderWidth:1,
      titleColor:'#9ca3b8', bodyColor:'#eceef4',
      titleFont:{ family:"'DM Mono', monospace", size:11 },
      bodyFont:{ family:"'DM Mono', monospace", size:13 },
      padding:14, cornerRadius:10,
    },
  },
  scales:{
    x:{ grid:{ color:COLORS.grid, drawBorder:false }, ticks:{ color:COLORS.text, font:{ family:"'DM Mono', monospace", size:11 } } },
    y:{ beginAtZero:true, grid:{ color:COLORS.grid, drawBorder:false }, ticks:{ color:COLORS.text, font:{ family:"'DM Mono', monospace", size:11 } } },
  },
};

function initCharts() {
  const ctx1 = document.getElementById('bandwidthChart').getContext('2d');
  const grad = ctx1.createLinearGradient(0,0,0,280);
  grad.addColorStop(0,'rgba(94,196,176,0.2)');
  grad.addColorStop(1,'rgba(94,196,176,0)');

  bandwidthChart = new Chart(ctx1, {
    type:'line',
    data:{
      labels:[],
      datasets:[{ label:'Bandwidth (Mbps)', data:[], borderColor:COLORS.teal, backgroundColor:grad, tension:0.45, fill:true, borderWidth:2, pointRadius:0, pointHoverRadius:5, pointHoverBackgroundColor:COLORS.teal, pointHoverBorderColor:'#0b0d12', pointHoverBorderWidth:2 }],
    },
    options:baseChartOptions,
  });

  const ctx2 = document.getElementById('nodeChart').getContext('2d');
  nodeChart = new Chart(ctx2, {
    type:'bar',
    data:{
      labels:[],
      datasets:[{
        label:'Traffic (Mbps)', data:[],
        backgroundColor:['rgba(94,196,176,0.65)','rgba(212,168,83,0.65)','rgba(123,143,196,0.65)','rgba(201,123,140,0.65)','rgba(133,184,154,0.65)'],
        borderColor:[COLORS.teal,COLORS.amber,COLORS.slate,COLORS.rose,COLORS.sage],
        borderWidth:1, borderRadius:7, borderSkipped:false,
      }],
    },
    options:baseChartOptions,
  });
}

// ══ DASHBOARD ══════════════════════════════════
async function loadDashboard() {
  await loadKPIs();
  await loadBandwidthChart();
  await loadNodeChart();
}

async function loadKPIs() {
  const data = await fetchAPI('getKPIs');
  if (!data.avg_latency) return;

  const latency   = parseFloat(data.avg_latency);
  const bandwidth = parseFloat(data.avg_bandwidth);
  const packetLoss= parseFloat(data.avg_packet_loss);

  // Animate number change
  animateValue('kpi-latency',   latency,   1);
  animateValue('kpi-bandwidth', bandwidth, 1);
  animateValue('kpi-packet-loss',packetLoss,2);

  // Update bars
  document.getElementById('kpi-latency-bar').style.width   = Math.min(latency/100*100, 100) + '%';
  document.getElementById('kpi-bandwidth-bar').style.width  = Math.min(bandwidth/150*100, 100) + '%';
  document.getElementById('kpi-packetloss-bar').style.width = Math.min(packetLoss/5*100, 100) + '%';

  // Trend indicators
  if (currentKPIs.latency) {
    const latencyDiff = latency - currentKPIs.latency;
    const bandwidthDiff = bandwidth - currentKPIs.bandwidth;
    const packetLossDiff = packetLoss - currentKPIs.packetLoss;
    
    updateTrend('kpi-latency-trend', latencyDiff, 'ms');
    updateTrend('kpi-bandwidth-trend', bandwidthDiff, 'Mbps');
    updateTrend('kpi-packetloss-trend', packetLossDiff, '%');
  }

  currentKPIs = { latency, bandwidth, packetLoss };
}

function animateValue(id, target, decimals) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = parseFloat(el.textContent) || 0;
  const duration = 600;
  const startTime = performance.now();
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = (start + (target - start) * ease).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function updateTrend(id, diff, unit, isGood) {
  const el = document.getElementById(id);
  if (!el) return;
  
  if (Math.abs(diff) < 0.01) {
    // No significant change - neutral
    el.className = 'kpi-trend neutral';
    el.textContent = '— No change';
    return;
  }
  
  const arrow = diff > 0 ? '↑' : '↓';
  let cls = '';
  
  if (diff > 0) {
    // Increase - green
    cls = 'up';
  } else {
    // Decrease - red
    cls = 'down';
  }
  
  el.className = 'kpi-trend ' + cls;
  el.textContent = `${arrow} ${Math.abs(diff).toFixed(1)} ${unit} vs last`;
}

async function loadBandwidthChart() {
  const data = await fetchAPI('getRecentTraffic');
  if (!Array.isArray(data) || data.length === 0) return;
  
  // Get current time
  const now = new Date();
  const timeLabels = [];
  const dataPoints = data.map(d => parseFloat(d.bandwidth));
  
  // Generate time labels based on current time, spacing them 3 seconds apart going backwards
  for (let i = 0; i < data.length; i++) {
    const secondsAgo = (data.length - 1 - i) * 3;
    const timeOffset = new Date(now.getTime() - (secondsAgo * 1000));
    const hours = String(timeOffset.getHours()).padStart(2, '0');
    const minutes = String(timeOffset.getMinutes()).padStart(2, '0');
    const seconds = String(timeOffset.getSeconds()).padStart(2, '0');
    timeLabels.push(`${hours}:${minutes}:${seconds}`);
  }
  
  bandwidthChart.data.labels = timeLabels;
  bandwidthChart.data.datasets[0].data = dataPoints;
  bandwidthChart.update('active');
}

async function loadNodeChart() {
  const data = await fetchAPI('getTrafficByNode');
  if (!Array.isArray(data)) return;
  const sorted = nodeSortAsc ? [...data] : [...data].sort((a,b) => parseFloat(b.total_bandwidth) - parseFloat(a.total_bandwidth));
  nodeChart.data.labels           = sorted.map(d => d.node);
  nodeChart.data.datasets[0].data = sorted.map(d => parseFloat(d.total_bandwidth));
  nodeChart.update('active');
}

function toggleNodeSort() {
  nodeSortAsc = !nodeSortAsc;
  loadNodeChart();
}

// ══ TRAFFIC TABLE ═══════════════════════════════
async function loadTrafficTable() {
  const loading = document.getElementById('table-loading');
  const table   = document.getElementById('traffic-table');
  loading.style.display = 'flex';
  table.style.opacity = '0';

  allTrafficData = await fetchAPI('getTrafficData');
  filteredData   = [...allTrafficData];
  currentPage    = 1;

  setTimeout(() => {
    loading.style.display = 'none';
    table.style.opacity   = '1';
    table.style.transition = 'opacity .3s ease';
    renderTable();
  }, 300);
}

function getRowStatus(row) {
  const lat = parseFloat(row.latency);
  const pl  = parseFloat(row.packet_loss);
  if (lat > 80 || pl > 3)        return 'Critical';
  if (lat > 50 || pl > 1.5)      return 'Warning';
  return 'Normal';
}

function renderTable() {
  const tbody = document.getElementById('traffic-tbody');
  const empty = document.getElementById('table-empty');
  const showing = document.getElementById('showing-count');
  const recordCount = document.getElementById('record-count');
  tbody.innerHTML = '';

  if (filteredData.length === 0) {
    empty.style.display = 'flex';
    showing.textContent = 'Showing 0 records';
    recordCount.textContent = '0 records';
    renderPagination(0);
    return;
  }

  empty.style.display = 'none';
  recordCount.textContent = `${filteredData.length} records`;

  // Sort
  const sorted = [...filteredData].sort((a,b) => {
    let av = a[sortCol], bv = b[sortCol];
    if (!isNaN(parseFloat(av))) { av = parseFloat(av); bv = parseFloat(bv); }
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  // Paginate
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const start = (currentPage - 1) * PAGE_SIZE;
  const end   = Math.min(start + PAGE_SIZE, sorted.length);
  const page  = sorted.slice(start, end);

  showing.textContent = `Showing ${start+1}–${end} of ${sorted.length} records`;

  page.forEach(row => {
    const status = getRowStatus(row);
    const cls    = status === 'Critical' ? 'status-critical' : status === 'Warning' ? 'status-warning' : 'status-normal';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${new Date(row.timestamp).toLocaleString()}</td>
      <td>${row.node}</td>
      <td>${parseFloat(row.bandwidth).toFixed(2)} <span style="color:var(--text-muted);font-size:.72rem">Mbps</span></td>
      <td>${parseFloat(row.latency).toFixed(2)} <span style="color:var(--text-muted);font-size:.72rem">ms</span></td>
      <td>${parseFloat(row.packet_loss).toFixed(2)} <span style="color:var(--text-muted);font-size:.72rem">%</span></td>
      <td><span class="status-badge ${cls}">${status}</span></td>
    `;
    tbody.appendChild(tr);
  });

  renderPagination(totalPages);
}

function renderPagination(total) {
  const pg = document.getElementById('pagination');
  pg.innerHTML = '';
  if (total <= 1) return;

  const mkBtn = (label, page, isActive) => {
    const b = document.createElement('button');
    b.className = 'page-btn' + (isActive ? ' active' : '');
    b.textContent = label;
    b.onclick = () => { currentPage = page; renderTable(); };
    return b;
  };

  if (currentPage > 1) pg.appendChild(mkBtn('‹', currentPage-1, false));
  const start = Math.max(1, currentPage-2);
  const end   = Math.min(total, currentPage+2);
  for (let i=start; i<=end; i++) pg.appendChild(mkBtn(i, i, i===currentPage));
  if (currentPage < total) pg.appendChild(mkBtn('›', currentPage+1, false));
}

function sortTable(col) {
  if (sortCol === col) { sortDir = sortDir === 'asc' ? 'desc' : 'asc'; }
  else { sortCol = col; sortDir = 'asc'; }

  document.querySelectorAll('th.sortable').forEach(th => {
    th.classList.remove('sort-asc','sort-desc');
  });
  const th = document.querySelector(`th[data-col="${col}"]`);
  if (th) th.classList.add(sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
  currentPage = 1;
  renderTable();
}

function searchTraffic() {
  const input = document.getElementById('search-input');
  applyFilters();
}

function applyFilters() {
  const term       = document.getElementById('search-input').value.toLowerCase();
  const statusF    = document.getElementById('status-filter').value;
  const nodeF      = document.getElementById('node-filter').value;

  filteredData = allTrafficData.filter(row => {
    const status = getRowStatus(row);
    const matchText   = !term   || Object.values(row).some(v => String(v).toLowerCase().includes(term)) || status.toLowerCase().includes(term);
    const matchStatus = !statusF || status === statusF;
    const matchNode   = !nodeF   || row.node === nodeF;
    return matchText && matchStatus && matchNode;
  });

  currentPage = 1;
  renderTable();
}

function clearAllFilters() {
  document.getElementById('search-input').value = '';
  document.getElementById('status-filter').value = '';
  document.getElementById('node-filter').value = '';
  filteredData = [...allTrafficData];
  currentPage  = 1;
  renderTable();
}

// Apply sample search
function applySampleSearch(term) {
  const input = document.getElementById('search-input');
  input.value = term;
  input.focus();
  searchTraffic();
}

// ══ ALERTS ═════════════════════════════════════
function startAlertMonitoring() {
  // Update alert badge every 5 seconds
  setInterval(() => {
    updateAlertBadge();
  }, 5000);
}

async function updateAlertBadge() {
  try {
    const data = await fetchAPI('getAlerts');
    const badge = document.getElementById('alert-badge');
    
    if (!badge) return;
    
    if (Array.isArray(data) && data.length > 0) {
      const critical = data.filter(a => a.severity === 'critical' || a.severity === 'high');
      if (critical.length > 0) {
        badge.textContent = critical.length;
        badge.style.display = 'inline-block';
      } else {
        badge.style.display = 'none';
      }
    } else {
      badge.style.display = 'none';
    }
  } catch (err) {
    console.warn('Alert badge update failed:', err);
  }
}

async function loadAlerts() {
  const data      = await fetchAPI('getAlerts');
  const container = document.getElementById('alerts-container');
  container.innerHTML = '';

  // Update badge
  updateAlertBadge();

  if (!Array.isArray(data) || data.length === 0) {
    container.innerHTML = `
      <div class="alert-card low">
        <div class="alert-header"><i class="fas fa-check-circle"></i><h3>No Active Alerts</h3><span class="alert-severity severity-low">ALL CLEAR</span></div>
        <p>Network is operating within normal parameters. No anomalies detected.</p>
      </div>`;
    return;
  }

  const icons = { critical:'fa-exclamation-triangle', high:'fa-exclamation-circle', medium:'fa-info-circle', low:'fa-check-circle' };

  data.forEach(alert => {
    const sev = alert.severity || 'low';
    const div = document.createElement('div');
    div.className = `alert-card ${sev}`;
    div.dataset.sev = sev;
    div.innerHTML = `
      <div class="alert-header">
        <i class="fas ${icons[sev]||'fa-info-circle'}"></i>
        <h3>${alert.type||'Alert'}</h3>
        <span class="alert-severity severity-${sev}">${sev.toUpperCase()}</span>
      </div>
      <p>${alert.message}</p>
      <small><i class="far fa-clock" style="margin-right:6px;opacity:.55"></i>${new Date(alert.timestamp).toLocaleString()}</small>
    `;
    container.appendChild(div);
  });
}

function filterAlerts(sev) {
  document.querySelectorAll('.severity-filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.severity-filter-btn[data-sev="${sev}"]`).classList.add('active');

  document.querySelectorAll('.alert-card').forEach(card => {
    if (sev === 'all' || card.dataset.sev === sev) card.style.display = '';
    else card.style.display = 'none';
  });
}

// ══ OPTIMIZATIONS ═══════════════════════════════
async function loadOptimizations() {
  const data      = await fetchAPI('getOptimizations');
  const container = document.getElementById('optimizations-container');
  const statsStrip= document.getElementById('ai-stats-strip');
  container.innerHTML = '';

  if (!Array.isArray(data) || data.length === 0) {
    statsStrip.style.display = 'none';
    container.innerHTML = `
      <div class="optimization-card empty-state">
        <i class="fas fa-robot"></i>
        <h3>No suggestions yet</h3>
        <p>Click "Generate Suggestions" to run the AI analysis engine against your current network telemetry.</p>
      </div>`;
    return;
  }

  // Stats strip
  statsStrip.style.display = 'flex';
  document.getElementById('ai-total').textContent    = data.length;
  document.getElementById('ai-critical').textContent = data.filter(d=>d.priority==='critical').length;
  document.getElementById('ai-high').textContent     = data.filter(d=>d.priority==='high').length;
  document.getElementById('ai-medium').textContent   = data.filter(d=>d.priority==='medium').length;

  const icons = { critical:'fa-exclamation-triangle', high:'fa-exclamation-circle', medium:'fa-info-circle', low:'fa-check-circle' };
  data.forEach((opt, i) => {
    const p   = opt.priority || 'medium';
    const div = document.createElement('div');
    div.className = `optimization-card priority-${p}`;
    div.style.animationDelay = `${i * 60}ms`;
    div.innerHTML = `
      <div class="optimization-header">
        <i class="fas ${icons[p]||'fa-info-circle'}"></i>
        <h3>${opt.type||'Optimization'}</h3>
        <div class="badges">
          <span class="ai-badge"><i class="fas fa-robot"></i> AI Generated</span>
          <span class="priority-badge priority-${p}">${p.toUpperCase()}</span>
        </div>
      </div>
      <p>${opt.message}</p>
      <div class="optimization-footer">
        <span class="timestamp"><i class="far fa-calendar-alt"></i>${new Date(opt.timestamp).toLocaleString()}</span>
      </div>`;
    container.appendChild(div);
  });
}

// ══ LIVE / AUTO REFRESH ═════════════════════════
function startAutoRefresh() {
  setInterval(() => { 
    if (isLive) { 
      loadDashboard(); 
      updateLastRefreshTime(); 
    } 
  }, 4000);
  
  // Update time display every second
  setInterval(() => {
    updateLastRefreshTime();
  }, 1000);
}

function startLiveSimulation() {
  setInterval(() => { if (isLive) simulateTraffic(); }, 2000);
}

async function simulateTraffic() {
  const bw   = (Math.random()*50+50).toFixed(2);
  const lat  = (Math.random()*90+10).toFixed(2);
  const pl   = (Math.random()*5).toFixed(2);
  const nodes= ['Node-1','Node-2','Node-3','Node-4','Node-5'];
  const node = nodes[Math.floor(Math.random()*nodes.length)];

  // Update live chart directly for smoothness
  if (bandwidthChart && bandwidthChart.data.labels.length > 30) {
    bandwidthChart.data.labels.shift();
    bandwidthChart.data.datasets[0].data.shift();
  }
  if (bandwidthChart) {
    bandwidthChart.data.labels.push(new Date().toLocaleTimeString());
    bandwidthChart.data.datasets[0].data.push(parseFloat(bw));
    bandwidthChart.update('none');
  }

  try {
    const form = new FormData();
    form.append('bandwidth', bw);
    form.append('latency', lat);
    form.append('packet_loss', pl);
    form.append('node', node);
    const res = await fetch(`${API_URL}?action=addTrafficData`, { method:'POST', body:form });
    const result = await res.json();
    if (result.status === 'success') console.log('✅ Live:', { bw, lat, pl, node });
  } catch { /* API unavailable, chart still updates */ }
}

function updateLastRefreshTime() {
  const now = new Date();
  const el = document.getElementById('last-update-time');
  if (el) {
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `${hours}:${minutes}:${seconds}`;
  }
}

function toggleLiveMode() {
  isLive = !isLive;
  const indicator = document.getElementById('live-indicator');
  const btn = document.getElementById('toggle-live-btn');
  const syncBtn = document.querySelector('.btn-outline[onclick="refreshData()"]');
  
  if (isLive) {
    indicator.classList.add('active');
    btn.innerHTML = '<i class="fas fa-pause"></i><span>Pause</span>';
    if (syncBtn) syncBtn.style.display = 'none';
  } else {
    indicator.classList.remove('active');
    btn.innerHTML = '<i class="fas fa-play"></i><span>Resume</span>';
    if (syncBtn) syncBtn.style.display = 'inline-flex';
  }
}

async function refreshData() {
  const btn = document.querySelector('.btn-outline[onclick="refreshData()"]');
  const icon = btn ? btn.querySelector('.fa-sync-alt') : null;
  
  if (icon) {
    // Remove animation class if it exists
    icon.classList.remove('spinning');
    // Force reflow to restart animation
    void icon.offsetWidth;
    // Add animation class
    icon.classList.add('spinning');
    
    setTimeout(() => {
      icon.classList.remove('spinning');
    }, 700);
  }
  
  // Generate fresh data when syncing while paused
  if (!isLive) {
    // Simulate multiple data points to refresh the chart
    for (let i = 0; i < 5; i++) {
      await simulateTraffic();
      await new Promise(resolve => setTimeout(resolve, 100)); // Small delay between simulations
    }
  }
  
  // Force immediate data refresh
  await loadKPIs();
  await loadBandwidthChart();
  await loadNodeChart();
  updateLastRefreshTime();
}

// ══ GENERATE OPTIMIZATIONS ══════════════════════
async function generateOptimizations() {
  const button = event.target.closest('button');
  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analysing…';

  try {
    const response = await fetch(`${API_URL}?action=generateOptimizations`, { method:'POST' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (result.error) {
      showAINotification('Using demo optimizations — AI service offline', 'warning');
      await loadOptimizations();
    } else if (result.status === 'success') {
      await loadOptimizations();
      showAINotification(`AI analysed ${result.ai_calls||0} records — ${result.count} suggestions generated`);
    }
  } catch {
    // Use demo data
    await loadOptimizations();
    showAINotification('Demo mode — AI suggestions loaded', 'info');
  }

  button.disabled = false;
  button.innerHTML = '<i class="fas fa-magic"></i> Generate Suggestions';
}

function showAINotification(message, type='success') {
  const n = document.createElement('div');
  n.className = 'ai-notification';
  n.innerHTML = `<i class="fas fa-robot"></i><span>${message}</span>`;
  document.body.appendChild(n);
  setTimeout(() => n.classList.add('show'), 80);
  setTimeout(() => { n.classList.remove('show'); setTimeout(() => n.remove(), 380); }, 5500);
}

// ══ EXPORT CSV ══════════════════════════════════
async function exportCSV() {
  try {
    const data = allTrafficData.length ? allTrafficData : await fetchAPI('getTrafficData');
    if (!data.length) { alert('No data to export.'); return; }

    let csv = 'Timestamp,Node,Bandwidth (Mbps),Latency (ms),Packet Loss (%),Status\n';
    data.forEach(row => {
      const status = getRowStatus(row);
      csv += `${row.timestamp},${row.node},${row.bandwidth},${row.latency},${row.packet_loss},${status}\n`;
    });

    const blob = new Blob([csv], { type:'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = `netpulse_traffic_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
    showAINotification('CSV exported successfully!');
  } catch (err) { console.error(err); alert('Export failed.'); }
}

// ══ SUMMARY REPORT ══════════════════════════════
async function generateSummary() {
  const button = event.target.closest('button');
  button.disabled = true;
  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating…';

  const [kpis, traffic, alerts] = await Promise.all([
    fetchAPI('getKPIs'),
    fetchAPI('getTrafficData'),
    fetchAPI('getAlerts'),
  ]);

  const totalRecords   = Array.isArray(traffic) ? traffic.length : 0;
  const criticalAlerts = Array.isArray(alerts)  ? alerts.filter(a => a.severity==='critical').length : 0;
  const ts = new Date().toLocaleString();

  const display = document.getElementById('summary-display');
  const exportSection = document.getElementById('export-section');
  
  display.style.display = 'block';
  exportSection.style.display = 'block';
  
  display.innerHTML = `
    <div class="summary-card" id="summary-content" data-timestamp="${ts}">
      <h2>Performance Summary — Last 24 Hours</h2>
      <div class="summary-grid">
        <div class="summary-item"><h3>Avg Latency</h3><span class="summary-value">${parseFloat(kpis.avg_latency||0).toFixed(2)}<small style="font-size:.42em;color:var(--text-muted);margin-left:4px">ms</small></span></div>
        <div class="summary-item"><h3>Avg Bandwidth</h3><span class="summary-value">${parseFloat(kpis.avg_bandwidth||0).toFixed(2)}<small style="font-size:.42em;color:var(--text-muted);margin-left:4px">Mbps</small></span></div>
        <div class="summary-item"><h3>Packet Loss</h3><span class="summary-value">${parseFloat(kpis.avg_packet_loss||0).toFixed(2)}<small style="font-size:.42em;color:var(--text-muted);margin-left:4px">%</small></span></div>
        <div class="summary-item"><h3>Total Records</h3><span class="summary-value">${totalRecords}</span></div>
        <div class="summary-item"><h3>Critical Alerts</h3><span class="summary-value" style="color:var(--accent-rose)">${criticalAlerts}</span></div>
        <div class="summary-item"><h3>Generated</h3><span class="summary-value" style="font-size:1.1rem">${new Date().toLocaleTimeString()}</span></div>
      </div>
    </div>`;

  button.disabled = false;
  button.innerHTML = '<i class="fas fa-eye"></i> View Summary';
  
  // Scroll to summary
  display.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Print summary function
function printSummary() {
  window.print();
}

// ══ PDF EXPORT ════════════════════════════════
async function exportPDF() {
  const [kpis, traffic, alerts, optimizations] = await Promise.all([
    fetchAPI('getKPIs'),
    fetchAPI('getTrafficData'),
    fetchAPI('getAlerts'),
    fetchAPI('getOptimizations'),
  ]);

  const ts    = new Date().toLocaleString();
  const total = Array.isArray(traffic) ? traffic.length : 0;
  const crit  = Array.isArray(alerts)  ? alerts.filter(a=>a.severity==='critical').length : 0;
  const warn  = Array.isArray(alerts)  ? alerts.filter(a=>a.severity==='high').length : 0;

  // Sample last 10 records for table
  const sample = Array.isArray(traffic) ? traffic.slice(0,10) : [];

  // Build insights
  const insights = buildInsights(kpis, traffic, alerts);

  const pdfContent = document.getElementById('pdf-content');
  pdfContent.innerHTML = `
    <h1>NetPulse — Network Performance Report</h1>
    <div class="pdf-meta">
      <div class="pdf-meta-item"><label>Avg Latency</label><span>${parseFloat(kpis.avg_latency||0).toFixed(2)} ms</span></div>
      <div class="pdf-meta-item"><label>Avg Bandwidth</label><span>${parseFloat(kpis.avg_bandwidth||0).toFixed(2)} Mbps</span></div>
      <div class="pdf-meta-item"><label>Packet Loss</label><span>${parseFloat(kpis.avg_packet_loss||0).toFixed(2)} %</span></div>
      <div class="pdf-meta-item"><label>Total Records</label><span>${total}</span></div>
      <div class="pdf-meta-item"><label>Critical Alerts</label><span>${crit}</span></div>
    </div>

    <h2>🔍 Key Insights</h2>
    ${insights.map(i => `<div class="pdf-insight"><strong>${i.title}:</strong> ${i.text}</div>`).join('')}

    <h2>📊 Recent Traffic Records</h2>
    <table>
      <thead><tr><th>Timestamp</th><th>Node</th><th>Bandwidth (Mbps)</th><th>Latency (ms)</th><th>Loss (%)</th><th>Status</th></tr></thead>
      <tbody>
        ${sample.map(r => {
          const s = getRowStatus(r);
          const chip = s==='Critical'?'chip-critical':s==='Warning'?'chip-warning':'chip-normal';
          return `<tr><td>${new Date(r.timestamp).toLocaleString()}</td><td>${r.node}</td><td>${parseFloat(r.bandwidth).toFixed(2)}</td><td>${parseFloat(r.latency).toFixed(2)}</td><td>${parseFloat(r.packet_loss).toFixed(2)}</td><td><span class="status-chip ${chip}">${s}</span></td></tr>`;
        }).join('')}
      </tbody>
    </table>

    ${Array.isArray(alerts) && alerts.length ? `
    <h2>⚠️ Active Alerts</h2>
    ${alerts.map(a=>`<div class="pdf-insight"><strong>[${a.severity.toUpperCase()}] ${a.type}:</strong> ${a.message}</div>`).join('')}` : ''}

    ${Array.isArray(optimizations) && optimizations.length ? `
    <h2>🤖 AI Optimization Suggestions</h2>
    ${optimizations.map(o=>`<div class="pdf-insight"><strong>[${(o.priority||'').toUpperCase()}] ${o.type}:</strong> ${o.message}</div>`).join('')}` : ''}

    <div class="pdf-footer">Generated by NetPulse v2.4.1 · ${ts} · Intelligent Network Intelligence Platform</div>
  `;

  document.getElementById('pdf-modal').style.display = 'flex';
}

function buildInsights(kpis, traffic, alerts) {
  const insights = [];
  const latency  = parseFloat(kpis.avg_latency   || 0);
  const bw       = parseFloat(kpis.avg_bandwidth  || 0);
  const pl       = parseFloat(kpis.avg_packet_loss|| 0);

  if (latency > 70)       insights.push({ title:'High Latency', text:`Average latency of ${latency.toFixed(1)}ms exceeds recommended threshold of 70ms. Investigate Node-3 and Node-5 performance.` });
  else if (latency < 40)  insights.push({ title:'Excellent Latency', text:`Average latency of ${latency.toFixed(1)}ms is within optimal range. Network responsiveness is healthy.` });
  else                    insights.push({ title:'Moderate Latency', text:`Average latency of ${latency.toFixed(1)}ms is acceptable but could be improved with QoS tuning.` });

  if (bw > 100)           insights.push({ title:'High Bandwidth Utilisation', text:`Average bandwidth of ${bw.toFixed(1)} Mbps indicates heavy network usage. Consider capacity planning.` });
  else                    insights.push({ title:'Bandwidth Utilisation', text:`Network operating at ${bw.toFixed(1)} Mbps average bandwidth with adequate headroom.` });

  if (pl > 2)             insights.push({ title:'Elevated Packet Loss', text:`Packet loss of ${pl.toFixed(2)}% exceeds acceptable threshold (< 1%). Immediate investigation recommended.` });
  else                    insights.push({ title:'Packet Loss', text:`Packet loss at ${pl.toFixed(2)}% — within acceptable parameters.` });

  if (Array.isArray(alerts)) {
    const critCount = alerts.filter(a=>a.severity==='critical').length;
    if (critCount > 0) insights.push({ title:'Active Critical Alerts', text:`${critCount} critical alert(s) require immediate attention. Review the Alerts section for details.` });
  }

  return insights;
}

function closePDFModal() {
  document.getElementById('pdf-modal').style.display = 'none';
}

async function downloadPDF() {
  const btn = document.querySelector('#pdf-modal .btn-primary');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating…';

  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit:'mm', format:'a4' });
    const content = document.getElementById('pdf-content');

    const canvas = await html2canvas(content, {
      scale:2, useCORS:true, allowTaint:true,
      backgroundColor:'#ffffff',
      width: content.scrollWidth,
      height: content.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    const pageW   = doc.internal.pageSize.getWidth();
    const pageH   = doc.internal.pageSize.getHeight();
    const imgW    = pageW - 20;
    const imgH    = (canvas.height * imgW) / canvas.width;

    let heightLeft = imgH;
    let position   = 10;

    doc.addImage(imgData, 'PNG', 10, position, imgW, imgH);
    heightLeft -= pageH;

    while (heightLeft > 0) {
      position = heightLeft - imgH + 10;
      doc.addPage();
      doc.addImage(imgData, 'PNG', 10, position, imgW, imgH);
      heightLeft -= pageH;
    }

    doc.save(`netpulse_report_${new Date().toISOString().split('T')[0]}.pdf`);
    closePDFModal();
    showAINotification('PDF exported successfully!');
  } catch (err) {
    console.error('PDF error:', err);
    alert('PDF export failed. Try downloading as CSV instead.');
  }

  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
}

// Close modal on backdrop click
document.addEventListener('click', e => {
  const modal = document.getElementById('pdf-modal');
  if (e.target === modal) closePDFModal();
});

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePDFModal();
});