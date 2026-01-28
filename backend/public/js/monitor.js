// Activity Monitor Page - Main JavaScript
let socket;

// Initialize socket connection when page loads
window.addEventListener('load', () => {
  socket = io();
});

// DOM Elements
const activitiesContainer = document.getElementById('activitiesContainer');
const trendButton = document.getElementById('trendButton');
const filterButton = document.getElementById('filterButton');
const clearFilterButton = document.getElementById('clearFilterButton');
const startDateInput = document.getElementById('startDate');
const endDateInput = document.getElementById('endDate');

// State
let allActivities = [];
let filteredActivities = [];
let isFiltered = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadActivities();
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  trendButton.addEventListener('click', goToTrend);
  filterButton.addEventListener('click', applyFilter);
  clearFilterButton.addEventListener('click', clearFilter);

  // Socket.io listeners - wait for socket to be initialized
  window.addEventListener('load', () => {
    if (socket) {
      socket.on('activityCreated', (activity) => {
        console.log('New activity received:', activity);
        allActivities.unshift(activity);
        if (!isFiltered) {
          refreshDisplay();
        }
      });

      socket.on('activityDeleted', (activityId) => {
        console.log('Activity deleted:', activityId);
        allActivities = allActivities.filter(a => a._id !== activityId);
        if (!isFiltered) {
          refreshDisplay();
        }
      });

      socket.on('activitiesCleared', () => {
        console.log('All activities cleared');
        allActivities = [];
        refreshDisplay();
      });
    }
  });
}

// Load activities from server
async function loadActivities() {
  try {
    activitiesContainer.innerHTML = '<div class="loading">Loading activities...</div>';
    const response = await fetch('/api/activities');
    if (!response.ok) throw new Error('Failed to load activities');

    allActivities = await response.json();
    refreshDisplay();
  } catch (error) {
    console.error('Error loading activities:', error);
    activitiesContainer.innerHTML = '<div class="empty-state"><p>Error loading activities. Please refresh the page.</p></div>';
  }
}

// Refresh the display
function refreshDisplay() {
  const activities = isFiltered ? filteredActivities : allActivities;

  if (activities.length === 0) {
    activitiesContainer.innerHTML = '<div class="empty-state"><p>No activities found.</p></div>';
    return;
  }

  // Group activities by date
  const groupedActivities = groupActivitiesByDate(activities);

  // Clear container
  activitiesContainer.innerHTML = '';

  // Display grouped activities
  Object.entries(groupedActivities).forEach(([dateKey, activities]) => {
    const group = document.createElement('div');
    group.className = 'activity-group';

    // Create date header
    const header = document.createElement('div');
    header.className = 'activity-date-header';
    header.textContent = dateKey;
    group.appendChild(header);

    // Create activities row
    const row = document.createElement('div');
    row.className = 'activities-row';

    activities.forEach(activity => {
      const card = createActivityCard(activity);
      row.appendChild(card);
    });

    group.appendChild(row);
    activitiesContainer.appendChild(group);
  });
}

// Group activities by date
function groupActivitiesByDate(activities) {
  const grouped = {};

  activities.forEach(activity => {
    const dateKey = getDateKey(new Date(activity.timestamp));
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(activity);
  });

  return grouped;
}

// Get date key for grouping
function getDateKey(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const actDate = new Date(date);
  actDate.setHours(0, 0, 0, 0);

  const daysDiff = Math.floor((today - actDate) / (1000 * 60 * 60 * 24));

  // Last 7 days - show day of week
  if (daysDiff === 0) {
    return 'Today';
  } else if (daysDiff > 0 && daysDiff < 7) {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return daysOfWeek[actDate.getDay()];
  } else {
    // Older - show date format
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return actDate.toLocaleDateString('en-US', options);
  }
}

// Create activity card
function createActivityCard(activity) {
  const card = document.createElement('div');
  card.className = 'activity-card';

  const time = new Date(activity.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const typeDiv = document.createElement('div');
  typeDiv.className = 'activity-type';
  typeDiv.innerHTML = `
    <span>${activity.type}</span>
    <span class="time">${time}</span>
  `;
  card.appendChild(typeDiv);

  const detailsDiv = document.createElement('div');
  detailsDiv.className = 'activity-details';

  const details = [
    { label: 'Duration', value: `${activity.duration} min` },
    { label: 'Energy', value: `${activity.energy_expenditure} cal` },
    { label: 'Heart Rate', value: `${activity.average_heart_rate} bpm` }
  ];

  if (activity.distance) {
    details.splice(1, 0, { label: 'Distance', value: `${activity.distance} mi` });
  }

  details.forEach(detail => {
    const item = document.createElement('div');
    item.className = 'detail-item';
    item.innerHTML = `
      <span class="detail-label">${detail.label}:</span>
      <span class="detail-value">${detail.value}</span>
    `;
    detailsDiv.appendChild(item);
  });

  card.appendChild(detailsDiv);
  return card;
}

// Apply filter
async function applyFilter() {
  const startDate = startDateInput.value;
  const endDate = endDateInput.value;

  if (!startDate || !endDate) {
    alert('Please enter both start and end dates');
    return;
  }

  try {
    const response = await fetch(`/api/activities/${startDate}/${endDate}`);
    if (!response.ok) throw new Error('Failed to fetch filtered activities');

    filteredActivities = await response.json();
    isFiltered = true;
    refreshDisplay();
  } catch (error) {
    console.error('Error filtering activities:', error);
    alert('Error applying filter. Please check your dates.');
  }
}

// Clear filter
function clearFilter() {
  startDateInput.value = '';
  endDateInput.value = '';
  isFiltered = false;
  filteredActivities = [];
  refreshDisplay();
}

// Go to trend page
function goToTrend() {
  window.location.href = '/trend.html';
}

// Update current date in header
function updateCurrentDate() {
  const dateElement = document.querySelector('.current-date');
  if (dateElement) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    dateElement.textContent = today;
  }
}

// Call update on load
updateCurrentDate();
