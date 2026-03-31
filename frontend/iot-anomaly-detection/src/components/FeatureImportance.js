import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const GRAD = ['#22c55e', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe', '#e9d5ff', '#f3e8ff', '#faf5ff'];

export default function FeatureImportance({ data }) {
  return (
    <div className="card">
      <div className="card__head">
        <h3>Feature Importance</h3>
        <span className="badge">Decision Tree</span>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 20, left: 10, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" horizontal={false} />
          <XAxis type="number" tick={{ fill: 'var(--t3)', fontSize: 10 }} domain={[0, 0.2]} />
          <YAxis type="category" dataKey="feature" tick={{ fill: 'var(--t2)', fontSize: 11, fontFamily: 'var(--mono)' }} width={100} />
          <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => <Cell key={i} fill={GRAD[i] || GRAD[GRAD.length - 1]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
