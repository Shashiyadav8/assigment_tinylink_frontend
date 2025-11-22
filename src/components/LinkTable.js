// src/components/LinkTable.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Toast from './Toast';

function truncate(url, n = 60) {
  if (!url) return url;
  return url.length > n ? url.slice(0, n - 3) + '...' : url;
}

export default function LinkTable({ links, onDelete }) {
  const [toasts, setToasts] = useState([]);

  function pushToast(text) {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), 2600);
  }

  if (!Array.isArray(links)) return <div>Invalid data from server — expected an array. Check console/network.</div>;
  if (links.length === 0) return <div>No links yet</div>;

  const backendBase = process.env.REACT_APP_API_BASE_URL || '';

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      pushToast('Copied to clipboard');
    } catch {
      pushToast('Copy failed');
    }
  }

  return (
    <>
      <table className="links-table" aria-label="Links table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Target</th>
            <th>Clicks</th>
            <th>Last clicked</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {links.map((l) => {
            const encoded = encodeURIComponent(l.code);
            const publicUrl = backendBase ? `${backendBase}/${encoded}` : `${window.location.origin}/${encoded}`;

            return (
              <tr className="links-row" key={l.code}>
                <td data-label="Code">
                  <a className="code-link" href={publicUrl} target="_blank" rel="noreferrer">{l.code}</a>
                  <button className="copy-btn" title="Copy short link" onClick={() => copyToClipboard(publicUrl)}>Copy</button>
                </td>

                <td data-label="Target" title={l.target}>{truncate(l.target)}</td>
                <td data-label="Clicks">{l.clicks ?? 0}</td>
                <td data-label="Last clicked">{l.lastClicked || '—'}</td>
                <td data-label="Actions">
                  <div className="actions">
                    <Link to={`/code/${encodeURIComponent(l.code)}`}>Stats</Link>
                    <button className="link-btn" onClick={() => onDelete(l.code)}>Delete</button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="toast-container" aria-live="polite">
        {toasts.map(t => <Toast key={t.id} id={t.id} text={t.text} onClose={() => setToasts(ts => ts.filter(x => x.id !== t.id))} />)}
      </div>
    </>
  );
}
