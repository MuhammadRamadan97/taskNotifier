// === SETTINGS ===
const PUSHOVER_USER_KEY = "uva7y9fc8voyovvryb3dcpf8zyaya3";
const PUSHOVER_API_TOKEN = "a6h595mi31hzrjibv3ybqm8wh8vr7a";

// === CHECK FUNCTION ===
function checkTasks() {
    const tasksList = document.querySelectorAll("ul.snippets li.snippets__snippet");
    return tasksList.length > 0;
}

// === SEND PHONE NOTIFICATION ===
function sendPhoneNotification(message) {
    fetch("https://api.pushover.net/1/messages.json", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            token: PUSHOVER_API_TOKEN,
            user: PUSHOVER_USER_KEY,
            message
        })
    });
}

// === SAVE NOTIFICATION TO DATABASE ===
function saveNotificationToDatabase(message, tasksData) {
    const API_URL = "http://localhost:3000/api/notifications";

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            message,
            type: "both",
            taskCount: tasksData.length,
            tasks: tasksData,
            url: window.location.href
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log("✅ Notification saved to database:", data.data);
            } else {
                console.error("❌ Failed to save notification:", data.error);
            }
        })
        .catch(error => {
            console.error("❌ Error saving notification to database:", error);
        });
}


// === SEND BROWSER NOTIFICATION ===
function sendBrowserNotification(message) {
    if (Notification.permission === "granted") {
        new Notification("🟢 Task Notifier", { body: message });
    } else {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                new Notification("🟢 Task Notifier", { body: message });
            }
        });
    }
}

// === MAIN LOOP ===
let lastState = false;

function monitorTasks() {
    const tasksList = document.querySelectorAll("ul.snippets li.snippets__snippet");
    const hasTasks = tasksList.length > 0;
    const taskCount = tasksList.length;

    // Extract individual task details
    const tasksData = [];
    tasksList.forEach((taskElement, index) => {
        // Extract task name from h2.title element
        let taskName = '';

        const titleElement = taskElement.querySelector('h2[class*="title"]');
        if (titleElement) {
            taskName = titleElement.textContent.trim();
        } else {
            // Fallback: try other possible selectors
            const altTitle = taskElement.querySelector('.snippet__title, .title, h3, h4');
            if (altTitle) {
                taskName = altTitle.textContent.trim();
            } else {
                taskName = `Task ${index + 1}`;
            }
        }

        tasksData.push({
            name: taskName,
            detectedAt: new Date().toISOString()
        });
    });

    if (hasTasks && !lastState) {
        const msg = `✅ New tasks are available! (${taskCount} task${taskCount !== 1 ? 's' : ''})`;
        sendPhoneNotification(msg);
        sendBrowserNotification(msg);
        saveNotificationToDatabase(msg, tasksData);
        console.log("📱 Notification sent to phone, browser, and database!");
        console.log("📋 Tasks detected:", tasksData);
    }
    lastState = hasTasks;
}

// === AUTO-REDIRECT AND MONITOR ===
setInterval(() => {
    window.location.href = "https://yang.yandex-team.ru/en"
}, 30000);
// redirect every 30s

setInterval(monitorTasks, 30000); // check every 30s
