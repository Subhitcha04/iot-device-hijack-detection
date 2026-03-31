import React, { useState, useEffect, useRef } from 'react';

export default function LiveFeed({ trafficData }) {
  const [feed, setFeed] = useState([]);
  const idx = useRef(0);

  useEffect(() => {
    if (!trafficData?.length) return;
    const iv = setInterval(() => {
      const item = trafficData[idx.current % trafficData.length];
      setFeed((p) => [{ ...item, _k: Date.now() + Math.random() }, ...p].slice(0, 60));
      idx.current++;
    }, 900);
    return () => clearInterval(iv);
  }, [trafficData]);

  return (
    <div className="card live-panel">
      <div className="card__head">
        <h3><span className="pulse-dot" /> Live MQTT Feed</h3>
        <span className="badge">{feed.length} packets</span>
      </div>
      <div className="live-head-row">
        <span style={{ width: 72 }}>Time</span>
        <span style={{ width: 58 }}>Proto</span>
        <span style={{ width: 68 }}>Conn</span>
        <span style={{ width: 72 }}>Orig Bytes</span>
        <span style={{ width: 72 }}>Resp Bytes</span>
        <span style={{ width: 58 }}>Pkts</span>
        <span style={{ flex: 1 }}>Label</span>
        <span style={{ width: 50 }}>Conf</span>
      </div>
      <div className="live-scroll">
        {feed.map((r) => (
          <div key={r._k} className={`live-row ${r.isMalicious ? 'live-row--mal' : ''}`}>
            <span style={{ width: 72 }} className="live-time">
              {new Date(r.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
            <span style={{ width: 58 }} className="live-proto">{r.proto.toUpperCase()}</span>
            <span style={{ width: 68 }} className="live-conn">{r.connState}</span>
            <span style={{ width: 72 }}>{r.orig_bytes}</span>
            <span style={{ width: 72 }}>{r.resp_bytes}</span>
            <span style={{ width: 58 }}>{r.orig_pkts}</span>
            <span style={{ flex: 1 }}>
              <span className={`live-label ${r.isMalicious ? 'mal' : 'ben'}`}>{r.label}</span>
            </span>
            <span style={{ width: 50 }} className="live-conf">
              {(r.confidence * 100).toFixed(0)}%
            </span>
          </div>
        ))}
        {!feed.length && <div className="live-empty">Waiting for MQTT messages on iot/sensor...</div>}
      </div>
    </div>
  );
}
