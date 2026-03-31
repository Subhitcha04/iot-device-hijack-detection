import React, { useState, useEffect, useCallback } from 'react';
import StatusCard from './components/StatusCard';
import TrafficTimeline from './components/TrafficTimeline';
import LabelDistChart from './components/LabelDistChart';
import ModelComparison from './components/ModelComparison';
import ConfusionMatrix from './components/ConfusionMatrix';
import PerClassTable from './components/PerClassTable';
import FeatureImportance from './components/FeatureImportance';
import LiveFeed from './components/LiveFeed';
import LatencyChart from './components/LatencyChart';
import { ProtoChart, ConnStateChart } from './components/DistCharts';
import MQTTPanel from './components/MQTTPanel';
import TrainTimeChart from './components/TrainTimeChart';
import {
  fetchTrafficData, fetchModelMetrics, fetchTimeSeries,
  fetchLabelDist, fetchProtoDist, fetchConnStateDist,
  fetchFeatureImportance, fetchMQTTStatus,
} from './api';
import './App.css';

const NAV = [
  { id: 'overview', label: 'Overview', icon: '◎' },
  { id: 'models', label: 'Models', icon: '⬡' },
  { id: 'data', label: 'Data Analysis', icon: '◈' },
  { id: 'live', label: 'Live Feed', icon: '◉' },
  { id: 'mqtt', label: 'MQTT & Arch', icon: '⇌' },
];

