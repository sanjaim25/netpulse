"""
Flask API for AI-Powered Network Optimization
Provides real-time ML predictions for network optimization
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for PHP requests

# Load the trained model
script_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(script_dir, 'model.pkl')

try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    print("✅ Model loaded successfully")
except FileNotFoundError:
    print("❌ Model not found. Please run train.py first.")
    model = None


def generate_suggestion(bandwidth, latency, packet_loss, congestion_level):
    """
    Generate intelligent suggestions based on network metrics and AI prediction
    """
    suggestions = []
    
    # Analyze packet loss
    if packet_loss > 3:
        suggestions.append({
            'type': 'Packet Loss Mitigation',
            'message': f'Critical packet loss detected ({packet_loss:.2f}%). Recommendation: Check network hardware, implement redundant paths, and verify cable integrity.',
            'priority': 'critical',
            'metric': 'packet_loss',
            'value': packet_loss
        })
    elif packet_loss > 1.5:
        suggestions.append({
            'type': 'Packet Loss Warning',
            'message': f'Elevated packet loss ({packet_loss:.2f}%). Recommendation: Monitor network quality and consider QoS policies.',
            'priority': 'high',
            'metric': 'packet_loss',
            'value': packet_loss
        })
    
    # Analyze latency
    if latency > 80:
        suggestions.append({
            'type': 'Latency Optimization',
            'message': f'High latency detected ({latency:.2f}ms). Recommendation: Enable traffic compression, optimize routing paths, and consider CDN implementation.',
            'priority': 'critical',
            'metric': 'latency',
            'value': latency
        })
    elif latency > 50:
        suggestions.append({
            'type': 'Latency Warning',
            'message': f'Moderate latency ({latency:.2f}ms). Recommendation: Review routing configuration and monitor for degradation.',
            'priority': 'high',
            'metric': 'latency',
            'value': latency
        })
    
    # Analyze bandwidth
    if bandwidth > 90:
        suggestions.append({
            'type': 'Bandwidth Management',
            'message': f'Network approaching capacity ({bandwidth:.2f} Mbps). Recommendation: Implement load balancing, upgrade bandwidth, or implement traffic shaping.',
            'priority': 'critical',
            'metric': 'bandwidth',
            'value': bandwidth
        })
    elif bandwidth > 75:
        suggestions.append({
            'type': 'Bandwidth Warning',
            'message': f'High bandwidth usage ({bandwidth:.2f} Mbps). Recommendation: Monitor usage patterns and plan for capacity expansion.',
            'priority': 'medium',
            'metric': 'bandwidth',
            'value': bandwidth
        })
    
    # AI-based congestion analysis
    if congestion_level == 'high':
        suggestions.append({
            'type': 'AI Congestion Alert',
            'message': f'AI Model predicts HIGH congestion risk. Combined metrics indicate network stress. Recommendation: Immediate load redistribution and traffic prioritization required.',
            'priority': 'critical',
            'metric': 'ai_prediction',
            'value': congestion_level
        })
    elif congestion_level == 'medium':
        suggestions.append({
            'type': 'AI Congestion Warning',
            'message': f'AI Model predicts MEDIUM congestion risk. Network showing signs of stress. Recommendation: Proactive monitoring and optimization recommended.',
            'priority': 'high',
            'metric': 'ai_prediction',
            'value': congestion_level
        })
    
    # If no issues, provide positive feedback
    if not suggestions:
        suggestions.append({
            'type': 'System Health',
            'message': f'AI Analysis: Network performance is optimal. All metrics within normal ranges. Congestion level: {congestion_level.upper()}.',
            'priority': 'low',
            'metric': 'overall',
            'value': 'optimal'
        })
    
    return suggestions


@app.route('/predict', methods=['POST'])
def predict():
    """
    Main prediction endpoint
    Accepts network metrics and returns AI-powered suggestions
    """
    try:
        # Check if model is loaded
        if model is None:
            return jsonify({
                'error': 'Model not loaded. Please run train.py first.',
                'status': 'error'
            }), 500
        
        # Get input data
        data = request.get_json()
        
        if not data:
            return jsonify({
                'error': 'No data provided',
                'status': 'error'
            }), 400
        
        # Extract metrics
        bandwidth = float(data.get('bandwidth', 0))
        latency = float(data.get('latency', 0))
        packet_loss = float(data.get('packet_loss', 0))
        
        # Validate input
        if bandwidth <= 0 or latency <= 0:
            return jsonify({
                'error': 'Invalid input values',
                'status': 'error'
            }), 400
        
        # Make AI prediction
        X = np.array([[bandwidth, latency, packet_loss]])
        congestion_level = model.predict(X)[0]
        prediction_proba = model.predict_proba(X)[0]
        
        # Get class probabilities
        classes = model.classes_
        probabilities = {cls: float(prob) for cls, prob in zip(classes, prediction_proba)}
        
        # Generate intelligent suggestions
        suggestions = generate_suggestion(bandwidth, latency, packet_loss, congestion_level)
        
        # Return response
        response = {
            'status': 'success',
            'congestion_level': congestion_level,
            'probabilities': probabilities,
            'suggestions': suggestions,
            'input': {
                'bandwidth': bandwidth,
                'latency': latency,
                'packet_loss': packet_loss
            }
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


@app.route('/health', methods=['GET'])
def health():
    """
    Health check endpoint
    """
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'version': '1.0'
    }), 200


@app.route('/batch-predict', methods=['POST'])
def batch_predict():
    """
    Batch prediction endpoint for multiple records
    """
    try:
        if model is None:
            return jsonify({
                'error': 'Model not loaded',
                'status': 'error'
            }), 500
        
        data = request.get_json()
        records = data.get('records', [])
        
        if not records:
            return jsonify({
                'error': 'No records provided',
                'status': 'error'
            }), 400
        
        results = []
        
        for record in records:
            bandwidth = float(record.get('bandwidth', 0))
            latency = float(record.get('latency', 0))
            packet_loss = float(record.get('packet_loss', 0))
            
            X = np.array([[bandwidth, latency, packet_loss]])
            congestion_level = model.predict(X)[0]
            
            results.append({
                'input': record,
                'congestion_level': congestion_level
            })
        
        return jsonify({
            'status': 'success',
            'results': results,
            'count': len(results)
        }), 200
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'status': 'error'
        }), 500


if __name__ == '__main__':
    print("🚀 Starting AI Network Optimization API...")
    print("📊 Model status:", "Loaded ✅" if model else "Not loaded ❌")
    print("🌐 API running on http://localhost:5000")
    print("\nEndpoints:")
    print("  POST /predict - Get AI predictions")
    print("  POST /batch-predict - Batch predictions")
    print("  GET  /health - Health check")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
