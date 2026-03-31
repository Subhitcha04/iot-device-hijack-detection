import React from 'react';

export default function MQTTPanel({ status }) {
  if (!status) return null;
  return (
    <div className="card mqtt-panel">
      <div className="card__head">
        <h3>MQTT Broker</h3>
        <span className={`badge ${status.connected ? 'badge--ok' : 'badge--err'}`}>
          {status.connected ? '● Connected' : '○ Disconnected'}
        </span>
      </div>
      <div className="mqtt-grid">
        <div className="mqtt-item">
          <span className="mqtt-label">Broker</span>
          <span className="mqtt-value">{status.broker}</span>
        </div>
        <div className="mqtt-item">
          <span className="mqtt-label">Port</span>
          <span className="mqtt-value">{status.port}</span>
        </div>
        <div className="mqtt-item">
          <span className="mqtt-label">Topic</span>
          <span className="mqtt-value mono">{status.topic}</span>
        </div>
        <div className="mqtt-item">
          <span className="mqtt-label">Messages Rx</span>
          <span className="mqtt-value">{status.messagesReceived.toLocaleString()}</span>
        </div>
        <div className="mqtt-item">
          <span className="mqtt-label">Anomalies</span>
          <span className="mqtt-value" style={{ color: '#ef4444' }}>{status.anomaliesDetected}</span>
        </div>
        <div className="mqtt-item">
          <span className="mqtt-label">Last Message</span>
          <span className="mqtt-value mono">{new Date(status.lastMessage).toLocaleTimeString()}</span>
        </div>
      </div>
      <div className="mqtt-arch">
        <div className="mqtt-node">
          <div className="mqtt-node__icon">📡</div>
          <div className="mqtt-node__text">IoT Device<br/><small>mqtt_publisher.py</small></div>
        </div>
        <div className="mqtt-arrow">→ MQTT →</div>
        <div className="mqtt-node">
          <div className="mqtt-node__icon">🔀</div>
          <div className="mqtt-node__text">HiveMQ Broker<br/><small>:1883</small></div>
        </div>
        <div className="mqtt-arrow">→ Sub →</div>
        <div className="mqtt-node">
          <div className="mqtt-node__icon">🧠</div>
          <div className="mqtt-node__text">SVM Classifier<br/><small>svm_mqtt_subscriber.py</small></div>
        </div>
        <div className="mqtt-arrow">→</div>
        <div className="mqtt-node">
          <div className="mqtt-node__icon">🗄️</div>
          <div className="mqtt-node__text">MongoDB<br/><small>iot_database</small></div>
        </div>
      </div>
    </div>
  );
}
