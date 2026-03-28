import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import pickle

# Generate synthetic training data
np.random.seed(42)
n_samples = 1000

bandwidth = np.random.uniform(40, 100, n_samples)
latency = np.random.uniform(10, 100, n_samples)
packet_loss = np.random.uniform(0, 5, n_samples)

# Create labels based on thresholds
labels = []
for b, l, p in zip(bandwidth, latency, packet_loss):
    if b > 85 or l > 75 or p > 3:
        labels.append('high')
    elif b > 70 or l > 50 or p > 2:
        labels.append('medium')
    else:
        labels.append('low')

X = np.column_stack([bandwidth, latency, packet_loss])
y = np.array(labels)

# Train model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save model
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)

print(f"Model trained with accuracy: {model.score(X_test, y_test):.2f}")
print("Model saved as model.pkl")
