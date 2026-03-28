@echo off
echo ========================================
echo   AI Network Optimization Service
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from python.org
    pause
    exit /b 1
)

echo [1/3] Checking dependencies...
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing dependencies...
    pip install -r requirements.txt
) else (
    echo Dependencies OK
)

echo.
echo [2/3] Checking ML model...
if not exist "model.pkl" (
    echo Model not found. Training new model...
    python train.py
) else (
    echo Model found: model.pkl
)

echo.
echo [3/3] Starting AI API service...
echo.
echo ========================================
echo   AI Service Running
echo   URL: http://localhost:5000
echo   Press Ctrl+C to stop
echo ========================================
echo.

python app.py

pause
