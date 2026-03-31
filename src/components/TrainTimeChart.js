import React from 'react';

const COLORS = ['#22c55e', '#3b82f6', '#f97316', '#a855f7'];

export default function TrainTimeChart({ metrics }) {
  const models = Object.values(metrics);
  const maxTime = Math.max(...models.map((m) => m.trainTime));

  return (
    <div className="card">
      <div className="card__head">
        <h3>Training Time</h3>
        <span className="badge">seconds</span>
      </div>
      <div className="train-list">
        {models.map((m, i) => (
          <div key={m.name} className="train-row">
            <span className="dot" style={{ background: COLORS[i] }} />
            <span className="train-name">{m.name}</span>
            <div className="train-bar-wrap">
              <div className="train-bar" style={{ width: `${(m.trainTime / maxTime) * 100}%`, background: COLORS[i] }} />
            </div>
            <span className="train-time">{m.trainTime}s</span>
          </div>
        ))}
      </div>
    </div>
  );
}
