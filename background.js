chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "notify") {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "Tasks Monitor",
            message: msg.message,
            priority: 2
        });
    }
});
