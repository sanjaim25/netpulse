# Daily Startup Guide - NetPulse

Quick guide to start NetPulse after closing your computer.

---

## 🚀 Quick Start (3 Steps)

### Step 1: Start XAMPP
1. Open **XAMPP Control Panel**
2. Click **Start** for **Apache**
3. Click **Start** for **MySQL**
4. Wait for both to show green "Running" status

### Step 2: Start AI Service
Open Command Prompt or Terminal and run:

**Windows:**
```bash
cd C:\xampp\htdocs\netpulse\ml-model
python app.py
```

**Or double-click:**
```
ml-model/start_ai_service.bat
```

**Linux/Mac:**
```bash
cd /var/www/html/netpulse/ml-model
python app.py
```

**Or run:**
```bash
./ml-model/start_ai_service.sh
```

You should see:
```
 * Running on http://127.0.0.1:5000
 * Running on http://localhost:5000
```

### Step 3: Open Browser
Open your browser and go to:
```
http://localhost/netpulse/frontend/index.html
```

---

## ✅ That's It!

Your NetPulse dashboard should now be running with:
- ✅ Real-time monitoring
- ✅ Live charts updating every second
- ✅ AI-powered optimization
- ✅ Dynamic alerts

---

## 🛑 Shutting Down

When you're done for the day:

1. **Close browser** (or just the tab)
2. **Stop AI Service** - Press `Ctrl+C` in the terminal/command prompt
3. **Stop XAMPP** - Click "Stop" for Apache and MySQL in XAMPP Control Panel

---

## 🔧 Troubleshooting

### XAMPP won't start?
- **Port 80 busy**: Another program is using port 80 (Skype, IIS, etc.)
  - Solution: Close the other program or change Apache port in XAMPP config
- **MySQL won't start**: Port 3306 is busy
  - Solution: Stop other MySQL instances

### AI Service won't start?
- **Port 5000 busy**: Another program is using port 5000
  - Solution: Close the other program or change port in `ml-model/app.py`
- **Python not found**: Python not in PATH
  - Solution: Reinstall Python with "Add to PATH" option checked

### Dashboard not loading?
1. Check XAMPP Apache is running (green)
2. Check URL is correct: `http://localhost/netpulse/frontend/index.html`
3. Check browser console for errors (F12)

### AI features not working?
1. Check AI service is running (terminal should show Flask running)
2. Test: Open `http://localhost:5000/health` in browser
3. Should show: `{"status": "healthy"}`

---

## 📝 Quick Reference

| Service | How to Start | How to Check |
|---------|-------------|--------------|
| **Apache** | XAMPP Control Panel → Start Apache | Green "Running" in XAMPP |
| **MySQL** | XAMPP Control Panel → Start MySQL | Green "Running" in XAMPP |
| **AI Service** | `python ml-model/app.py` | Terminal shows "Running on http://localhost:5000" |
| **Dashboard** | Open browser → `http://localhost/netpulse/frontend/index.html` | Dashboard loads with charts |

---

## 💡 Pro Tips

### Keep AI Service Running
Leave the terminal/command prompt window open while using NetPulse. Don't close it!

### Bookmark the Dashboard
Save this URL in your browser bookmarks:
```
http://localhost/netpulse/frontend/index.html
```

### Auto-start XAMPP (Optional)
In XAMPP Control Panel:
- Click "Config" (top right)
- Check "Apache" and "MySQL" under "Autostart of modules"
- XAMPP will start these automatically when you open it

### Create Desktop Shortcuts

**Windows - Create Batch File:**
Create `Start_NetPulse.bat` on your desktop:
```batch
@echo off
echo Starting XAMPP services...
start "" "C:\xampp\xampp-control.exe"
timeout /t 5
echo Starting AI Service...
start cmd /k "cd C:\xampp\htdocs\netpulse\ml-model && python app.py"
timeout /t 3
echo Opening Dashboard...
start http://localhost/netpulse/frontend/index.html
```

Double-click this file to start everything at once!

---

## 🆘 Need More Help?

- Check [README.md](README.md) for full documentation
- Check [AI_SETUP_GUIDE.md](AI_SETUP_GUIDE.md) for AI setup
- Run `test_setup.php` to verify installation
- Check [COMMANDS_CHEATSHEET.txt](COMMANDS_CHEATSHEET.txt) for quick commands

---

**Remember: You need both XAMPP (Apache + MySQL) AND the AI Service running for full functionality!**
