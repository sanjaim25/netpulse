import sys
import pickle
import numpy as np
import os

# Get script directory
script_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(script_dir, 'model.pkl')

# Load model
try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
except FileNotFoundError:
    print('medium')
    sys.exit(0)

# Get input parameters
if len(sys.argv) < 4:
    print('medium')
    sys.exit(0)

bandwidth = float(sys.argv[1])
latency = float(sys.argv[2])
packet_loss = float(sys.argv[3])

# Make prediction
X = np.array([[bandwidth, latency, packet_loss]])
prediction = model.predict(X)[0]

print(prediction)
