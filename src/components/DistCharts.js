import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export function ProtoChart({ data }) {
  return (
    <div className="card">
      <div className="card__head">
        <h3>Protocol Distribution</h3>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <ResponsiveContainer width="55%" height={200}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value" strokeWidth={0}>
              {data.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Pie>
            <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="legend-list">
          {data.map((d) => (
            <div key={d.name} className="legend-item">
              <span className="legend-dot" style={{ background: d.color }} />
              <span className="legend-name">{d.name}</span>
              <span className="legend-val">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ConnStateChart({ data }) {
  return (
    <div className="card">
      <div className="card__head">
        <h3>Connection State</h3>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
          <XAxis dataKey="name" tick={{ fill: 'var(--t3)', fontSize: 10 }} />
          <YAxis tick={{ fill: 'var(--t3)', fontSize: 10 }} />
          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="value" name="%" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
