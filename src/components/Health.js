// src/components/Health.js
import React, { useEffect, useState } from 'react';
import { health } from '../api';

export default function Health() {
  const [status, setStatus] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    health()
      .then((d) => {
        if (!mounted) return;
        setStatus(d);
      })
      .catch((e) => {
        if (!mounted) return;
        setErr(e.message || 'Health check failed');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="card"><h3>Health</h3><div>Checking service status…</div></div>;
  if (err) return <div className="card"><h3>Health</h3><div className="error">Error: {err}</div></div>;

  // Show some helpful details if available
  return (
    <div className="card">
      <h3>Health</h3>
      <div>
        <div><strong>Service status:</strong> {status?.status ?? 'unknown'}</div>
        {status?.db && <div><strong>DB:</strong> {status.db}</div>}
        {status?.dbFile && <div><strong>DB file:</strong> {status.dbFile}</div>}
        {status?.info && <div><strong>Info:</strong> {String(status.info)}</div>}
      </div>
    </div>
  );
}
