import React, { useState } from 'react';

const COLORS = ['#22c55e', '#3b82f6', '#f97316', '#a855f7'];
const LABELS = ['Benign', 'Okiru', 'DDoS', 'C&C', 'Attack', 'PartOfAHorizontalPortScan'];

function cellBg(val) {
  if (val >= 0.98) return 'rgba(34,197,94,0.18)';
  if (val >= 0.95) return 'rgba(59,130,246,0.15)';
  if (val >= 0.90) return 'rgba(249,115,22,0.12)';
  return 'rgba(239,68,68,0.12)';
}

export default function PerClassTable({ metrics }) {
  const models = Object.values(metrics);
  const [sel, setSel] = useState(3);
  const m = models[sel];

  return (
    <div className="card">
      <div className="card__head">
        <h3>Per-Class Performance</h3>
        <div className="toggle-grp">
          {models.map((mod, i) => (
            <button key={mod.short} className={sel === i ? 'active' : ''} onClick={() => setSel(i)}
              style={sel === i ? { borderColor: COLORS[i], color: COLORS[i] } : {}}>
              {mod.short}
            </button>
          ))}
        </div>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr><th>Label</th><th>Precision</th><th>Recall</th><th>F1 Score</th></tr>
          </thead>
          <tbody>
            {LABELS.map((label) => {
              const pc = m.perClass[label];
              if (!pc) return null;
              return (
                <tr key={label}>
                  <td style={{ fontFamily: 'var(--mono)' }}>{label}</td>
                  <td style={{ background: cellBg(pc.precision) }}>{(pc.precision * 100).toFixed(1)}%</td>
                  <td style={{ background: cellBg(pc.recall) }}>{(pc.recall * 100).toFixed(1)}%</td>
                  <td style={{ background: cellBg(pc.f1) }}>{(pc.f1 * 100).toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
