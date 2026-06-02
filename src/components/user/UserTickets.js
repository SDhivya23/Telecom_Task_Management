import React, { useEffect, useState } from 'react';
import UserMenu from '../menu/UserMenu';
import UserService from '../../services/UserService';
import { getUserId } from '../../utils/auth';

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .usr-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .usr-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 32px 28px 48px;
    animation: fadeUp 0.45s cubic-bezier(0.16,1,0.3,1) both;
  }

  .usr-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .usr-page-title {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .usr-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.25);
  }

  .usr-count-badge {
    background: #eff2ff;
    color: #3b5bdb;
    border: 1px solid #c5d0fc;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 12px;
    letter-spacing: 0.3px;
  }

  .usr-raise-btn {
    padding: 9px 18px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
  }
  .usr-raise-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 20px rgba(59,91,219,0.35);
  }

  /* ── Empty state ── */
  .usr-empty {
    background: #fff;
    border-radius: 16px;
    padding: 56px 32px;
    text-align: center;
    border: 1px solid rgba(59,91,219,0.07);
    box-shadow: 0 4px 20px rgba(59,91,219,0.06);
  }
  .usr-empty-icon { font-size: 44px; margin-bottom: 14px; }
  .usr-empty-text { font-size: 15px; color: #6b7280; margin-bottom: 6px; font-weight: 500; }
  .usr-empty-sub  { font-size: 13px; color: #9ca3af; }
  .usr-empty a    { color: #3b5bdb; font-weight: 700; text-decoration: none; }
  .usr-empty a:hover { text-decoration: underline; }

  /* ── Table card ── */
  .usr-table-card {
    background: #fff;
    border-radius: 18px;
    border: 1px solid rgba(59,91,219,0.07);
    box-shadow: 0 4px 24px rgba(59,91,219,0.07);
    overflow: hidden;
  }

  .usr-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
  }

  .usr-table thead tr {
    background: #f8f9ff;
    border-bottom: 1.5px solid #eef0fb;
  }

  .usr-table thead th {
    padding: 13px 16px;
    text-align: left;
    font-size: 11px;
    font-weight: 700;
    color: #9ca3af;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .usr-table tbody tr {
    border-bottom: 1px solid #f3f4f6;
    transition: background 0.15s;
  }
  .usr-table tbody tr:last-child { border-bottom: none; }
  .usr-table tbody tr:hover { background: #f8f9ff; }

  .usr-table tbody td {
    padding: 13px 16px;
    color: #374151;
    vertical-align: middle;
  }

  .usr-ticket-id {
    font-weight: 700;
    color: #3b5bdb;
    font-size: 13px;
  }

  .usr-type-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 6px;
    background: #f3f4f6;
    color: #374151;
  }

  .usr-desc {
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #6b7280;
    font-size: 13px;
  }

  .usr-location {
    font-size: 12.5px;
    color: #9ca3af;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Priority */
  .usr-priority-high   { font-size: 12.5px; font-weight: 600; color: #dc2626; }
  .usr-priority-normal { font-size: 12.5px; font-weight: 600; color: #d97706; }

  /* Status badges */
  .usr-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  .usr-badge-OPEN        { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }
  .usr-badge-ASSIGNED    { background: #faf5ff; color: #7c3aed; border: 1px solid #ddd6fe; }
  .usr-badge-IN_PROGRESS { background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; }
  .usr-badge-COMPLETED   { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
  .usr-badge-FAILED      { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .usr-badge-DEFERRED    { background: #fff7ed; color: #d97706; border: 1px solid #fde68a; }

  .usr-date { font-size: 12px; color: #9ca3af; white-space: nowrap; }
`;

const statusBadge = (s) => (
  <span className={`usr-badge usr-badge-${s}`}>{s.replace('_', ' ')}</span>
);

const UserTickets = () => {
  const [tickets, setTickets] = useState([]);
  const userService = UserService();
  const userId = getUserId();

  useEffect(() => {
    const fetch = async () => {
      const res = await userService.getTickets(userId);
      setTickets(res || []);
    };
    fetch();
  }, []);

  return (
    <div>
      <style>{globalStyle}</style>
      <UserMenu />

      <div className="usr-page">

        <div className="usr-page-header">
          <div className="usr-page-title">
            <div className="usr-page-title-icon">🎫</div>
            My Tickets
            {tickets.length > 0 && (
              <span className="usr-count-badge">{tickets.length} total</span>
            )}
          </div>
          <a href="/user/raise-ticket" className="usr-raise-btn">
            ＋ Raise New Ticket
          </a>
        </div>

        {tickets.length === 0 ? (
          <div className="usr-empty">
            <div className="usr-empty-icon">🎫</div>
            <p className="usr-empty-text">No tickets found yet.</p>
            <p className="usr-empty-sub">
              <a href="/user/raise-ticket">Raise your first ticket →</a>
            </p>
          </div>
        ) : (
          <div className="usr-table-card">
            <table className="usr-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Location</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map(t => (
                  <tr key={t.ticketId}>
                    <td><span className="usr-ticket-id">#{t.ticketId}</span></td>
                    <td>
                      <span className="usr-type-chip">
                        {t.type === 'FAULT' ? '🔴' : '🟡'} {t.type}
                      </span>
                    </td>
                    <td><span className="usr-desc" title={t.description}>{t.description}</span></td>
                    <td><span className="usr-location">📍 {t.location}</span></td>
                    <td>
                      {t.priority === 2
                        ? <span className="usr-priority-high">🔴 High</span>
                        : <span className="usr-priority-normal">🟡 Normal</span>}
                    </td>
                    <td>{statusBadge(t.status)}</td>
                    <td>
                      <span className="usr-date">
                        {t.createdAt ? new Date(t.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserTickets;