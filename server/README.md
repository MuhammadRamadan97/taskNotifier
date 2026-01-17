# Task Notifier Server

Backend server for the Task Notifier Chrome extension. Stores notifications in MongoDB using Mongoose.

## Setup

1. **Install dependencies**:
   ```bash
   cd server
   npm install
   ```

2. **Configure environment**:
   - The `.env` file is already configured with your MongoDB connection string
   - Default port is 3000

3. **Start the server**:
   ```bash
   npm start
   ```

## API Endpoints

### POST /api/notifications
Save a new notification to the database.

**Request Body**:
```json
{
  "message": "New tasks are available!",
  "type": "both",
  "taskCount": 5,
  "url": "https://yang.yandex-team.ru/en"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "message": "New tasks are available!",
    "timestamp": "2026-01-14T11:02:00.000Z",
    "type": "both",
    "taskCount": 5,
    "url": "https://yang.yandex-team.ru/en"
  }
}
```

### GET /api/notifications
Retrieve all notifications (sorted by most recent first).

### GET /api/notifications/recent
Get the 10 most recent notifications.

### GET /health
Health check endpoint to verify server is running.

## Database Schema

**Notification Model**:
- `message` (String, required): Notification message
- `timestamp` (Date): When the notification was created
- `type` (String): Type of notification ('phone', 'browser', 'both')
- `taskCount` (Number): Number of tasks detected
- `url` (String): URL where tasks were found
