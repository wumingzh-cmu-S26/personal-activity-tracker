# Personal Activity Tracker (PAT)

A simple web application that tracks the exercise regimen of a single user as a set of dated activities.

## Overview

The Personal Activity Tracker (PAT) is a classical client-server application that allows users to view, filter, and analyze their physical activities. Activities include Walking, Running, Pickleball, Swimming, and Hiking, each with timestamps, durations, energy expenditure, and heart rate data.

## Architecture

### Backend
- **Framework**: Node.js with Express.js and Socket.io
- **Database**: MongoDB Community Edition (lightweight, local development)
- **ODM**: Mongoose
- Serves REST API endpoints for activity management
- Serves static frontend artifacts (HTML, CSS, JavaScript)
- Pushes real-time updates to Activity Monitor via Socket.io

### Database
- **MongoDB Community Edition**: A free, lightweight document database suitable for local development
- Stores Activity models with flexible schema using Mongoose

### Frontend
- **Technology**: HTML, CSS, and vanilla JavaScript (no frontend frameworks)
- **Layout**: Flexbox-based responsive design
- **Real-time Updates**: Socket.io client for push notifications
- **Two Pages**:
  1. **Activity Monitor**: Lists all activities with filtering by date range
  2. **Activity Trend**: Visualizes weekly activity trends with a line chart

## Activity Model

Each activity has the following attributes:
- `type` (Walking, Pickleball, Running, Hiking, Swimming, Tennis)
- `duration` (minutes)
- `distance` (miles) - required for all types except Pickleball
- `energy_expenditure` (calories)
- `average_heart_rate` (beats per minute)
- `timestamp` (date with day, month, year, hours, minutes)
- `id` (unique ID assigned by the server upon creation)

## REST API Endpoints

- `POST /api/activities` - Create a new activity
- `GET /api/activities` - Fetch all activities
- `GET /api/activities/:start-date/:end-date` - Fetch activities within date range (YYYY-MM-DD)
- `DELETE /api/activities/:id` - Delete a specific activity
- `DELETE /api/activities` - Delete all activities (requires password verification)

## Project Structure

```
personal-activity-tracker/
├── backend/              # Node.js/Express server
│   ├── models/          # Mongoose Activity model
│   ├── routes/          # REST API route handlers
│   ├── controllers/      # Business logic
│   ├── public/          # Static assets (HTML, CSS, JS)
│   ├── server.js        # Main server file
│   └── config/          # Configuration files
├── frontend/             # Client-side code
│   ├── html/            # HTML pages
│   ├── css/             # Stylesheets
│   ├── js/              # JavaScript behavior
│   └── lib/             # Client libraries (Socket.io, charts)
├── tests/               # REST API test files
├── docs/                # Documentation and wireframes
└── README.md            # This file
```

## Key Features

1. **Real-time Activity Updates**: When a new activity is created via the API, all connected Activity Monitor clients receive immediate updates via Socket.io
2. **Activity Filtering**: Users can filter activities by date range
3. **Weekly Trends**: Visualize total daily energy expenditure for the past 7 days
4. **No User Interface for Adding Activities**: New activities are added only via REST API (simulating external apps like fitness trackers)

## Getting Started

1. Install Node.js and MongoDB Community Edition
2. Clone the repository
3. Install backend dependencies: `npm install`
4. Start MongoDB: `mongod`
5. Start the server: `npm start`
6. Open `http://localhost:3000` in a browser

## Testing

Use the VS Code REST Client extension to test API endpoints by making HTTP requests to the backend.

## Technologies Used

- **Backend**: Node.js, Express.js, Socket.io, Mongoose
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build & Dev Tools**: npm, nodemon (for development)
