import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
} from 'recharts';

const COLORS = ['#22c55e', '#3b82f6', '#f97316', '#a855f7'];
const METRICS = ['accuracy', 'precision', 'recall', 'f1Score'];

export default function ModelComparison({ metrics }) {
  const [view, setView] = useState('bar');
  const models = Object.values(metrics);

  const barData = METRICS.map((k) => {
    const row = { metric: k === 'f1Score' ? 'F1 Score' : k[0].toUpperCase() + k.slice(1) };
    models.forEach((m) => { row[m.name] = +(m[k] * 100).toFixed(1); });
    return row;
  });

  return (
    <div className="card">
      <div className="card__head">
        <h3>Model Comparison</h3>
        <div className="toggle-grp">
          {['bar', 'radar', 'table'].map((v) => (
            <button key={v} className={view === v ? 'active' : ''} onClick={() => setView(v)}>
              {v[0].toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {view === 'bar' && (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
            <XAxis dataKey="metric" tick={{ fill: 'var(--t3)', fontSize: 11 }} />
            <YAxis domain={[80, 100]} tick={{ fill: 'var(--t3)', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {models.map((m, i) => (
              <Bar key={m.name} dataKey={m.name} fill={COLORS[i]} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      )}

      {view === 'radar' && (
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={barData}>
            <PolarGrid stroke="var(--grid)" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--t2)', fontSize: 11 }} />
            <PolarRadiusAxis domain={[80, 100]} tick={{ fill: 'var(--t3)', fontSize: 9 }} />
            {models.map((m, i) => (
              <Radar key={m.name} name={m.name} dataKey={m.name} stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.12} strokeWidth={2} />
            ))}
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      )}

      {view === 'table' && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1</th><th>Train Time</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m, i) => (
                <tr key={m.name}>
                  <td><span className="dot" style={{ background: COLORS[i] }} />{m.name}</td>
                  <td>{(m.accuracy * 100).toFixed(2)}%</td>
                  <td>{(m.precision * 100).toFixed(2)}%</td>
                  <td>{(m.recall * 100).toFixed(2)}%</td>
                  <td>{(m.f1Score * 100).toFixed(2)}%</td>
                  <td>{m.trainTime}s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
