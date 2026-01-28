const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

// Create a new activity
router.post('/activities', activityController.createActivity);

// Get all activities
router.get('/activities', activityController.getAllActivities);

// Get activities by date range
router.get('/activities/:startDate/:endDate', activityController.getActivitiesByDateRange);

// Delete a specific activity
router.delete('/activities/:id', activityController.deleteActivity);

// Delete all activities (with password)
router.delete('/activities', activityController.deleteAllActivities);

module.exports = router;
