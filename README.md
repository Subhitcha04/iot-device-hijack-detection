# IoT Device Hijack Detection System

A full-stack IoT anomaly detection system built on the **IoT-23 dataset** (CTU University) that classifies network traffic into benign and malicious categories using multiple ML models. The system features real-time MQTT-based detection, MongoDB storage, and an enhanced **V2 React dashboard** for monitoring and visualization.

---

## What's New in V2

- **Enhanced React Dashboard** — Dark-themed command center UI with 5 dedicated tabs (Overview, Models, Data Analysis, Live Feed, MQTT & Architecture)
- **Model Comparison Views** — Bar chart, radar chart, and table views for side-by-side comparison of all 4 classifiers
- **Per-Class Performance** — Heatmap table showing precision, recall, and F1 for each attack label per model
- **Confusion Matrix Switcher** — Interactive confusion matrix with model switching (DT / SVM / NB / CNN)
- **Live MQTT Feed** — Real-time animated packet stream showing protocol, connection state, bytes, and classification labels
- **Feature Importance** — Horizontal bar chart ranking the top contributing features
- **MQTT Architecture Panel** — Visual pipeline diagram (IoT Device → HiveMQ → SVM Subscriber → MongoDB) with live broker status
- **Protocol & Connection State Charts** — Distribution analysis of TCP/UDP/ICMP and Zeek connection states
- **Auto-refresh** — Dashboard periodically updates time-series and MQTT status data
- **Demo Mode** — Dashboard works out of the box with realistic mock data; connect to Flask backend by setting `REACT_APP_USE_MOCK=false`

---

## Dataset

**IoT-23** — A labeled dataset of IoT network traffic from the Stratosphere Laboratory, CTU University, Prague. It contains Zeek (Bro) connection logs from 20 malware capture scenarios.

### Labels (6 classes)

| Label | Type |
|-------|------|
| Benign | Normal traffic |
| Okiru | Malware (Okiru botnet) |
| DDoS | Distributed Denial of Service |
| C&C | Command & Control communication |
| Attack | Generic attack traffic |
| PartOfAHorizontalPortScan | Port scanning activity |

### Features Used

**Numeric (8):** `duration`, `orig_bytes`, `resp_bytes`, `missed_bytes`, `orig_pkts`, `orig_ip_bytes`, `resp_pkts`, `resp_ip_bytes`

**One-Hot Encoded:** `proto` (tcp, udp, icmp), `conn_state` (S0, SF, REJ, RSTO, RSTOS0, RSTR, RSTRH, S1, S2, S3, OTH, SH, SHR)

---

## Architecture

```
┌──────────────┐     MQTT      ┌──────────────┐     Subscribe     ┌──────────────┐
│  IoT Device  │ ──────────►   │   HiveMQ     │  ──────────────►  │ SVM MQTT     │
│  Simulator   │   iot/sensor  │   Broker     │                   │ Subscriber   │
│  (Publisher) │               │  :1883       │                   │ (Classifier) │
└──────────────┘               └──────────────┘                   └──────┬───────┘
                                                                         │
                                                                         ▼
┌──────────────┐               ┌──────────────┐                   ┌──────────────┐
│   React V2   │ ◄──── API ──  │    Flask     │ ◄──── Read ─────  │   MongoDB    │
│  Dashboard   │               │   Backend    │                   │ iot_database │
└──────────────┘               └──────────────┘                   └──────────────┘
```

---

## ML Models

| Model | Description | Key Config |
|-------|-------------|------------|
| **Decision Tree** | Fast tree-based classifier | Default sklearn params |
| **SVM** | Support Vector Machine | RBF kernel, C=1.0, cache=1500 |
| **Naive Bayes** | Gaussian Naive Bayes | MinMax normalized input |
| **CNN** | Convolutional Neural Network | Conv2D + Dense layers, TensorFlow/Keras |

---

## Requirements

### Frontend (React Dashboard V2)
- Node.js >= 18.0.0
- react ^18.2.0
- recharts ^2.10.0
- axios ^1.6.0

### Backend (Python)
- Python >= 3.9
- Flask ^2.3.3, flask-cors ^3.1.1
- numpy ^1.26.0, pandas ^2.1.1
- scikit-learn ^1.3.1, tensorflow ^2.15.0
- paho-mqtt ^1.6.1
- matplotlib ^3.7.3, seaborn ^0.13.0

### Database
- MongoDB >= 5.0
- pymongo ^4.6.0, flask-pymongo ^2.3.0, dnspython ^2.4.2

### MQTT Broker
- HiveMQ (public broker: `broker.hivemq.com:1883`)

---

## Project Setup

### 1. Preprocessing

Clean and preprocess the IoT-23 connection logs:

