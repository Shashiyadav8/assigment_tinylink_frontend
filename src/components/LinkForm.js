// src/components/LinkForm.jsx
import React, { useState } from 'react';
import Toast from './Toast';

const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;

export default function LinkForm({ onCreate }) {
  const [target, setTarget] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [toasts, setToasts] = useState([]);

  function pushToast(text) {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), 2600);
  }

  function validate() {
    if (!target) return 'Target URL is required';
    try {
      const u = new URL(target);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return 'Only http(s) URLs are allowed';
    } catch (e) { return 'Invalid URL'; }
    if (code && !CODE_REGEX.test(code)) return 'Custom code must be 6–8 alphanumeric characters';
    return null;
  }

  async function submit(e) {
    e.preventDefault();
    setMessage(null);
    const v = validate();
    if (v) { setMessage({ type: 'error', text: v }); return; }
    setLoading(true);
    try {
      const res = await onCreate({ target, code: code || undefined });
      if (res.success) {
        const backendBase = process.env.REACT_APP_API_BASE_URL || '';
        const publicUrl = backendBase ? `${backendBase}/${encodeURIComponent(res.code)}` : `${window.location.origin}/${encodeURIComponent(res.code)}`;
        setMessage({ type: 'success', text: 'Link created', url: publicUrl });
        setTarget(''); setCode('');
        pushToast('Link created');
      } else {
        if (res.code) {
          const backendBase = process.env.REACT_APP_API_BASE_URL || '';
          const publicUrl = backendBase ? `${backendBase}/${encodeURIComponent(res.code)}` : `${window.location.origin}/${encodeURIComponent(res.code)}`;
          setMessage({ type: 'error', text: res.message || 'This URL is already shortened', url: publicUrl });
          pushToast('URL already shortened');
        } else {
          setMessage({ type: 'error', text: res.message || 'Create failed' });
          pushToast('Create failed');
        }
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Create failed' });
      pushToast('Create failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form className="link-form" onSubmit={submit}>
        <div className="card" style={{ padding: '1rem' }}>
          <h3>Add new link</h3>
          <div style={{ marginTop: '0.5rem' }}>
            <label>Target URL</label>
            <div className="input-row" style={{ marginTop: '0.35rem' }}>
              <input value={target} onChange={e => setTarget(e.target.value)} placeholder="https://example.com/long/path" type="url" />
              <div style={{ minWidth: 160 }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '6px', display:'block' }}>Custom code (optional)</label>
                <input className="small-input" value={code} onChange={e => setCode(e.target.value)} placeholder="6-8 letters/numbers" />
              </div>
            </div>

            <div className="form-actions">
              <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create'}</button>
              <button type="button" className="button button-ghost" onClick={() => { setTarget(''); setCode(''); setMessage(null); }}>Reset</button>
              {message && <div className={message.type === 'error' ? 'error' : 'success'} style={{ marginLeft: '0.5rem' }}>
                <div>{message.text}</div>
                {message.url && (
                  <div style={{ marginTop: '0.4rem' }}>
                    <a href={message.url} target="_blank" rel="noreferrer">{message.url}</a>
                    <button style={{ marginLeft: 8 }} onClick={() => { navigator.clipboard && navigator.clipboard.writeText(message.url); }}>Copy</button>
                  </div>
                )}
              </div>}
            </div>
          </div>
        </div>
      </form>

      <div className="toast-container" aria-live="polite">
        {toasts.map(t => <Toast key={t.id} id={t.id} text={t.text} onClose={() => setToasts(ts => ts.filter(x => x.id !== t.id))} />)}
      </div>
    </>
  );
}
