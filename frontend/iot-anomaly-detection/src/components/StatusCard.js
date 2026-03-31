import React from 'react';

export default function StatusCard({ icon, label, value, sub, trend, color = 'var(--accent)' }) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" style={{ background: color + '18', color }}>{icon}</div>
      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__value">{value}</span>
        {sub && <span className="stat-card__sub">{sub}</span>}
      </div>
      {trend !== undefined && (
        <span className={`stat-card__trend ${trend >= 0 ? 'up' : 'down'}`}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
        </span>
      )}
    </div>
  );
}
