# NetPulse - AI-Powered Network Monitoring Dashboard

<div align="center">

![NetPulse](frontend/netpulse.png)

**Real-time network monitoring with AI-powered optimization and intelligent analytics**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PHP](https://img.shields.io/badge/PHP-7.4+-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![Python](https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![MySQL](https://img.shields.io/badge/MySQL-5.7+-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Documentation](#documentation)

</div>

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

## 🔌 API Reference

### Backend Endpoints (PHP)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api.php?action=getKPIs` | GET | Fetch average KPI metrics |
| `/api.php?action=getRecentTraffic` | GET | Get last 10 traffic records |
| `/api.php?action=getTrafficByNode` | GET | Traffic aggregated by node |
| `/api.php?action=getTrafficData` | GET | All traffic records (limit 50) |
| `/api.php?action=getAlerts` | GET | Fetch active alerts |
| `/api.php?action=getOptimizations` | GET | Get AI suggestions |
| `/api.php?action=addTrafficData` | POST | Add new traffic data |
| `/api.php?action=generateOptimizations` | POST | Generate AI suggestions |

### AI Service Endpoints (Python/Flask)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/predict` | POST | Get AI prediction for traffic data |
| `/batch-predict` | POST | Batch predictions |
| `/health` | GET | Health check |

**Example Request:**
```bash
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"bandwidth": 85.5, "latency": 45.2, "packet_loss": 1.8}'
```

**Example Response:**
```json
{
  "congestion_level": "medium",
  "suggestions": [
    {
      "type": "Load Balancing",
      "message": "Consider redistributing traffic to reduce congestion",
      "priority": "high"
    }
  ]
}
```

---

## 🧠 AI Model Details

### Training Data
- **Features**: Bandwidth, Latency, Packet Loss, Active Connections
- **Labels**: Congestion levels (low, medium, high, critical)
- **Samples**: 1000+ synthetic records
- **Algorithm**: Random Forest Classifier

### Model Performance
- **Accuracy**: ~95%
- **Training Time**: < 5 seconds
- **Prediction Time**: < 10ms per request

### Retraining
```bash
cd ml-model
python train.py
# Model saved as model.pkl
```

---

## 🐛 Troubleshooting

### Common Issues

**Charts not loading**
```
Solution: Check Chart.js CDN is accessible
Verify: Browser console for errors
```

**Database connection failed**
```
Solution: Verify MySQL is running
Check: backend/db.php credentials
Test: http://localhost/phpmyadmin
```

**AI service not responding**
```
Solution: Start AI service
Command: python ml-model/app.py
Test: http://localhost:5000/health
```

**"Failed to generate optimizations"**
```
Solution: Run setup script
Open: http://localhost/netpulse/setup_optimizations.php
```

**Alerts not updating**
```
Solution: Check live mode is active
Verify: Green "LIVE" indicator in header
Check: Browser console for errors
```

### Performance Optimization

**High CPU usage:**
- Increase refresh interval in `script.js` (line ~450)
- Change from 1000ms to 2000ms or 3000ms

**Slow chart rendering:**
- Reduce data points in `loadBandwidthChart()` (line ~320)
- Limit to 20 instead of 30 points

---

## 📚 Documentation

- **[README.md](README.md)** - Complete project documentation (this file)
- **[START_HERE.md](START_HERE.md)** - Quick start guide for beginners
- **[AI_SETUP_GUIDE.md](AI_SETUP_GUIDE.md)** - Detailed AI/ML setup instructions
- **[RUN_COMMANDS.md](RUN_COMMANDS.md)** - All commands and setup steps
- **[COMMANDS_CHEATSHEET.txt](COMMANDS_CHEATSHEET.txt)** - Quick command reference

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Getting Started

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Areas for Contribution

- 🎨 UI/UX improvements
- 🤖 Additional ML models (LSTM, Neural Networks)
- 📊 New chart types and visualizations
- 🔔 Enhanced alert system
- 📱 Mobile app development
- 🐳 Docker containerization
- 🧪 Unit and integration tests
- 📖 Documentation improvements

### Code Style

- **PHP**: PSR-12 coding standard
- **JavaScript**: ES6+ with consistent formatting
- **Python**: PEP 8 style guide
- **CSS**: BEM methodology

---

## 🗺️ Roadmap

### Version 2.0 (Planned)
- [ ] WebSocket support for instant updates
- [ ] Real-time push notifications
- [ ] Email alert system
- [ ] Custom alert thresholds
- [ ] Multi-user authentication

### Version 3.0 (Future)
- [ ] Historical data playback
- [ ] Advanced ML models (LSTM, Neural Networks)
- [ ] Integration with Prometheus/Grafana
- [ ] Mobile responsive improvements
- [ ] Dark/Light theme toggle
- [ ] Multi-language support

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 NetPulse

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🙏 Acknowledgments

- **[Chart.js](https://www.chartjs.org/)** - Beautiful, responsive charts
- **[Scikit-learn](https://scikit-learn.org/)** - Machine learning library
- **[Flask](https://flask.palletsprojects.com/)** - Python web framework
- **[Font Awesome](https://fontawesome.com/)** - Icon library
- **[Google Fonts](https://fonts.google.com/)** - Typography

---

## 📞 Support

Need help? Here's how to get support:

- 📖 Check the [documentation](#documentation)
- 🐛 [Open an issue](https://github.com/yourusername/netpulse/issues)
- 💬 [Start a discussion](https://github.com/yourusername/netpulse/discussions)
- 📧 Email: support@netpulse.dev

---

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

---

<div align="center">

**Made with ❤️ for network administrators and DevOps engineers**

[⬆ Back to Top](#netpulse---ai-powered-network-monitoring-dashboard)

</div>
