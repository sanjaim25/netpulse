# NetPulse - AI-Powered Network Monitoring Dashboard


---

## 🚀 Features

### Real-Time Monitoring
- **Live Dashboard** - Auto-updates every second with real-time network metrics
- **Interactive Charts** - Bandwidth usage and traffic distribution with smooth animations
- **KPI Cards** - Latency, bandwidth, and packet loss with trend indicators
- **Live Indicator** - Visual status with pause/resume controls

### AI-Powered Intelligence
- **Machine Learning** - Random Forest classifier for network congestion prediction
- **Smart Suggestions** - AI-generated optimization recommendations with priority levels
- **Dynamic Alerts** - Automatic alert generation based on traffic thresholds
- **Predictive Analysis** - Real-time ML predictions for network performance

### Traffic Analysis
- **Detailed Logs** - Comprehensive traffic records with status badges
- **Advanced Search** - Filter by node, status, or timestamp
- **Quick Samples** - One-click search for common queries
- **Status Indicators** - Color-coded badges (Normal/Warning/Critical)

### Reports & Export
- **CSV Export** - Download complete traffic data
- **Performance Summary** - 24-hour overview with key metrics
- **Print Support** - Professional print-ready reports
- **PDF Export** - Generate formatted PDF reports

### Modern UI/UX
- **Dark Theme** - Sleek, modern interface optimized for long sessions
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Smooth Animations** - Polished transitions and hover effects
- **Intuitive Navigation** - Easy-to-use sidebar with visual indicators

---

## 📸 Demo

### Dashboard
Real-time monitoring with live charts and KPI metrics

### AI Optimization
Machine learning-powered suggestions with priority badges

### Traffic Analysis
Detailed logs with search, filter, and status indicators

### Alerts
Dynamic alerts based on network conditions

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+), Chart.js |
| **Backend** | PHP 7.4+, RESTful API |
| **Database** | MySQL 5.7+ |
| **AI/ML** | Python 3.8+, Flask, Scikit-learn, NumPy |
| **Real-time** | AJAX, Fetch API, setInterval |

---

## 📦 Installation

### Prerequisites

- **XAMPP** (or Apache + PHP + MySQL)
- **Python 3.8+** with pip
- **Modern Browser** (Chrome, Firefox, Edge)

### Quick Start (5 Minutes)

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/netpulse.git
cd netpulse

# 2. Install Python dependencies
cd ml-model
pip install -r requirements.txt

# 3. Train the AI model
python train.py

# 4. Start the AI service
python app.py
# AI service runs on http://localhost:5000

# 5. Setup database
# - Start XAMPP (Apache + MySQL)
# - Open phpMyAdmin: http://localhost/phpmyadmin
# - Create database: network_monitor
# - Import: database/schema.sql

# 6. Move to web server
# Copy project to: C:\xampp\htdocs\netpulse\

# 7. Verify setup
# Open: http://localhost/netpulse/test_setup.php

# 8. Launch application
# Open: http://localhost/netpulse/frontend/index.html
```

### Detailed Setup

#### 1. Database Configuration

```sql
-- Create database
CREATE DATABASE network_monitor;

-- Import schema
mysql -u root -p network_monitor < database/schema.sql
```

Edit `backend/db.php` if needed:
```php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "network_monitor";
```

#### 2. AI Model Training

```bash
cd ml-model

# Install dependencies
pip install numpy pandas scikit-learn joblib flask flask-cors

# Train the model
python train.py
# Output: Model trained successfully! Accuracy: 95.5%
# Creates: model.pkl

# Start AI service
python app.py
# Flask API running on http://localhost:5000
```

#### 3. Web Server Setup

**Windows (XAMPP):**
```bash
# Copy project to htdocs
xcopy /E /I netpulse C:\xampp\htdocs\netpulse

# Start XAMPP Control Panel
# Start Apache and MySQL
```

**Linux/Mac:**
```bash
# Copy to web root
sudo cp -r netpulse /var/www/html/

# Start services
sudo systemctl start apache2
sudo systemctl start mysql
```

#### 4. Verification

Open `http://localhost/netpulse/test_setup.php` and ensure all checks pass:
- ✅ PHP version
- ✅ MySQL connection
- ✅ Database tables
- ✅ AI service connection
- ✅ File permissions

---

## 🎯 Usage

### Daily Startup (After Closing Project)

**Quick 3-Step Process:**

1. **Start XAMPP** - Open XAMPP Control Panel, start Apache and MySQL
2. **Start AI Service** - Run `python ml-model/app.py` (or double-click `START_NETPULSE.bat`)
3. **Open Browser** - Go to `http://localhost/netpulse/frontend/index.html`

**Even Easier - Use Startup Script:**
```bash
# Windows: Double-click this file
START_NETPULSE.bat

# It will:
# - Open XAMPP Control Panel
# - Start AI Service in new window
# - Open dashboard in browser
```

📖 **See [DAILY_STARTUP.md](DAILY_STARTUP.md) for detailed daily startup guide**

### Starting the Application

1. **Start XAMPP** - Launch Apache and MySQL
2. **Start AI Service** - Run `python ml-model/app.py`
3. **Open Browser** - Navigate to `http://localhost/netpulse/frontend/index.html`

### Dashboard Navigation

- **Dashboard** - Real-time overview with KPIs and charts
- **Traffic Analysis** - Detailed traffic logs with search/filter
- **Alerts** - Network alerts with severity levels
- **AI Optimization** - Generate ML-powered suggestions
- **Reports** - Export data and generate summaries

### AI Optimization Workflow

1. Navigate to **AI Optimization** page
2. Click **"Generate Suggestions"** button
3. AI analyzes recent traffic data (last 20 records)
4. ML model predicts congestion levels
5. Intelligent suggestions displayed with priority badges
6. Review recommendations and take action

### Live Mode Controls

- **Live Indicator** - Shows real-time status (green = active)
- **Pause Button** - Temporarily stop auto-refresh
- **Sync Button** - Manually refresh data (appears when paused)
- **Time Display** - Shows last update timestamp

### Search & Filter

**Traffic Analysis:**
- Type in search box to filter by node, status, or timestamp
- Use quick samples: "Node-1", "Critical", "Warning"
- Apply dropdown filters for status and node
- Click "Clear filters" to reset

---

## 📁 Project Structure

```
netpulse/
├── frontend/
│   ├── index.html          # Main application UI
│   ├── style.css           # Styling and animations
│   ├── script.js           # Frontend logic and API calls
│   └── netpulse.png        # Logo/favicon
├── backend/
│   ├── api.php             # RESTful API endpoints
│   ├── db.php              # Database connection
│   └── index.php           # Entry point
├── ml-model/
│   ├── app.py              # Flask AI API server
│   ├── train.py            # Model training script
│   ├── predict.py          # Prediction utilities
│   ├── model.pkl           # Trained ML model
│   ├── requirements.txt    # Python dependencies
│   ├── start_ai_service.bat   # Windows startup script
│   └── start_ai_service.sh    # Linux/Mac startup script
├── database/
│   ├── schema.sql          # Database schema
│   └── update_schema.sql   # Schema updates
├── test_setup.php          # Installation verification
├── setup_optimizations.php # Database setup helper
├── README.md               # This file
├── AI_SETUP_GUIDE.md       # AI setup documentation
├── START_HERE.md           # Quick start guide
├── RUN_COMMANDS.md         # Command reference
└── COMMANDS_CHEATSHEET.txt # Quick command reference
```

---

---