```bash
cd Data_Preprocessing
jupyter notebook "IoT23 - Data Preprocessing.ipynb"
```

This reads 20 capture scenarios, cleans labels, drops unused columns, one-hot encodes proto and conn_state, and outputs `iot23_combined.csv`.

### 2. Model Training

Train all four models from the preprocessed dataset:

```bash
cd Models

# Decision Tree
jupyter notebook "IoT23 - DecisionTrees.ipynb"

# SVM
jupyter notebook "IoT23 - SVM.ipynb"

# Naive Bayes
jupyter notebook "IoT23 - Naive Bayes.ipynb"

# CNN
jupyter notebook "IoT23 - CNN.ipynb"
```

### 3. MQTT Communication

Start the real-time detection pipeline:

```bash
# Terminal 1 — IoT device simulator (publishes sensor data)
cd iot_device
python mqtt_publisher.py

# Terminal 2 — Flask backend
cd backend
python app.py

# Terminal 3 — SVM subscriber (classifies + stores in MongoDB)
cd backend
python svm_mqtt_subscriber.py
```

### 4. Frontend Dashboard (V2)

```bash
cd frontend/iot-anomaly-detection
npm install
npm start
```

Dashboard opens at **http://localhost:3000**

> **Demo Mode:** The dashboard runs with built-in mock data by default. To connect to the Flask backend, create a `.env` file:
> ```
> REACT_APP_USE_MOCK=false
> REACT_APP_API_URL=http://localhost:5000
> ```

---

## Dashboard Tabs

| Tab | Description |
|-----|-------------|
| **Overview** | KPI cards, traffic timeline (benign vs malicious), attack label distribution, latency chart, confusion matrix |
| **Models** | Bar/Radar/Table model comparison, confusion matrix switcher, per-class heatmap, training time chart |
| **Data Analysis** | Protocol distribution, connection state chart, feature importance, dataset statistics |
| **Live Feed** | Animated real-time MQTT packet stream with anomaly highlighting |
| **MQTT & Arch** | Broker connection status, system architecture pipeline, tech stack reference |

---

## File Structure

```
.
├── Data_Preprocessing/
│   └── IoT23 - Data Preprocessing.ipynb   # Data cleaning & feature engineering
├── Models/
│   ├── IoT23 - DecisionTrees.ipynb        # Decision Tree training
│   ├── IoT23 - SVM.ipynb                  # SVM training
│   ├── IoT23 - Naive Bayes.ipynb          # Naive Bayes training
│   └── IoT23 - CNN.ipynb                  # CNN training
├── backend/
│   ├── app.py                             # Flask API server
│   └── svm_mqtt_subscriber.py             # MQTT subscriber + SVM classifier
├── frontend/
│   └── iot-anomaly-detection/             # React V2 Dashboard
│       ├── public/
│       │   └── index.html
│       ├── src/
│       │   ├── components/
│       │   │   ├── StatusCard.js           # KPI stat cards
│       │   │   ├── TrafficTimeline.js      # Benign vs malicious area chart
│       │   │   ├── LabelDistChart.js       # Attack label donut chart
│       │   │   ├── ModelComparison.js      # Bar/Radar/Table model comparison
│       │   │   ├── ConfusionMatrix.js      # Interactive confusion matrix
│       │   │   ├── PerClassTable.js        # Per-class performance heatmap
│       │   │   ├── FeatureImportance.js    # Feature importance bar chart
│       │   │   ├── LatencyChart.js         # Detection latency line chart
│       │   │   ├── LiveFeed.js             # Real-time MQTT packet feed
│       │   │   ├── DistCharts.js           # Protocol & conn state charts
│       │   │   ├── MQTTPanel.js            # MQTT broker status + architecture
│       │   │   └── TrainTimeChart.js       # Training time comparison
│       │   ├── App.js                      # Main app with routing
│       │   ├── App.css                     # Full dashboard stylesheet
│       │   ├── api.js                      # API service (Flask / mock fallback)
│       │   ├── mockData.js                 # IoT-23 mock data generator
│       │   └── index.js                    # React entry point
│       └── package.json
├── iot_device/
│   └── mqtt_publisher.py                  # IoT device MQTT simulator
├── images/                                # EDA plots and model figures
└── README.md
```

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **ML/AI** | scikit-learn, TensorFlow/Keras |
| **Backend** | Python, Flask, Flask-CORS |
| **Messaging** | MQTT (paho-mqtt), HiveMQ Broker |
| **Database** | MongoDB, PyMongo |
| **Frontend** | React 18, Recharts, Axios |
| **Dataset** | IoT-23 (CTU), Zeek connection logs |
| **Visualization** | matplotlib, seaborn (notebooks), Recharts (dashboard) |

---

## License

This project is for academic/educational purposes.
