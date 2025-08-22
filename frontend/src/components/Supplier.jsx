import React, { useEffect, useState } from 'react';
import '../App.css';

/**
 * Minimal Supplier table
 * - Fetches PHP endpoint and renders: ID, Name, Contact Info
 * - Edit API_URL if your PHP lives elsewhere.
 */
const API_URL = '/backend/get_suppliers.php'; 
// Example if served under /cloudtrack/api:
// const API_URL = 'http://localhost/cloudtrack/api/backend/get_suppliers.php';

export default function Supplier() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        setLoading(true);
        setErr('');

        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const json = await res.json();

        const list =
          (json && json.success && Array.isArray(json.suppliers) && json.suppliers) ||
          (json && json.data && Array.isArray(json.data.suppliers) && json.data.suppliers) ||
          [];

        if (alive) setSuppliers(list);
      } catch (e) {
        if (alive) setErr(e.message || 'Failed to load suppliers');
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => { alive = false; };
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <h2>Suppliers</h2>

      {loading && <p>Loading…</p>}
      {err && <p style={{ color: 'crimson' }}>Error: {err}</p>}

      {!loading && !err && (
        suppliers.length > 0 ? (
          <div className="table-container">
            <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={th}>ID</th>
                  <th style={th}>Name</th>
                  <th style={th}>Contact Info</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((s) => (
                  <tr key={s.id}>
                    <td style={td}>{s.id}</td>
                    <td style={td}>{s.name}</td>
                    <td style={td}>{s.contactInfo || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No suppliers found.</p>
        )
      )}
    </div>
  );
}

const th = {
  textAlign: 'left',
  padding: '10px',
  borderBottom: '1px solid #eee',
  background: '#fafafa',
  fontWeight: 600
};
const td = {
  padding: '10px',
  borderBottom: '1px solid #f0f0f0'
};
