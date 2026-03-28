#!/bin/bash

echo "========================================"
echo "  AI Network Optimization Service"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 is not installed"
    echo "Please install Python 3.8+ from python.org"
    exit 1
fi

echo "[1/3] Checking dependencies..."
if ! python3 -c "import flask" &> /dev/null; then
    echo "Installing dependencies..."
    pip3 install -r requirements.txt
else
    echo "Dependencies OK"
fi

echo ""
echo "[2/3] Checking ML model..."
if [ ! -f "model.pkl" ]; then
    echo "Model not found. Training new model..."
    python3 train.py
else
    echo "Model found: model.pkl"
fi

echo ""
echo "[3/3] Starting AI API service..."
echo ""
echo "========================================"
echo "  AI Service Running"
echo "  URL: http://localhost:5000"
echo "  Press Ctrl+C to stop"
echo "========================================"
echo ""

python3 app.py
