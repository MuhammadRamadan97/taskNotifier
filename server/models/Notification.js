const mongoose = require('mongoose');

const taskItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    detectedAt: {
        type: Date,
        default: Date.now
    }
}, { _id: false });

const notificationSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    type: {
        type: String,
        enum: ['phone', 'browser', 'both'],
        default: 'both'
    },
    taskCount: {
        type: Number,
        default: 0
    },
    tasks: {
        type: [taskItemSchema],
        default: []
    },
    url: {
        type: String,
        default: ''
    }
});

module.exports = mongoose.model('Notification', notificationSchema);
