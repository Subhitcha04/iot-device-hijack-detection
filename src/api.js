// src/api.js
// Connects to Flask backend at localhost:5000 or falls back to mock data
import axios from 'axios';
import * as mock from './mockData';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const USE_MOCK = process.env.REACT_APP_USE_MOCK !== 'false';

const api = axios.create({ baseURL: API_BASE, timeout: 5000 });

async function safeFetch(endpoint, fallback) {
  if (USE_MOCK) return fallback();
  try {
    const res = await api.get(endpoint);
    return res.data;
  } catch {
    return fallback();
  }
}

export const fetchTrafficData = (n) => safeFetch('/api/traffic', () => mock.generateTrafficData(n));
export const fetchModelMetrics = () => safeFetch('/api/models', mock.generateModelMetrics);
export const fetchTimeSeries = (h) => safeFetch('/api/timeseries', () => mock.generateTimeSeriesData(h));
export const fetchLabelDist = () => safeFetch('/api/labels', mock.generateLabelDistribution);
export const fetchProtoDist = () => safeFetch('/api/protocols', mock.generateProtoDistribution);
export const fetchConnStateDist = () => safeFetch('/api/connstates', mock.generateConnStateDistribution);
export const fetchFeatureImportance = () => safeFetch('/api/features', mock.generateFeatureImportance);
export const fetchMQTTStatus = () => safeFetch('/api/mqtt/status', mock.generateMQTTStatus);
