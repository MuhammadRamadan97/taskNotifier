const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// POST - Save new notification
router.post('/', async (req, res) => {
    try {
        const { message, type, taskCount, tasks, url } = req.body;

        const notification = new Notification({
            message,
            type: type || 'both',
            taskCount: taskCount || 0,
            tasks: tasks || [],
            url: url || ''
        });

        const savedNotification = await notification.save();
        res.status(201).json({
            success: true,
            data: savedNotification
        });
    } catch (error) {
        console.error('Error saving notification:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET - Retrieve all notifications
router.get('/', async (req, res) => {
    try {
        const notifications = await Notification.find().sort({ timestamp: -1 });
        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// GET - Retrieve recent notifications (last 10)
router.get('/recent', async (req, res) => {
    try {
        const notifications = await Notification.find()
            .sort({ timestamp: -1 })
            .limit(10);
        res.status(200).json({
            success: true,
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        console.error('Error fetching recent notifications:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;
