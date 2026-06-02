import React, { useEffect, useState } from 'react';
import AdminMenu from '../menu/AdminMenu';
import AdminService from '../../services/AdminService';
import Popup from '../shared/PopUp';

const AdminEngineers = () => {

  const [engineers, setEngineers] = useState([]);
  const [onLeave, setOnLeave] = useState([]);
  const [popup, setPopup] = useState(null);

  const adminService = AdminService();

  const loadData = async () => {
    const [avail, leave] = await Promise.all([
      adminService.getAvailableEngineers(),
      adminService.getEngineersOnLeave()
    ]);

    setEngineers(avail || []);
    setOnLeave(leave || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  // ✅ WORKLOAD BAR (UPDATED FOR 10 SCALE)
  const workloadBar = (workload) => {
    const MAX = 10;
    const pct = (workload / MAX) * 100;

    const color =
      workload >= 10 ? '#f44336' :  // Full
      workload >= 7 ? '#ff9800' :   // Busy
      '#4caf50';                    // Available

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 8, background: '#eee', borderRadius: 4 }}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: color,
              borderRadius: 4
            }}
          />
        </div>
        <span style={{
          fontSize: 12,
          color,
          fontWeight: 700,
          minWidth: 40
        }}>
          {workload}/{MAX}
        </span>
      </div>
    );
  };

  return (
    <div>
      <AdminMenu />

      {popup && (
        <Popup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}

      <div className="page">

        <h2>Available Engineers</h2>

        {/* ✅ FIXED DESCRIPTION */}
        <p style={{ color: '#777', fontSize: 13, marginBottom: 14 }}>
          Engineers shown here are available today (not on leave) and have capacity (workload &lt; 10).
        </p>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Experience</th>
              <th>Skills</th>
              <th>Workload</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {engineers.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', color: '#888' }}>
                  No available engineers today.
                </td>
              </tr>
            )}

            {engineers.map(e => (
              <tr key={e.engineerId}>
                <td>#{e.engineerId}</td>

                <td><b>{e.name}</b></td>

                <td>{e.email}</td>

                <td>{e.experience} yrs</td>

                <td>{e.skillSet || '—'}</td>

                {/* ✅ WORKLOAD BAR */}
                <td style={{ minWidth: 160 }}>
                  {workloadBar(e.workload)}
                </td>

                {/* ✅ FIXED STATUS LOGIC */}
                <td>
                  <span className={`badge ${
                    e.workload >= 10
                      ? 'badge-failed'     
                      : e.workload >= 7
                      ? 'badge-inprogress'
                      : 'badge-completed' 
                  }`}>
                    {
                      e.workload >= 10
                        ? 'Full'
                        : e.workload >= 7
                        ? 'Busy'
                        : 'Available'
                    }
                  </span>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        <h2 style={{ marginTop: 28 }}>Engineers on Leave Today</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {onLeave.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', color: '#888' }}>
                  No engineers on leave today.
                </td>
              </tr>
            )}

            {onLeave.map(e => (
              <tr key={e.engineerId} style={{ background: '#fff3e0' }}>
                <td>#{e.engineerId}</td>
                <td>{e.name} 🏖️</td>
                <td>{e.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default AdminEngineers;