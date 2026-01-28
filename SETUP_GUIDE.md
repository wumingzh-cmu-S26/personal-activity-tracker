# Personal Activity Tracker - Setup & Running Guide

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Community Edition
- VS Code with REST Client extension

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web server framework
- `mongoose` - MongoDB ODM
- `socket.io` - Real-time communication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `nodemon` - Auto-reload during development (dev only)

### 2. Set Up MongoDB

**Option A: Local MongoDB (Recommended for Development)**

1. Download and install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB:
   - On macOS: `brew services start mongodb-community`
   - On Windows: MongoDB runs as a service after installation
   - On Linux: `sudo systemctl start mongod`

**Option B: Docker (Alternative)**

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

Verify MongoDB is running:
```bash
mongosh
# or
mongo
```

### 3. Configure Environment

The `.env.example` file contains default settings. For local development with default MongoDB:

```
MONGODB_URI=mongodb://localhost:27017/personal-activity-tracker
PORT=3000
NODE_ENV=development
```

You can copy this to `.env` or modify as needed.

## Running the Application

### Start the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

Console output should show:
```
Activity Server running on http://localhost:3000
MongoDB connected
```

## Testing the API

### Using REST Client Extension

1. **Install REST Client Extension in VS Code:**
   - Open VS Code Extensions (Cmd+Shift+X or Ctrl+Shift+X)
   - Search for "REST Client" by Huachao Mao
   - Click Install

2. **Use the Test File:**
   - Open `tests/api.http` in VS Code
   - Click "Send Request" above each request block
   - View responses in the Output panel

3. **Example Workflow:**
   - Run "Create Walking Activity" requests to add test data
   - Run "Get All Activities" to see all activities
   - Run "Get Activities by Date Range" to test filtering
   - Check the Activity Monitor page in browser for real-time updates via Socket.io

### Using cURL

**Create an activity:**
```bash
curl -X POST http://localhost:3000/api/activities \
  -H "Content-Type: application/json" \
  -d '{
    "type": "Running",
    "duration": 45,
    "distance": 5.2,
    "energy_expenditure": 450,
    "average_heart_rate": 155
  }'
```

**Get all activities:**
```bash
curl http://localhost:3000/api/activities
```

**Get activities by date range:**
```bash
curl "http://localhost:3000/api/activities/2026-01-22/2026-01-28"
```

**Delete an activity:**
```bash
curl -X DELETE http://localhost:3000/api/activities/[ACTIVITY_ID]
```

**Delete all activities:**
```bash
curl -X DELETE http://localhost:3000/api/activities \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

## Accessing the Application

Open your browser and navigate to:
- **Activity Monitor:** `http://localhost:3000/` or `http://localhost:3000/monitor.html`
- **Activity Trend:** `http://localhost:3000/trend.html`

## Project Structure

```
personal-activity-tracker/
├── backend/
│   ├── models/
│   │   └── Activity.js          # Mongoose Activity schema
│   ├── routes/
│   │   └── activityRoutes.js    # API route definitions
│   ├── controllers/
│   │   └── activityController.js # Business logic
│   ├── public/                   # Served as static files
│   │   ├── monitor.html
│   │   ├── trend.html
│   │   ├── css/
│   │   │   ├── styles.css
│   │   │   └── trend.css
│   │   └── js/
│   │       ├── monitor.js
│   │       └── trend.js
│   └── server.js               # Main Express server
├── frontend/                    # Frontend source files (reference)
│   ├── html/
│   ├── css/
│   └── js/
├── tests/
│   └── api.http                # REST Client test file
├── docs/                        # Documentation
├── package.json
├── .env.example
├── .gitignore
├── README.md
└── Copilot-Cheatsheet.md
```

## API Endpoints

### POST /api/activities
Create a new activity

**Request Body:**
```json
{
  "type": "Walking|Running|Pickleball|Swimming|Hiking|Tennis",
  "duration": 30,
  "distance": 2.5,  // Required except for Pickleball
  "energy_expenditure": 150,
  "average_heart_rate": 100,
  "timestamp": "2026-01-28T10:00:00Z"  // Optional, defaults to now
}
```

### GET /api/activities
Get all activities (sorted by timestamp, newest first)

### GET /api/activities/:startDate/:endDate
Get activities within date range

**Format:** YYYY-MM-DD (e.g., `/api/activities/2026-01-22/2026-01-28`)

### DELETE /api/activities/:id
Delete a specific activity by ID

### DELETE /api/activities
Delete all activities (requires password)

**Request Body:**
```json
{
  "password": "admin123"
}
```

## Real-Time Features

The app uses Socket.io for real-time updates:
- **activityCreated:** Broadcast when a new activity is added via API
- **activityDeleted:** Broadcast when an activity is deleted
- **activitiesCleared:** Broadcast when all activities are deleted

Open Activity Monitor in multiple browser tabs/windows to see real-time updates across all clients.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`brew services list` on macOS)
- Check that `mongodb://localhost:27017` is accessible
- Verify firewall settings if running remotely

### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill the process
kill -9 [PID]
```

### Activities Not Loading in Browser
- Check browser console (F12) for JavaScript errors
- Ensure server is running and MongoDB is connected
- Try refreshing the page

### REST Client Not Working
- Ensure REST Client extension is installed
- Check that server is running on http://localhost:3000
- Verify network connectivity

## Next Steps

1. **Test the API** using the REST Client extension
2. **Add sample activities** using the test file
3. **Visit the Activity Monitor** to see activities displayed
4. **Filter activities** by date range
5. **View trends** on the Activity Trend page
6. **Test real-time updates** by keeping monitor open while adding activities via API

## Development Tips

- Use `npm run dev` for development with auto-reload
- Check the browser console for client-side errors
- Check terminal output for server-side errors
- Use MongoDB Compass (GUI tool) to inspect database contents
- Test with multiple browser tabs to verify Socket.io real-time updates
