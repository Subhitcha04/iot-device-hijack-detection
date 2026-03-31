import React, { useState } from 'react';

const COLORS = ['#22c55e', '#3b82f6', '#f97316', '#a855f7'];

export default function ConfusionMatrix({ metrics }) {
  const models = Object.values(metrics);
  const [sel, setSel] = useState(3); // default CNN
  const m = models[sel];
  const { tp, fp, fn, tn } = m.confusion;
  const total = tp + fp + fn + tn;

  return (
    <div className="card">
      <div className="card__head">
        <h3>Confusion Matrix</h3>
        <div className="toggle-grp">
          {models.map((mod, i) => (
            <button key={mod.short} className={sel === i ? 'active' : ''} onClick={() => setSel(i)}
              style={sel === i ? { borderColor: COLORS[i], color: COLORS[i] } : {}}>
              {mod.short}
            </button>
          ))}
        </div>
      </div>
      <div className="cm-grid">
        <div className="cm-corner" />
        <div className="cm-colh">Pred: Malicious</div>
        <div className="cm-colh">Pred: Benign</div>
        <div className="cm-rowh">Actual: Malicious</div>
        <div className="cm-cell" style={{ borderColor: '#22c55e' }}>
          <span className="cm-val" style={{ color: '#22c55e' }}>{tp.toLocaleString()}</span>
          <span className="cm-lbl">TP</span>
        </div>
        <div className="cm-cell" style={{ borderColor: '#f97316' }}>
          <span className="cm-val" style={{ color: '#f97316' }}>{fn.toLocaleString()}</span>
          <span className="cm-lbl">FN</span>
        </div>
        <div className="cm-rowh">Actual: Benign</div>
        <div className="cm-cell" style={{ borderColor: '#ef4444' }}>
          <span className="cm-val" style={{ color: '#ef4444' }}>{fp.toLocaleString()}</span>
          <span className="cm-lbl">FP</span>
        </div>
        <div className="cm-cell" style={{ borderColor: '#3b82f6' }}>
          <span className="cm-val" style={{ color: '#3b82f6' }}>{tn.toLocaleString()}</span>
          <span className="cm-lbl">TN</span>
        </div>
      </div>
      <p className="cm-summary">
        {m.name} — {total.toLocaleString()} samples · Accuracy: {(m.accuracy * 100).toFixed(2)}%
      </p>
    </div>
  );
}
