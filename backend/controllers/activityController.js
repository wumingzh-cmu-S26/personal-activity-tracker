const Activity = require('../models/Activity');

// Create a new activity
exports.createActivity = async (req, res) => {
  try {
    const { type, duration, distance, energy_expenditure, average_heart_rate, timestamp } = req.body;

    // Validation
    if (!type || !duration || !energy_expenditure || !average_heart_rate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (type !== 'Pickleball' && !distance) {
      return res.status(400).json({ error: 'Distance is required for this activity type' });
    }

    const activity = new Activity({
      type,
      duration,
      distance: type !== 'Pickleball' ? distance : undefined,
      energy_expenditure,
      average_heart_rate,
      timestamp: timestamp || new Date()
    });

    const savedActivity = await activity.save();

    // Emit to connected Socket.io clients
    const io = req.app.get('io');
    if (io) {
      io.emit('activityCreated', savedActivity);
    }

    res.status(201).json(savedActivity);
  } catch (error) {
    console.error('Error creating activity:', error);
    res.status(500).json({ error: 'Failed to create activity' });
  }
};

// Get all activities
exports.getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ timestamp: -1 });
    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
};

// Get activities by date range
exports.getActivitiesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.params;

    // Parse dates - expect YYYY-MM-DD format
    const start = new Date(startDate);
    const end = new Date(endDate);

    // Set end date to end of day
    end.setHours(23, 59, 59, 999);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: 'Invalid date format. Use YYYY-MM-DD' });
    }

    const activities = await Activity.find({
      timestamp: {
        $gte: start,
        $lte: end
      }
    }).sort({ timestamp: -1 });

    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities by date range:', error);
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
};

// Delete a specific activity by ID
exports.deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const activity = await Activity.findByIdAndDelete(id);

    if (!activity) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    // Emit to connected Socket.io clients
    const io = req.app.get('io');
    if (io) {
      io.emit('activityDeleted', id);
    }

    res.json({ message: 'Activity deleted successfully', activity });
  } catch (error) {
    console.error('Error deleting activity:', error);
    res.status(500).json({ error: 'Failed to delete activity' });
  }
};

// Delete all activities (with password verification)
exports.deleteAllActivities = async (req, res) => {
  try {
    const { password } = req.body;

    // Simple password check - in production, use environment variable
    const DELETE_PASSWORD = process.env.DELETE_PASSWORD || 'admin123';

    if (password !== DELETE_PASSWORD) {
      return res.status(403).json({ error: 'Invalid password' });
    }

    const result = await Activity.deleteMany({});

    // Emit to connected Socket.io clients
    const io = req.app.get('io');
    if (io) {
      io.emit('activitiesCleared');
    }

    res.json({ message: `Deleted ${result.deletedCount} activities` });
  } catch (error) {
    console.error('Error deleting all activities:', error);
    res.status(500).json({ error: 'Failed to delete all activities' });
  }
};
