const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();

const activityRoutes = require('./routes/activityRoutes');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'DELETE']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Make io accessible to routes
app.set('io', io);

// Serve static files from frontend
app.use(express.static('backend/public'));

// Connect to MongoDB
const mongoDBURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/personal-activity-tracker';

mongoose.connect(mongoDBURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api', activityRoutes);

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/monitor.html');
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Activity Server running on http://localhost:${PORT}`);
  console.log(`MongoDB URI: ${mongoDBURI}`);
});
