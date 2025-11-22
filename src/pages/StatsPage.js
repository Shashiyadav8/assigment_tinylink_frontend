import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLink } from '../api';

export default function StatsPage() {
  const { code } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getLink(code).then(d => { if (mounted) setData(d); }).catch(e => { if (mounted) setError(e.message); }).finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [code]);

  if (loading) return <div>Loading…</div>;
  if (error) return <div className="error">{error}</div>;
  if (!data) return <div>No data found</div>;

  return (
    <div>
      <h2>Stats for {code}</h2>
      <table className="stat-table">
        <tbody>
          <tr><th>Short code</th><td>{data.code}</td></tr>
          <tr><th>Target URL</th><td><a href={data.target} target="_blank" rel="noreferrer">{data.target}</a></td></tr>
          <tr><th>Total clicks</th><td>{data.clicks}</td></tr>
          <tr><th>Last clicked</th><td>{data.lastClicked || '—'}</td></tr>
        </tbody>
      </table>
    </div>
  );
}
