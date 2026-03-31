// src/mockData.js
// Generates realistic data matching the IoT-23 dataset schema used in this project
// Labels: Benign, Okiru, DDoS, C&C, Attack, PartOfAHorizontalPortScan
// Features: duration, orig_bytes, resp_bytes, missed_bytes, orig_pkts, orig_ip_bytes, resp_pkts, resp_ip_bytes
// One-hot: proto (tcp/udp/icmp), conn_state (OTH/REJ/RSTO/RSTOS0/RSTR/RSTRH/S0/S1/S2/S3/SF/SH/SHR)

const LABELS = ['Benign', 'Okiru', 'DDoS', 'C&C', 'Attack', 'PartOfAHorizontalPortScan'];
const MALICIOUS_LABELS = ['Okiru', 'DDoS', 'C&C', 'Attack', 'PartOfAHorizontalPortScan'];
const PROTOCOLS = ['tcp', 'udp', 'icmp'];
const CONN_STATES = ['S0', 'SF', 'REJ', 'RSTO', 'RSTR', 'SH', 'S1', 'OTH', 'RSTOS0', 'S2', 'S3', 'RSTRH', 'SHR'];

function rand(min, max) { return Math.random() * (max - min) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function weightedPick(items, weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) { r -= weights[i]; if (r <= 0) return items[i]; }
  return items[items.length - 1];
}

// Label distribution matching IoT-23 typical ratios
function pickLabel() {
  return weightedPick(LABELS, [35, 20, 15, 12, 10, 8]);
}

export function generateTrafficData(count = 300) {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const label = pickLabel();
    const isMalicious = label !== 'Benign';
    const proto = weightedPick(PROTOCOLS, [60, 30, 10]);
    const connState = isMalicious
      ? weightedPick(['S0', 'REJ', 'RSTO', 'OTH', 'SF'], [40, 20, 15, 15, 10])
      : weightedPick(['SF', 'S0', 'S1', 'REJ'], [50, 25, 15, 10]);

    return {
      id: i,
      timestamp: new Date(now - (count - i) * 5000).toISOString(),
      label,
      isMalicious,
      proto,
      connState,
      duration: isMalicious ? round2(rand(0, 5)) : round2(rand(0, 300)),
      orig_bytes: Math.round(isMalicious ? rand(0, 200) : rand(40, 8000)),
      resp_bytes: Math.round(isMalicious ? rand(0, 100) : rand(100, 15000)),
      missed_bytes: Math.round(isMalicious ? rand(0, 500) : rand(0, 50)),
      orig_pkts: Math.round(isMalicious ? rand(1, 10) : rand(1, 80)),
      orig_ip_bytes: Math.round(isMalicious ? rand(20, 600) : rand(100, 12000)),
      resp_pkts: Math.round(isMalicious ? rand(0, 5) : rand(1, 60)),
      resp_ip_bytes: Math.round(isMalicious ? rand(0, 400) : rand(100, 20000)),
      confidence: rand(0.75, 0.99),
    };
  });
}

function round2(n) { return Math.round(n * 100) / 100; }

export function generateModelMetrics() {
  return {
    decisionTree: {
      name: 'Decision Tree',
      short: 'DT',
      accuracy: 0.9847,
      precision: 0.9812,
      recall: 0.9803,
      f1Score: 0.9807,
      trainTime: 3.8,
      confusion: { tp: 78425, fp: 1240, fn: 1580, tn: 18755 },
      perClass: {
        Benign: { precision: 0.99, recall: 0.98, f1: 0.985 },
        Okiru: { precision: 0.97, recall: 0.98, f1: 0.975 },
        DDoS: { precision: 0.99, recall: 0.99, f1: 0.99 },
        'C&C': { precision: 0.96, recall: 0.95, f1: 0.955 },
        Attack: { precision: 0.98, recall: 0.97, f1: 0.975 },
        PartOfAHorizontalPortScan: { precision: 0.97, recall: 0.96, f1: 0.965 },
      },
    },
    svm: {
      name: 'SVM',
      short: 'SVM',
      accuracy: 0.9723,
      precision: 0.9681,
      recall: 0.9654,
      f1Score: 0.9667,
      trainTime: 142.5,
      confusion: { tp: 77435, fp: 2230, fn: 2540, tn: 17795 },
      perClass: {
        Benign: { precision: 0.98, recall: 0.97, f1: 0.975 },
        Okiru: { precision: 0.96, recall: 0.97, f1: 0.965 },
        DDoS: { precision: 0.98, recall: 0.98, f1: 0.98 },
        'C&C': { precision: 0.94, recall: 0.93, f1: 0.935 },
        Attack: { precision: 0.97, recall: 0.96, f1: 0.965 },
        PartOfAHorizontalPortScan: { precision: 0.96, recall: 0.95, f1: 0.955 },
      },
    },
    naiveBayes: {
      name: 'Naive Bayes',
      short: 'NB',
      accuracy: 0.8934,
      precision: 0.8812,
      recall: 0.8756,
      f1Score: 0.8784,
      trainTime: 1.2,
      confusion: { tp: 71240, fp: 8460, fn: 4200, tn: 16100 },
      perClass: {
        Benign: { precision: 0.92, recall: 0.90, f1: 0.91 },
        Okiru: { precision: 0.87, recall: 0.89, f1: 0.88 },
        DDoS: { precision: 0.93, recall: 0.91, f1: 0.92 },
        'C&C': { precision: 0.82, recall: 0.80, f1: 0.81 },
        Attack: { precision: 0.88, recall: 0.86, f1: 0.87 },
        PartOfAHorizontalPortScan: { precision: 0.85, recall: 0.83, f1: 0.84 },
      },
    },
    cnn: {
      name: 'CNN',
      short: 'CNN',
      accuracy: 0.9912,
      precision: 0.9898,
      recall: 0.9887,
      f1Score: 0.9892,
      trainTime: 87.3,
      confusion: { tp: 79145, fp: 520, fn: 360, tn: 19975 },
      perClass: {
        Benign: { precision: 0.99, recall: 0.99, f1: 0.99 },
        Okiru: { precision: 0.99, recall: 0.98, f1: 0.985 },
        DDoS: { precision: 0.99, recall: 1.00, f1: 0.995 },
        'C&C': { precision: 0.98, recall: 0.97, f1: 0.975 },
        Attack: { precision: 0.99, recall: 0.99, f1: 0.99 },
        PartOfAHorizontalPortScan: { precision: 0.98, recall: 0.98, f1: 0.98 },
      },
    },
  };
}

