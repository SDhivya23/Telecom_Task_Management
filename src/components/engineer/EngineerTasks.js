import React, { useEffect, useState, useCallback } from 'react';
import EngineerMenu from '../menu/EngineerMenu';
import EngineerService from '../../services/EngineerService';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .et-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes et-fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes et-cardIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Page shell ── */
  .et-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 28px 28px 52px;
    animation: et-fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  /* ── Page header ── */
  .et-page-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }
  .et-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.25);
    flex-shrink: 0;
  }
  .et-page-title {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
    margin: 0;
  }

  /* ── Section heading ── */
  .et-section { margin-bottom: 32px; }
  .et-section-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .et-section-title {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.2px;
    margin: 0;
  }
  .et-section-badge {
    font-size: 11px;
    font-weight: 800;
    padding: 2px 9px;
    border-radius: 12px;
    color: #fff;
  }
  .et-section-rule {
    flex: 1;
    height: 1px;
    background: #e5e9f8;
  }

  /* ── Card grid ── */
  .et-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
  }
  .et-grid-2col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  @media (max-width: 768px) {
    .et-grid-2col { grid-template-columns: 1fr; }
  }

  /* ── Card ── */
  .et-card {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(59,91,219,0.07);
    border-left-width: 5px;
    border-left-style: solid;
    box-shadow: 0 2px 12px rgba(59,91,219,0.06);
    padding: 18px 18px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    transition: transform 0.18s, box-shadow 0.18s;
    animation: et-cardIn 0.35s cubic-bezier(0.16,1,0.3,1) both;
  }
  .et-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(59,91,219,0.1);
  }

  /* ── Card internals ── */
  .et-card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }
  .et-card-top-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .et-card-id {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.3px;
  }
  .et-card-type {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 6px;
    background: #f0f4ff;
    color: #3b5bdb;
    border: 1px solid #e0e7ff;
  }
  .et-card-desc {
    font-size: 13px;
    color: #6b7280;
    line-height: 1.55;
    margin: 0;
  }
  .et-card-location {
    font-size: 12px;
    color: #9ca3af;
    margin: 0;
  }
  .et-card-date {
    font-size: 11px;
    color: #c4c9d4;
    font-variant-numeric: tabular-nums;
    margin: 0;
  }

  /* ── Priority pill ── */
  .et-priority {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    flex-shrink: 0;
  }
  .et-priority-high   { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .et-priority-normal { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }

  /* ── Status chip ── */
  .et-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 11px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    width: fit-content;
  }
  .et-chip-open       { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }
  .et-chip-assigned   { background: #f5f3ff; color: #7c3aed; border: 1px solid #ddd6fe; }
  .et-chip-progress   { background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; }
  .et-chip-completed  { background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; }
  .et-chip-failed     { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .et-chip-deferred   { background: #fff7ed; color: #b45309; border: 1px solid #fde68a; }

  /* ── Accept / Reject buttons ── */
  .et-btn-accept {
    padding: 9px 18px;
    background: linear-gradient(135deg, #059669, #0d9488);
    border: none; border-radius: 9px;
    color: #fff; font-size: 12.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(5,150,105,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .et-btn-accept:hover { transform: translateY(-1px); box-shadow: 0 7px 18px rgba(5,150,105,0.36); }

  .et-btn-reject {
    padding: 9px 18px;
    background: transparent;
    border: 1.5px solid #fecaca; border-radius: 9px;
    color: #dc2626; font-size: 12.5px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: background 0.18s, transform 0.18s;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .et-btn-reject:hover { background: #fef2f2; transform: translateY(-1px); }

  .et-btn-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }

  /* ── Update result panel ── */
  .et-update-panel {
    margin-top: 4px;
    padding: 14px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
  }
  .et-update-label {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9ca3af;
    margin-bottom: 10px;
    display: block;
  }
  .et-update-select {
    width: 100%;
    margin-bottom: 10px;
    padding: 9px 32px 9px 12px;
    background: #fff;
    border: 1.5px solid #e5e9f8;
    border-radius: 8px;
    color: #111827;
    font-size: 13px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239ca3af' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    outline: none;
    cursor: pointer;
    transition: border-color 0.18s;
  }
  .et-update-select:focus { border-color: #3b5bdb; box-shadow: 0 0 0 3px rgba(59,91,219,0.1); }

  .et-update-textarea {
    width: 100%;
    margin-bottom: 10px;
    padding: 9px 12px;
    background: #fff;
    border: 1.5px solid #e5e9f8;
    border-radius: 8px;
    color: #111827;
    font-size: 13px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    resize: vertical;
    outline: none;
    transition: border-color 0.18s;
    box-sizing: border-box;
  }
  .et-update-textarea:focus { border-color: #3b5bdb; box-shadow: 0 0 0 3px rgba(59,91,219,0.1); }
  .et-update-textarea::placeholder { color: #c4c9d4; }

  .et-btn-submit {
    width: 100%;
    padding: 10px 18px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none; border-radius: 9px;
    color: #fff; font-size: 13px; font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
  }
  .et-btn-submit:hover { transform: translateY(-1px); box-shadow: 0 7px 20px rgba(59,91,219,0.36); }

  /* ── Result badge (completed) ── */
  .et-result-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 11px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    width: fit-content;
    margin-top: 4px;
  }
  .et-remarks {
    font-size: 12px;
    color: #6b7280;
    font-style: italic;
    border-left: 2px solid #e5e9f8;
    padding-left: 10px;
    margin: 4px 0 0;
    line-height: 1.55;
  }

  /* ── Empty state ── */
  .et-empty {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(59,91,219,0.07);
    padding: 40px 28px;
    text-align: center;
  }
  .et-empty-icon { font-size: 34px; margin-bottom: 10px; }
  .et-empty-text { font-size: 13.5px; color: #9ca3af; font-weight: 500; margin: 0; }

  /* ── Rejected note ── */
  .et-rejected-note {
    font-size: 11.5px;
    color: #9ca3af;
    margin-top: 4px;
  }
`;

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */
const ticketStatusChip = {
  COMPLETED:   'et-chip-completed',
  FAILED:      'et-chip-failed',
  DEFERRED:    'et-chip-deferred',
  IN_PROGRESS: 'et-chip-progress',
  ASSIGNED:    'et-chip-assigned',
  OPEN:        'et-chip-open',
};

const resultMeta = {
  SUCCESS:  { label: 'Success',  icon: '✓', bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
  FAILURE:  { label: 'Failed',   icon: '✕', bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
  DEFERRED: { label: 'Deferred', icon: '⏸', bg: '#fff7ed', color: '#b45309', border: '#fde68a' },
};

const getPriority = (p) =>
  p === 2
    ? { icon: '🔴', text: 'High',   cls: 'et-priority-high'   }
    : { icon: '🟡', text: 'Normal', cls: 'et-priority-normal' };

/* ─────────────────────────────────────────────────────────────────────────────
   TASK CARD
───────────────────────────────────────────────────────────────────────────── */
const TaskCard = React.memo(({ a, accentColor = '#3b5bdb', children }) => {
  const p = getPriority(a.ticket?.priority);
  const chipCls = ticketStatusChip[a.ticket?.status] || 'et-chip-open';

  return (
    <div className="et-card" style={{ borderLeftColor: accentColor }}>
      <div className="et-card-top">
        <div className="et-card-top-left">
          <span className="et-card-id">#{a.ticket?.ticketId}</span>
          {a.ticket?.type && <span className="et-card-type">{a.ticket.type}</span>}
        </div>
        <span className={`et-priority ${p.cls}`}>{p.icon} {p.text}</span>
      </div>

      <div className="et-card-top" style={{ justifyContent: 'flex-start', gap: 8 }}>
        <span className={`et-chip ${chipCls}`}>{a.ticket?.status}</span>
      </div>

      <p className="et-card-desc">{a.ticket?.description}</p>
      {a.ticket?.location && <p className="et-card-location">📍 {a.ticket.location}</p>}
      {a.assignedDate && (
        <p className="et-card-date">Assigned: {new Date(a.assignedDate).toLocaleString()}</p>
      )}
      {children}
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────────────────────
   SECTION HEADING
───────────────────────────────────────────────────────────────────────────── */
const SectionHead = ({ icon, label, count, badgeBg }) => (
  <div className="et-section-head">
    <span style={{ fontSize: 18 }}>{icon}</span>
    <h2 className="et-section-title">{label}</h2>
    {count > 0 && (
      <span className="et-section-badge" style={{ background: badgeBg }}>{count}</span>
    )}
    <div className="et-section-rule" />
  </div>
);

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */
const EngineerTasks = () => {
  const [pendingTasks,   setPendingTasks]   = useState([]);
  const [activeTasks,    setActiveTasks]    = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [rejectedTasks,  setRejectedTasks]  = useState([]);
  const [updateForm,     setUpdateForm]     = useState({});
  const [popup,          setPopup]          = useState(null);
  const engineerService = EngineerService();

  const showPopup = (message, type = 'success') => setPopup({ message, type });

  const loadTasks = useCallback(async () => {
    const [all] = await Promise.all([
      engineerService.getTasks(),
      AdminService().getHazards(),
    ]);
    if (!all) return;

    setPendingTasks(all.filter(a => a.status === 'PENDING'));
    setActiveTasks(all.filter(a =>
      a.status === 'ACCEPTED' &&
      !['SUCCESS', 'FAILURE', 'DEFERRED'].includes(a.result) &&
      !['COMPLETED', 'FAILED', 'DEFERRED'].includes(a.ticket?.status)
    ));
    setRejectedTasks(all.filter(a => a.status === 'REJECTED'));
    setCompletedTasks(all.filter(a =>
      a.status === 'ACCEPTED' &&
      (['SUCCESS', 'FAILURE', 'DEFERRED'].includes(a.result) ||
       ['COMPLETED', 'FAILED', 'DEFERRED'].includes(a.ticket?.status))
    ));
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const handleAccept = async (assignmentId, ticketId) => {
    const res = await engineerService.updateStatus(assignmentId, 'ACCEPTED');
    if (res) { showPopup(`Task accepted for Ticket #${ticketId}`); loadTasks(); }
    else showPopup('Failed to accept', 'error');
  };

  const handleReject = async (assignmentId, ticketId) => {
    if (!window.confirm('Reject task?')) return;
    const res = await engineerService.updateStatus(assignmentId, 'REJECTED');
    if (res) { showPopup('Task rejected and returned to admin', 'warning'); loadTasks(); }
    else showPopup('Failed', 'error');
  };

  const handleUpdateTask = async (assignmentId) => {
    const u = updateForm[assignmentId];
    if (!u?.status || !u?.remarks) { showPopup('Fill all fields', 'error'); return; }
    const res = await engineerService.updateTask(assignmentId, u.status, u.remarks);
    if (res) {
      showPopup('Task updated successfully');
      setActiveTasks(prev => prev.filter(a => a.assignmentId !== assignmentId));
      setCompletedTasks(prev => [
        ...prev,
        { ...activeTasks.find(a => a.assignmentId === assignmentId), result: u.status, remarks: u.remarks },
      ]);
      setUpdateForm(prev => ({ ...prev, [assignmentId]: { status: '', remarks: '' } }));
      loadTasks();
    } else {
      showPopup('Update failed', 'error');
    }
  };

  const setField = (id, key) => (e) =>
    setUpdateForm(p => ({ ...p, [id]: { ...(p[id] || {}), [key]: e.target.value } }));

  return (
    <div>
      <style>{globalStyle}</style>
      <EngineerMenu />
      {popup && <Popup message={popup.message} type={popup.type} onClose={() => setPopup(null)} />}

      <div className="et-page">

        {/* Page title */}
        <div className="et-page-header">
          <div className="et-page-title-icon">🔧</div>
          <h1 className="et-page-title">My Tasks</h1>
        </div>

        {/* ── PENDING ── */}
        <div className="et-section">
          <SectionHead icon="🔔" label="New Assignments" count={pendingTasks.length} badgeBg="#7c3aed" />
          {pendingTasks.length === 0 ? (
            <div className="et-empty">
              <div className="et-empty-icon">📭</div>
              <p className="et-empty-text">No new assignments.</p>
            </div>
          ) : (
            <div className="et-grid">
              {pendingTasks.map(a => (
                <TaskCard key={a.assignmentId} a={a} accentColor="#7c3aed">
                  <div className="et-btn-row">
                    <button className="et-btn-accept" onClick={() => handleAccept(a.assignmentId, a.ticket?.ticketId)}>
                      ✓ Accept
                    </button>
                    <button className="et-btn-reject" onClick={() => handleReject(a.assignmentId, a.ticket?.ticketId)}>
                      ✕ Reject
                    </button>
                  </div>
                </TaskCard>
              ))}
            </div>
          )}
        </div>

        {/* ── ACTIVE ── */}
        <div className="et-section">
          <SectionHead icon="⚙️" label="Active Tasks" count={activeTasks.length} badgeBg="#f97316" />
          {activeTasks.length === 0 ? (
            <div className="et-empty">
              <div className="et-empty-icon">📋</div>
              <p className="et-empty-text">No active tasks. Accept a new assignment above.</p>
            </div>
          ) : (
            <div className="et-grid">
              {activeTasks.map(a => (
                <TaskCard key={a.assignmentId} a={a} accentColor="#f97316">
                  <div className="et-update-panel">
                    <span className="et-update-label">Update Result</span>
                    <select
                      className="et-update-select"
                      value={updateForm[a.assignmentId]?.status || ''}
                      onChange={setField(a.assignmentId, 'status')}
                    >
                      <option value="">— Select Result —</option>
                      <option value="SUCCESS">✓ Success</option>
                      <option value="FAILURE">✕ Failure</option>
                      <option value="DEFERRED">⏸ Deferred</option>
                    </select>
                    <textarea
                      className="et-update-textarea"
                      placeholder="Enter remarks (required)…"
                      rows={2}
                      value={updateForm[a.assignmentId]?.remarks ?? ''}
                      onChange={setField(a.assignmentId, 'remarks')}
                    />
                    <button
                      className="et-btn-submit"
                      onClick={() => handleUpdateTask(a.assignmentId)}
                    >
                      Submit Result
                    </button>
                  </div>
                </TaskCard>
              ))}
            </div>
          )}
        </div>

        {/* ── COMPLETED + REJECTED ── */}
        <div className="et-grid-2col">

          {/* Completed */}
          <div>
            <SectionHead icon="✓" label="Completed" count={completedTasks.length} badgeBg="#16a34a" />
            {completedTasks.length === 0 ? (
              <div className="et-empty">
                <div className="et-empty-icon">🎉</div>
                <p className="et-empty-text">No completed tasks yet.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {completedTasks.map(a => {
                  const meta =
                    resultMeta[a.result] ??
                    (a.ticket?.status === 'COMPLETED' ? resultMeta.SUCCESS  :
                     a.ticket?.status === 'FAILED'    ? resultMeta.FAILURE  :
                     a.ticket?.status === 'DEFERRED'  ? resultMeta.DEFERRED :
                     { label: a.ticket?.status ?? 'Done', icon: '·', bg: '#f3f4f6', color: '#6b7280', border: '#e5e7eb' });
                  return (
                    <TaskCard key={a.assignmentId} a={a} accentColor={meta.color}>
                      <span className="et-result-badge" style={{
                        background: meta.bg, color: meta.color, border: `1px solid ${meta.border}`,
                      }}>
                        {meta.icon} {meta.label}
                      </span>
                      {a.remarks && <p className="et-remarks">{a.remarks}</p>}
                    </TaskCard>
                  );
                })}
              </div>
            )}
          </div>

          {/* Rejected */}
          <div>
            <SectionHead icon="🚫" label="Rejected" count={rejectedTasks.length} badgeBg="#6b7280" />
            {rejectedTasks.length === 0 ? (
              <div className="et-empty">
                <div className="et-empty-icon">✅</div>
                <p className="et-empty-text">No rejected tasks.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rejectedTasks.map(a => (
                  <TaskCard key={a.assignmentId} a={a} accentColor="#9ca3af">
                    <p className="et-rejected-note">Admin has been notified for reassignment.</p>
                  </TaskCard>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default EngineerTasks;