function App() {
  const [tab, setTab] = useState('overview');
  const [traffic, setTraffic] = useState([]);
  const [timeSeries, setTimeSeries] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [labelDist, setLabelDist] = useState([]);
  const [protoDist, setProtoDist] = useState([]);
  const [connDist, setConnDist] = useState([]);
  const [features, setFeatures] = useState([]);
  const [mqttStatus, setMqttStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const [t, ts, m, ld, pd, cd, fi, ms] = await Promise.all([
      fetchTrafficData(300),
      fetchTimeSeries(24),
      fetchModelMetrics(),
      fetchLabelDist(),
      fetchProtoDist(),
      fetchConnStateDist(),
      fetchFeatureImportance(),
      fetchMQTTStatus(),
    ]);
    setTraffic(t); setTimeSeries(ts); setMetrics(m);
    setLabelDist(ld); setProtoDist(pd); setConnDist(cd);
    setFeatures(fi); setMqttStatus(ms);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  // Auto refresh timeseries
  useEffect(() => {
    const iv = setInterval(() => {
      fetchTimeSeries(24).then(setTimeSeries);
      fetchMQTTStatus().then(setMqttStatus);
    }, 30000);
    return () => clearInterval(iv);
  }, []);

  const malCount = traffic.filter((t) => t.isMalicious).length;
  const benCount = traffic.length - malCount;
  const best = metrics ? Object.values(metrics).reduce((a, b) => a.accuracy > b.accuracy ? a : b) : null;

  if (loading) {
    return (
      <div className="loader">
        <div className="loader__ring" />
        <p>Loading IoT-23 Hijack Detection System...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="side">
        <div className="side__brand">
          <div className="brand-icon"><span className="brand-ring" /><span className="brand-core" /></div>
          <div><strong>IoT-23 Shield</strong><span className="side__ver">v2.0</span></div>
        </div>
        <nav className="side__nav">
          {NAV.map((n) => (
            <button key={n.id} className={`side__btn ${tab === n.id ? 'active' : ''}`} onClick={() => setTab(n.id)}>
              <span className="side__icon">{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div className="side__foot">
          <div className="side__mqtt"><span className="pulse-dot" /> MQTT Active</div>
          <div className="side__db">🗄️ MongoDB Connected</div>
          <button className="side__refresh" onClick={load}>↻ Refresh Data</button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1 className="topbar__title">{NAV.find((n) => n.id === tab)?.label}</h1>
            <p className="topbar__sub">IoT Device Hijack Detection — IoT-23 Dataset</p>
          </div>
          <div className="topbar__meta">
            <span>Dataset: <b>IoT-23 (CTU)</b></span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </header>

        <div className="content">
          {tab === 'overview' && (
            <>
              <div className="stats">
                <StatusCard icon="📦" label="Total Flows" value={traffic.length} trend={8} color="#3b82f6" />
                <StatusCard icon="🛡️" label="Benign" value={benCount} sub={`${((benCount / traffic.length) * 100).toFixed(1)}%`} color="#22c55e" />
                <StatusCard icon="🚨" label="Malicious" value={malCount} sub={`${((malCount / traffic.length) * 100).toFixed(1)}%`} trend={-5} color="#ef4444" />
                <StatusCard icon="🏆" label="Best Model" value={best?.name} sub={`${(best?.accuracy * 100).toFixed(2)}%`} color="#a855f7" />
              </div>
              <div className="grid-2">
                <TrafficTimeline data={timeSeries} />
                <LabelDistChart data={labelDist} />
              </div>
              <div className="grid-2">
                <LatencyChart data={timeSeries} />
                {metrics && <ConfusionMatrix metrics={metrics} />}
              </div>
            </>
          )}

          {tab === 'models' && metrics && (
            <>
              <div className="stats">
                {Object.values(metrics).map((m, i) => (
                  <StatusCard key={m.name} icon={['🌳', '📐', '📊', '🧠'][i]} label={m.name}
                    value={`${(m.accuracy * 100).toFixed(2)}%`} sub={`F1: ${(m.f1Score * 100).toFixed(2)}%`}
                    color={['#22c55e', '#3b82f6', '#f97316', '#a855f7'][i]} />
                ))}
              </div>
              <ModelComparison metrics={metrics} />
              <div className="grid-2">
                <ConfusionMatrix metrics={metrics} />
                <TrainTimeChart metrics={metrics} />
              </div>
              <PerClassTable metrics={metrics} />
            </>
          )}

          {tab === 'data' && (
            <>
              <div className="stats">
                <StatusCard icon="📂" label="Dataset" value="IoT-23" sub="CTU University" color="#6366f1" />
                <StatusCard icon="📋" label="Features" value="20+" sub="8 numeric + encoded" color="#8b5cf6" />
                <StatusCard icon="🏷️" label="Labels" value="6 classes" sub="1 benign + 5 attack" color="#ec4899" />
                <StatusCard icon="📊" label="Captures" value="20" sub="100k rows each" color="#06b6d4" />
              </div>
              <div className="grid-2">
                <ProtoChart data={protoDist} />
                <ConnStateChart data={connDist} />
              </div>
              <FeatureImportance data={features} />
              <LabelDistChart data={labelDist} />
            </>
          )}

          {tab === 'live' && (
            <>
              <div className="stats">
                <StatusCard icon="📡" label="Incoming Rate" value="~50 pkt/s" color="#3b82f6" />
                <StatusCard icon="🧠" label="Active Model" value="SVM" sub="via MQTT subscriber" color="#3b82f6" />
                <StatusCard icon="🚨" label="Threats Detected" value={malCount} color="#ef4444" />
                <StatusCard icon="🗄️" label="Stored in DB" value={traffic.length} sub="MongoDB" color="#22c55e" />
              </div>
              <LiveFeed trafficData={traffic} />
            </>
          )}

          {tab === 'mqtt' && (
            <>
              <MQTTPanel status={mqttStatus} />
              <div className="grid-2">
                <div className="card">
                  <div className="card__head"><h3>System Architecture</h3></div>
                  <div className="arch-desc">
                    <div className="arch-step">
                      <span className="arch-num">1</span>
                      <div>
                        <strong>Data Collection</strong>
                        <p>IoT-23 dataset from CTU University — 20 malware capture scenarios with labeled Zeek/Bro connection logs. Features include duration, bytes, packets, protocol, and connection state.</p>
                      </div>
                    </div>
                    <div className="arch-step">
                      <span className="arch-num">2</span>
                      <div>
                        <strong>Preprocessing</strong>
                        <p>Label cleaning (Benign, Okiru, DDoS, C&C, Attack, PortScan), one-hot encoding for proto and conn_state, MinMax normalization, train/test split (80/20).</p>
                      </div>
                    </div>
                    <div className="arch-step">
                      <span className="arch-num">3</span>
                      <div>
                        <strong>Model Training</strong>
                        <p>Four classifiers: Decision Tree, SVM (RBF kernel, C=1.0), Gaussian Naive Bayes, and CNN (Conv2D + Dense layers). Best performer: CNN at 99.12% accuracy.</p>
                      </div>
                    </div>
                    <div className="arch-step">
                      <span className="arch-num">4</span>
                      <div>
                        <strong>Real-time Detection</strong>
                        <p>IoT device simulator publishes sensor data via MQTT to HiveMQ broker. SVM subscriber classifies incoming traffic and stores results in MongoDB (iot_database.sensor_data).</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card__head"><h3>Tech Stack</h3></div>
                  <div className="tech-grid">
                    {[
                      { cat: 'ML Models', items: 'Decision Tree, SVM, Naive Bayes, CNN' },
                      { cat: 'Backend', items: 'Python, Flask, Flask-CORS' },
                      { cat: 'ML Libraries', items: 'scikit-learn, TensorFlow, pandas, numpy' },
                      { cat: 'Messaging', items: 'MQTT (paho-mqtt), HiveMQ Broker' },
                      { cat: 'Database', items: 'MongoDB, PyMongo' },
                      { cat: 'Frontend', items: 'React, Recharts, Axios' },
                      { cat: 'Dataset', items: 'IoT-23 (CTU), Zeek conn.log' },
                      { cat: 'Visualization', items: 'matplotlib, seaborn' },
                    ].map((t) => (
                      <div key={t.cat} className="tech-item">
                        <span className="tech-cat">{t.cat}</span>
                        <span className="tech-val">{t.items}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