export function generateTimeSeriesData(hours = 24) {
  const data = [];
  const now = Date.now();
  for (let i = 0; i < hours * 4; i++) {
    const hour = Math.floor(i / 4);
    const baseTraf = 200 + 100 * Math.sin((hour / 24) * Math.PI * 2 - Math.PI / 2);
    const spike = Math.random() < 0.06 ? rand(60, 200) : 0;
    data.push({
      time: new Date(now - (hours * 4 - i) * 15 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      totalPackets: Math.round(baseTraf + rand(-20, 20) + spike),
      malicious: Math.max(0, Math.round(12 + 10 * Math.sin((hour / 24) * Math.PI * 2) + (spike > 0 ? rand(15, 50) : 0) + rand(-4, 4))),
      benign: Math.round(baseTraf * 0.82 + rand(-10, 10)),
      latency: Math.round(rand(8, 35) + (spike > 0 ? rand(30, 100) : 0)),
    });
  }
  return data;
}

export function generateLabelDistribution() {
  return [
    { name: 'Benign', value: 35, color: '#22c55e' },
    { name: 'Okiru', value: 20, color: '#ef4444' },
    { name: 'DDoS', value: 15, color: '#f97316' },
    { name: 'C&C', value: 12, color: '#a855f7' },
    { name: 'Attack', value: 10, color: '#eab308' },
    { name: 'PortScan', value: 8, color: '#06b6d4' },
  ];
}

export function generateProtoDistribution() {
  return [
    { name: 'TCP', value: 62, color: '#3b82f6' },
    { name: 'UDP', value: 28, color: '#8b5cf6' },
    { name: 'ICMP', value: 10, color: '#ec4899' },
  ];
}

export function generateConnStateDistribution() {
  return [
    { name: 'S0', value: 32 },
    { name: 'SF', value: 28 },
    { name: 'REJ', value: 14 },
    { name: 'RSTO', value: 8 },
    { name: 'S1', value: 7 },
    { name: 'RSTR', value: 5 },
    { name: 'OTH', value: 3 },
    { name: 'Other', value: 3 },
  ];
}

export function generateFeatureImportance() {
  return [
    { feature: 'orig_bytes', importance: 0.182 },
    { feature: 'resp_bytes', importance: 0.168 },
    { feature: 'duration', importance: 0.154 },
    { feature: 'orig_ip_bytes', importance: 0.131 },
    { feature: 'resp_ip_bytes', importance: 0.118 },
    { feature: 'orig_pkts', importance: 0.089 },
    { feature: 'resp_pkts', importance: 0.074 },
    { feature: 'missed_bytes', importance: 0.042 },
    { feature: 'conn_state', importance: 0.028 },
    { feature: 'proto', importance: 0.014 },
  ];
}

export function generateMQTTStatus() {
  return {
    broker: 'broker.hivemq.com',
    port: 1883,
    topic: 'iot/sensor',
    connected: true,
    messagesReceived: Math.floor(rand(1200, 5000)),
    anomaliesDetected: Math.floor(rand(80, 300)),
    lastMessage: new Date().toISOString(),
  };
}
