# Auto-Start Server on Windows

You have **three options** to run the server automatically:

## Option 1: Quick Start (Manual - Easiest)

Just double-click `start-server.bat` whenever you want to start the server.

---

## Option 2: Windows Startup Folder (Runs on Login)

1. Press `Win + R` to open Run dialog
2. Type: `shell:startup` and press Enter
3. Right-click in the folder and select **New > Shortcut**
4. Browse to: `f:\Web-Development\taskNotifier\server\start-server.bat`
5. Click Next, name it "Task Notifier Server", and click Finish

**Result**: Server will start automatically when you log in to Windows.

---

## Option 3: Task Scheduler (Most Flexible)

### Create the Task:

1. Press `Win + R`, type `taskschd.msc`, press Enter
2. Click **Create Basic Task** in the right panel
3. Name: `Task Notifier Server`
4. Trigger: Choose when to run (e.g., "When I log on")
5. Action: **Start a program**
6. Program: `node`
7. Arguments: `server.js`
8. Start in: `f:\Web-Development\taskNotifier\server`
9. Check "Open Properties dialog" and click Finish

### Configure the Task:

1. In the Properties dialog:
   - **General tab**: Check "Run whether user is logged on or not" (optional)
   - **Conditions tab**: Uncheck "Start only if on AC power" (for laptops)
   - **Settings tab**: Check "If task fails, restart every: 1 minute"
2. Click OK

**Result**: Server will start based on your trigger (login, startup, schedule, etc.)

---

## Option 4: Install as Windows Service (Advanced)

Use a tool like `node-windows` to run the server as a background service:

```bash
npm install -g node-windows
```

Then create a service script. This is more complex but runs completely in the background.

---

## Recommended Approach

For most users, **Option 2 (Startup Folder)** is the best balance of convenience and simplicity.

## Checking if Server is Running

Open your browser and go to: `http://localhost:3000/health`

If you see a JSON response, the server is running!
