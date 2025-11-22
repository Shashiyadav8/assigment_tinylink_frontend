// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import LinkForm from '../components/LinkForm';
import LinkTable from '../components/LinkTable';
import { listLinks, createLink, deleteLink } from '../api';
import '../styles.css';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await listLinks();
      const normalized = Array.isArray(data)
        ? data
        : (data && Array.isArray(data.links))
        ? data.links
        : (data && Array.isArray(data.data))
        ? data.data
        : [];
      setLinks(normalized);
    } catch (e) {
      setError(e.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(payload) {
    try {
      const result = await createLink(payload);
      // created successfully; reload list
      await load();
      return { success: true, code: result.code };
    } catch (e) {
      // If the server returns 401 for existing target, bubble that info to UI
      if (e.status === 401 && e.body && e.body.code) {
        return { success: false, message: 'URL already shortened', code: e.body.code };
      }
      if (e.status === 409) return { success: false, message: 'Code already exists' };
      return { success: false, message: e.message || 'Create failed' };
    }
  }

  async function handleDelete(code) {
    if (!window.confirm(`Delete ${code}?`)) return;
    try {
      await deleteLink(code);
      await load();
    } catch (e) {
      alert('Delete failed: ' + e.message);
    }
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <section className="card">
        <h3>Add new link</h3>
        <LinkForm onCreate={handleCreate} />
      </section>

      <section className="card">
        <h3>All links</h3>
        {loading && <div>Loading links…</div>}
        {error && <div className="error">{error}</div>}
        {!loading && !error && (
          <LinkTable links={links} onDelete={handleDelete} />
        )}
      </section>
    </div>
  );
}
