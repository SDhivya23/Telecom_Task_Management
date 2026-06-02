import React, { useEffect, useState, useCallback } from 'react';
import AdminMenu from '../menu/AdminMenu';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';

const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .aa-page * { box-sizing: border-box; font-family: 'Plus Jakarta Sans', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .aa-page {
    min-height: 100vh;
    background: #f0f4ff;
    padding: 28px 28px 52px;
    animation: fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  /* ── Page header ── */
  .aa-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 24px;
  }
  .aa-page-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 22px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.5px;
  }
  .aa-page-title-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
    box-shadow: 0 4px 12px rgba(59,91,219,0.25);
    flex-shrink: 0;
  }

  /* ── Assign form card ── */
  .aa-form-card {
    background: #fff;
    border-radius: 18px;
    border: 1px solid rgba(59,91,219,0.08);
    box-shadow: 0 4px 24px rgba(59,91,219,0.08);
    padding: 28px 28px 24px;
    margin-bottom: 24px;
  }
  .aa-form-card-title {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.2px;
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .aa-form-row {
    display: flex;
    align-items: flex-end;
    gap: 12px;
    flex-wrap: wrap;
  }
  .aa-form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
    min-width: 180px;
  }
  .aa-label {
    font-size: 11px;
    font-weight: 700;
    color: #9ca3af;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }
  .aa-select {
    padding: 11px 36px 11px 14px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 10px;
    color: #111827;
    font-size: 13.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%239ca3af' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 13px center;
    outline: none;
    cursor: pointer;
    transition: border-color 0.18s, box-shadow 0.18s;
    width: 100%;
  }
  .aa-select:focus {
    border-color: #3b5bdb;
    box-shadow: 0 0 0 3px rgba(59,91,219,0.1);
    background-color: #fff;
  }

  .aa-btn-row { display: flex; gap: 10px; flex-wrap: wrap; }

  .aa-btn-assign {
    padding: 11px 22px;
    background: linear-gradient(135deg, #3b5bdb, #7c3aed);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 13.5px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 5px 14px rgba(59,91,219,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .aa-btn-assign:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(59,91,219,0.36); }

  .aa-btn-smart {
    padding: 11px 22px;
    background: linear-gradient(135deg, #059669, #0d9488);
    border: none;
    border-radius: 10px;
    color: #fff;
    font-size: 13.5px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    box-shadow: 0 5px 14px rgba(5,150,105,0.28);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .aa-btn-smart:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(5,150,105,0.36); }

  /* ── Tabs ── */
  .aa-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 22px;
    flex-wrap: wrap;
  }
  .aa-tab {
    padding: 9px 18px;
    border-radius: 22px;
    border: 1.5px solid transparent;
    font-size: 13px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    transition: all 0.18s ease;
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
  .aa-tab-count {
    font-size: 11px;
    font-weight: 800;
    padding: 1px 7px;
    border-radius: 10px;
    background: rgba(255,255,255,0.25);
  }
  .aa-tab-inactive {
    background: #fff;
    color: #6b7280;
    border-color: #e5e9f8;
    box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  }
  .aa-tab-inactive:hover { background: #f0f4ff; border-color: #c5d0fc; color: #3b5bdb; }
  .aa-tab-unassigned { background: #6b7280; color: #fff; }
  .aa-tab-assigned   { background: linear-gradient(135deg, #3b5bdb, #6366f1); color: #fff; box-shadow: 0 4px 12px rgba(59,91,219,0.28); }
  .aa-tab-failed     { background: linear-gradient(135deg, #dc2626, #e11d48); color: #fff; box-shadow: 0 4px 12px rgba(220,38,38,0.28); }
  .aa-tab-inactive .aa-tab-count { background: #f0f4ff; color: #3b5bdb; }
  .aa-tab-unassigned .aa-tab-count, .aa-tab-assigned .aa-tab-count, .aa-tab-failed .aa-tab-count {
    background: rgba(255,255,255,0.22);
    color: #fff;
  }

  /* ── Card grid ── */
  .aa-board {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 16px;
  }

  .aa-card {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(59,91,219,0.07);
    box-shadow: 0 2px 12px rgba(59,91,219,0.06);
    padding: 18px 18px 16px;
    border-left-width: 5px;
    border-left-style: solid;
    transition: transform 0.18s, box-shadow 0.18s;
    animation: cardIn 0.35s cubic-bezier(0.16,1,0.3,1) both;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .aa-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(59,91,219,0.1);
  }

  .aa-card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }
  .aa-card-id {
    font-size: 14px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.3px;
  }
  .aa-card-desc {
    font-size: 13px;
    color: #6b7280;
    line-height: 1.55;
  }
  .aa-card-location {
    font-size: 12px;
    color: #9ca3af;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* priority pill */
  .aa-priority {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 20px;
    flex-shrink: 0;
  }
  .aa-priority-high   { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }
  .aa-priority-normal { background: #fffbeb; color: #d97706; border: 1px solid #fde68a; }

  /* status chips */
  .aa-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 12.5px;
    font-weight: 600;
    width: fit-content;
  }
  .aa-chip-waiting    { background: #f3f4f6; color: #6b7280; border: 1px solid #e5e7eb; }
  .aa-chip-assigned   { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; }
  .aa-chip-reassigned { background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; }
  .aa-chip-problem    { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; }

  /* reassign controls */
  .aa-reassign-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: center;
    margin-top: 4px;
    padding-top: 12px;
    border-top: 1px solid #f3f4f6;
  }
  .aa-reassign-select {
    flex: 1;
    min-width: 0;
    padding: 9px 32px 9px 12px;
    background: #f8faff;
    border: 1.5px solid #e5e9f8;
    border-radius: 8px;
    color: #111827;
    font-size: 12.5px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239ca3af' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    outline: none;
    cursor: pointer;
    transition: border-color 0.18s;
  }
  .aa-reassign-select:focus { border-color: #3b5bdb; }

  .aa-btn-reassign {
    padding: 9px 16px;
    background: linear-gradient(135deg, #f59e0b, #f97316);
    border: none;
    border-radius: 8px;
    color: #fff;
    font-size: 12.5px;
    font-weight: 700;
    font-family: 'Plus Jakarta Sans', sans-serif;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 3px 10px rgba(245,158,11,0.3);
    transition: transform 0.18s, box-shadow 0.18s;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .aa-btn-reassign:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(245,158,11,0.38); }

  /* empty state */
  .aa-empty {
    background: #fff;
    border-radius: 16px;
    border: 1px solid rgba(59,91,219,0.07);
    padding: 52px 32px;
    text-align: center;
    grid-column: 1 / -1;
  }
  .aa-empty-icon { font-size: 38px; margin-bottom: 12px; }
  .aa-empty-text { font-size: 14px; color: #9ca3af; font-weight: 500; }

  /* reassigned badge */
  .aa-reassigned-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 10.5px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 8px;
    background: #fff7ed;
    color: #c2410c;
    border: 1px solid #fed7aa;
    letter-spacing: 0.3px;
  }
`;

const AdminAssign = () => {

  const [engineers, setEngineers] = useState([]);
  const [openTickets, setOpenTickets] = useState([]);
  const [assignedList, setAssignedList] = useState([]);
  const [problemList, setProblemList] = useState([]);

  const [activeTab, setActiveTab] = useState('UNASSIGNED');

  const [selectedTicketId, setSelectedTicketId] = useState('');
  const [selectedEngineerId, setSelectedEngineerId] = useState('');

  const [reassignEngMap, setReassignEngMap] = useState({});
  const [popup, setPopup] = useState(null);

  const [assignmentCountMap, setAssignmentCountMap] = useState({});

  const adminService = AdminService();

  const showPopup = (m, t = 'success') => setPopup({ message: m, type: t });

  const isReassigned = (a) => (assignmentCountMap[a.ticket?.ticketId] || 0) > 1;

  const getPriority = (priority) => {
    if (priority === 2) return { icon: '🔴', text: 'High', cls: 'aa-priority-high' };
    return { icon: '🟡', text: 'Normal', cls: 'aa-priority-normal' };
  };

  const loadAll = useCallback(async () => {
    const adminId = localStorage.getItem('userId');

    const [engs, open, assignments] = await Promise.all([
      adminService.getAvailableEngineers(),
      adminService.getMyOpenTickets(adminId),
      adminService.getAllAssignments(adminId),
    ]);

    setEngineers(engs || []);

    const countMap = {};
    (assignments || []).forEach((a) => {
      const tId = a.ticket?.ticketId;
      if (tId != null) countMap[tId] = (countMap[tId] || 0) + 1;
    });
    setAssignmentCountMap(countMap);

    const latestMap = {};
    (assignments || []).forEach((a) => {
      const tId = a.ticket?.ticketId;
      if (tId == null) return;
      if (!latestMap[tId] || a.assignmentId > latestMap[tId].assignmentId) {
        latestMap[tId] = a;
      }
    });
    const latestAssignments = Object.values(latestMap);

    const everAssignedIds = new Set(Object.keys(latestMap).map(Number));
    const unassigned = (open || []).filter(
      (t) => t.status === 'OPEN' && !everAssignedIds.has(t.ticketId)
    );
    setOpenTickets(unassigned);

    const problems = latestAssignments.filter(
      (a) =>
        a.status === 'REJECTED' ||
        a.ticket?.status === 'FAILED' ||
        a.ticket?.status === 'DEFERRED'
    );
    setProblemList(problems);

    const problemIds = new Set(problems.map((a) => a.ticket?.ticketId));
    const active = latestAssignments.filter(
      (a) => !problemIds.has(a.ticket?.ticketId)
    );
    setAssignedList(active);

  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { loadAll(); }, [loadAll]);

  const handleAssign = async () => {
    if (!selectedTicketId || !selectedEngineerId) {
      showPopup('Select ticket & engineer', 'error');
      return;
    }
    showPopup('⏳ Assigning...', 'info');
    const res = await adminService.assign(+selectedTicketId, +selectedEngineerId);
    if (res) {
      showPopup('✅ Assigned successfully');
      setSelectedTicketId('');
      setSelectedEngineerId('');
      setActiveTab('ASSIGNED');
      loadAll();
    } else {
      showPopup('❌ Assignment failed', 'error');
    }
  };

  const handleSmartAssign = async () => {
    if (!selectedTicketId) {
      showPopup('Select ticket', 'error');
      return;
    }
    showPopup('⏳ Smart assigning...', 'info');
    const res = await adminService.smartAssign(+selectedTicketId);
    if (res) {
      showPopup(
        `✅ Smart Assigned → ${res.engineer?.user?.name} (ID: ${res.engineer?.engineerId})`
      );
      setSelectedTicketId('');
      setActiveTab('ASSIGNED');
      loadAll();
    } else {
      showPopup('Smart assign failed', 'error');
    }
  };

  const handleReassign = async (ticketId, assignmentId) => {
    const engId = reassignEngMap[assignmentId];
    if (!engId) {
      showPopup('Select engineer', 'error');
      return;
    }
    showPopup('⏳ Reassigning...', 'info');
    const res = await adminService.reassign(ticketId, +engId);
    if (res) {
      showPopup('🔄 Reassigned successfully');
      setReassignEngMap({});
      setActiveTab('ASSIGNED');
      loadAll();
    } else {
      showPopup('❌ Reassign failed', 'error');
    }
  };

  const tabConfig = [
    { key: 'UNASSIGNED', label: '📬 Unassigned', count: openTickets.length,  activeClass: 'aa-tab-unassigned' },
    { key: 'ASSIGNED',   label: '📋 Assigned',   count: assignedList.length,  activeClass: 'aa-tab-assigned'   },
    { key: 'FAILED',     label: '❌ Failed / Deferred', count: problemList.length, activeClass: 'aa-tab-failed' },
  ];

  return (
    <div>
      <style>{globalStyle}</style>
      <AdminMenu />

      {popup && <Popup {...popup} onClose={() => setPopup(null)} />}

      <div className="aa-page">

        {/* ── Page title ── */}
        <div className="aa-page-header">
          <div className="aa-page-title">
            <div className="aa-page-title-icon">📌</div>
            Ticket Assignment
          </div>
        </div>

        {/* ── Assign form card ── */}
        <div className="aa-form-card">
          <div className="aa-form-card-title">
            🎯 Assign a Ticket
          </div>

          <div className="aa-form-row">
            <div className="aa-form-group">
              <label className="aa-label">Ticket</label>
              <select
                className="aa-select"
                value={selectedTicketId}
                onChange={(e) => setSelectedTicketId(e.target.value)}
              >
                <option value="">— Select Ticket —</option>
                {openTickets.map((t) => (
                  <option key={t.ticketId} value={t.ticketId}>
                    #{t.ticketId} – {t.description}
                  </option>
                ))}
              </select>
            </div>

            <div className="aa-form-group">
              <label className="aa-label">Engineer</label>
              <select
                className="aa-select"
                value={selectedEngineerId}
                onChange={(e) => setSelectedEngineerId(e.target.value)}
              >
                <option value="">— Select Engineer —</option>
                {engineers.map((e) => (
                  <option key={e.engineerId} value={e.engineerId}>
                    {e.name} ({e.workload}/10)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="aa-btn-row" style={{ marginTop: 16 }}>
            <button className="aa-btn-assign" onClick={handleAssign}>
              📌 Assign
            </button>
            <button className="aa-btn-smart" onClick={handleSmartAssign}>
              ⚡ Smart Assign
            </button>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="aa-tabs">
          {tabConfig.map(({ key, label, count, activeClass }) => (
            <button
              key={key}
              className={`aa-tab ${activeTab === key ? activeClass : 'aa-tab-inactive'}`}
              onClick={() => setActiveTab(key)}
            >
              {label}
              <span className="aa-tab-count">{count}</span>
            </button>
          ))}
        </div>

        {/* ── Board ── */}
        <div className="aa-board">

          {/* ══ UNASSIGNED ══ */}
          {activeTab === 'UNASSIGNED' && (
            openTickets.length === 0
              ? (
                <div className="aa-empty">
                  <div className="aa-empty-icon">📭</div>
                  <p className="aa-empty-text">No unassigned open tickets.</p>
                </div>
              )
              : openTickets.map((t) => {
                  const p = getPriority(t.priority);
                  return (
                    <div key={t.ticketId} className="aa-card" style={{ borderLeftColor: '#9ca3af' }}>
                      <div className="aa-card-top">
                        <span className="aa-card-id">#{t.ticketId}</span>
                        <span className={`aa-priority ${p.cls}`}>{p.icon} {p.text}</span>
                      </div>
                      <p className="aa-card-desc">{t.description}</p>
                      {t.location && (
                        <p className="aa-card-location">📍 {t.location}</p>
                      )}
                      <span className="aa-chip aa-chip-waiting">
                        📬 Awaiting assignment
                      </span>
                    </div>
                  );
                })
          )}

          {/* ══ ASSIGNED ══ */}
          {activeTab === 'ASSIGNED' && (
            assignedList.length === 0
              ? (
                <div className="aa-empty">
                  <div className="aa-empty-icon">📋</div>
                  <p className="aa-empty-text">No active assignments.</p>
                </div>
              )
              : assignedList.map((a) => {
                  const p = getPriority(a.ticket?.priority);
                  const reassigned = isReassigned(a);
                  return (
                    <div
                      key={a.assignmentId}
                      className="aa-card"
                      style={{ borderLeftColor: reassigned ? '#f97316' : '#3b5bdb' }}
                    >
                      <div className="aa-card-top">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="aa-card-id">#{a.ticket?.ticketId}</span>
                          {reassigned && (
                            <span className="aa-reassigned-badge">🔄 Reassigned</span>
                          )}
                        </div>
                        <span className={`aa-priority ${p.cls}`}>{p.icon} {p.text}</span>
                      </div>
                      <p className="aa-card-desc">{a.ticket?.description}</p>
                      {a.ticket?.location && (
                        <p className="aa-card-location">📍 {a.ticket.location}</p>
                      )}
                      <span className={`aa-chip ${reassigned ? 'aa-chip-reassigned' : 'aa-chip-assigned'}`}>
                        {reassigned ? '🔄' : '👷'} {a.engineer?.user?.name}
                        <span style={{ opacity: 0.6, fontSize: 11 }}>
                          · ID {a.engineer?.engineerId}
                        </span>
                      </span>
                    </div>
                  );
                })
          )}

          {/* ══ FAILED / DEFERRED ══ */}
          {activeTab === 'FAILED' && (
            problemList.length === 0
              ? (
                <div className="aa-empty">
                  <div className="aa-empty-icon">✅</div>
                  <p className="aa-empty-text">No failed or deferred tickets.</p>
                </div>
              )
              : problemList.map((a) => {
                  const p = getPriority(a.ticket?.priority);
                  const statusLabel =
                    a.ticket?.status === 'DEFERRED' ? '⏸ Deferred'
                    : a.status === 'REJECTED'        ? '🚫 Rejected'
                    : '❌ Failed';

                  return (
                    <div
                      key={a.assignmentId}
                      className="aa-card"
                      style={{ borderLeftColor: '#dc2626' }}
                    >
                      <div className="aa-card-top">
                        <span className="aa-card-id">#{a.ticket?.ticketId}</span>
                        <span className={`aa-priority ${p.cls}`}>{p.icon} {p.text}</span>
                      </div>
                      <p className="aa-card-desc">{a.ticket?.description}</p>
                      {a.ticket?.location && (
                        <p className="aa-card-location">📍 {a.ticket.location}</p>
                      )}
                      <span className="aa-chip aa-chip-problem">
                        {statusLabel} — {a.engineer?.user?.name}
                        <span style={{ opacity: 0.6, fontSize: 11 }}>
                          · ID {a.engineer?.engineerId}
                        </span>
                      </span>

                      {/* Reassign controls */}
                      <div className="aa-reassign-row">
                        <select
                          className="aa-reassign-select"
                          value={reassignEngMap[a.assignmentId] || ''}
                          onChange={(e) =>
                            setReassignEngMap((prev) => ({
                              ...prev,
                              [a.assignmentId]: e.target.value,
                            }))
                          }
                        >
                          <option value="">— Select Engineer —</option>
                          {engineers.map((e) => (
                            <option key={e.engineerId} value={e.engineerId}>
                              {e.name} ({e.workload}/10)
                            </option>
                          ))}
                        </select>

                        <button
                          className="aa-btn-reassign"
                          onClick={() => handleReassign(a.ticket?.ticketId, a.assignmentId)}
                        >
                          🔄 Reassign
                        </button>
                      </div>
                    </div>
                  );
                })
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminAssign;