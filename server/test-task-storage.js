// Test script to verify individual task storage
const testData = {
    message: "✅ New tasks are available! (1 task)",
    type: "both",
    taskCount: 1,
    tasks: [
        {
            name: "🎵Релевантность музыкального поиска ARABIC🎵",
            detectedAt: new Date().toISOString()
        }
    ],
    url: "https://yang.yandex-team.ru/en"
};

fetch("http://localhost:3000/api/notifications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(testData)
})
    .then(response => response.json())
    .then(data => {
        console.log("✅ Test successful!");
        console.log("Response:", JSON.stringify(data, null, 2));
    })
    .catch(error => {
        console.error("❌ Test failed:", error);
    });
