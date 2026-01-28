// Activity Trend Page - Main JavaScript

// State
let trendActivities = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadTrendData();
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  const monitorButton = document.getElementById('monitorButton');
  if (monitorButton) {
    monitorButton.addEventListener('click', goToMonitor);
  }
}

// Load trend data for last 7 days
async function loadTrendData() {
  try {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 6); // Last 7 days including today

    const startDateStr = formatDateForAPI(startDate);
    const endDateStr = formatDateForAPI(endDate);

    const response = await fetch(`/api/activities/${startDateStr}/${endDateStr}`);
    if (!response.ok) throw new Error('Failed to load trend data');

    trendActivities = await response.json();

    updateTrendDisplay(startDate, endDate);
    renderChart(startDate, endDate);
  } catch (error) {
    console.error('Error loading trend data:', error);
    alert('Error loading trend data');
  }
}

// Format date for API (YYYY-MM-DD)
function formatDateForAPI(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Update trend display header
function updateTrendDisplay(startDate, endDate) {
  const trendDateRange = document.getElementById('trendDateRange');
  if (trendDateRange) {
    const startStr = startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const endStr = endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    trendDateRange.textContent = `${startStr} - ${endStr}`;
  }
}

// Render the chart
function renderChart(startDate, endDate) {
  // Calculate daily totals
  const dailyTotals = calculateDailyTotals(startDate, endDate);

  // Get chart container
  const chartContainer = document.getElementById('chartContainer');
  if (!chartContainer) return;

  chartContainer.innerHTML = '';

  // Find max value for scaling
  const maxValue = Math.max(...Object.values(dailyTotals), 100);
  const scale = 350 / maxValue; // 350px is the chart height

  // Create chart bars
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    const dateStr = formatDateForAPI(currentDate);
    const calories = dailyTotals[dateStr] || 0;

    const barHeight = calories * scale;

    const chartBar = document.createElement('div');
    chartBar.className = 'chart-bar';

    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = barHeight + 'px';
    bar.title = `${calories} cal`;

    const label = document.createElement('div');
    label.className = 'bar-label';
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    label.textContent = daysOfWeek[currentDate.getDay()];

    const value = document.createElement('div');
    value.className = 'bar-value';
    value.textContent = calories > 0 ? calories : '-';

    chartBar.appendChild(bar);
    chartBar.appendChild(label);
    chartBar.appendChild(value);

    chartContainer.appendChild(chartBar);

    currentDate.setDate(currentDate.getDate() + 1);
  }
}

// Calculate daily totals
function calculateDailyTotals(startDate, endDate) {
  const dailyTotals = {};

  // Initialize all dates with 0
  let currentDate = new Date(startDate);
  while (currentDate <= endDate) {
    dailyTotals[formatDateForAPI(currentDate)] = 0;
    currentDate.setDate(currentDate.getDate() + 1);
  }

  // Sum up activities by day
  trendActivities.forEach(activity => {
    const actDate = new Date(activity.timestamp);
    const dateStr = formatDateForAPI(actDate);
    if (dailyTotals.hasOwnProperty(dateStr)) {
      dailyTotals[dateStr] += activity.energy_expenditure;
    }
  });

  return dailyTotals;
}

// Go back to monitor page
function goToMonitor() {
  window.location.href = '/monitor.html';
}
