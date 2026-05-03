import { useState } from 'react';
import { CARDS, TIMELINE_DATA } from '../data';
import { Modal } from './Modal';

export function DashboardScreen({ userName, showToast }) {
  const [activeNav, setActiveNav] = useState('All accounts');
  const [doneCount, setDoneCount] = useState(8);
  const [cardsData, setCardsData] = useState(CARDS);
  const [timelineData, setTimelineData] = useState(TIMELINE_DATA);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const openModal = (gridId, idx, item) => {
    setPendingAction({ gridId, idx, item });
    setIsModalOpen(true);
  };

  const confirmAction = () => {
    if (!pendingAction) return;
    const { gridId, idx, item } = pendingAction;
    
    const newCardsData = { ...cardsData };
    const updatedItem = { ...newCardsData[gridId][idx] };
    updatedItem.status = 'inprog';
    newCardsData[gridId][idx] = updatedItem;
    setCardsData(newCardsData);

    const newTimelineItem = {
      type: 'info',
      icon: '📤',
      title: `${item.primary} — ${item.name}`,
      sub: 'Request submitted · Just now'
    };
    setTimelineData([newTimelineItem, ...timelineData]);

    const newDoneCount = doneCount + 1;
    setDoneCount(newDoneCount);

    showToast(`Request sent — ${item.name}`, '✓');
    setIsModalOpen(false);
    setPendingAction(null);
  };

  const pct = Math.round((doneCount / 23) * 100);

  const buildGrid = (id, items) => {
    return (
      <div className="cards-grid" id={`grid-${id}`}>
        {items.map((item, idx) => {
          const sCls = item.status === 'active' ? 's-active' : item.status === 'pending' ? 's-pending' : item.status === 'inprog' ? 's-inprog' : 's-done';
          const sLabel = item.status === 'active' ? 'Active' : item.status === 'pending' ? 'Pending' : item.status === 'inprog' ? 'In Progress' : 'Completed';
          
          return (
            <div key={idx} className={`data-card card-type-${id}`}>
              <div className="dc-row1">
                <div className={`dc-icon-wrap ${item.ic}`}>{item.icon}</div>
                <span className={`status-badge ${sCls}`}>{sLabel}</span>
              </div>
              <div className="dc-name">{item.name}</div>
              <div className="dc-detail">{item.detail}</div>
              <div className="dc-divider"></div>
              <div className="dc-actions">
                {item.status === 'done' ? (
                  <button className="btn-card-state state-done">✓ Completed</button>
                ) : item.status === 'inprog' ? (
                  <button className="btn-card-state state-inprog">⏳ Request sent</button>
                ) : (
                  <>
                    {item.primary && <button className="btn-card-primary" onClick={() => openModal(id, idx, item)}>{item.primary}</button>}
                    {item.secondary && <button className="btn-card-secondary" onClick={() => showToast(`Opening ${item.name} details`, '📋')}>{item.secondary}</button>}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div id="screen-dashboard" className="screen active">
      <div className="topbar">
        <div className="topbar-logo" style={{ display: 'flex', alignItems: 'center' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          Afterloom
        </div>
        <div className="topbar-crumb">
          <span className="crumb-sep">/</span>
          <span>Estate of</span>
          <span className="crumb-sep">—</span>
          <span className="crumb-active">{userName}</span>
        </div>
        <div className="topbar-right">
          <div className="topbar-badge">
            <div className="badge-pulse"></div>
            <span>Live tracking</span>
          </div>
          <div className="topbar-avatar">P</div>
        </div>
      </div>

      <div className="dash-layout">
        <div className="sidebar">
          <div className="sidebar-section-label">Overview</div>
          <div className={`nav-item ${activeNav === 'All accounts' ? 'active' : ''}`} onClick={() => setActiveNav('All accounts')}>
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="9" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="1" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/></svg>
            All accounts
            <span className="nav-count">23</span>
          </div>

          <div className="sidebar-section-label">Categories</div>
          {[
            { id: 'Financial', count: 4, svg: <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><rect x="1" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M1 7h14M5 4V2.5a.5.5 0 011 0V4M10 4V2.5a.5.5 0 011 0V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg> },
            { id: 'Government', count: 4, svg: <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><path d="M8 1L2 4v4c0 3 2.5 5.5 6 7 3.5-1.5 6-4 6-7V4L8 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg> },
            { id: 'Documents', count: 4, svg: <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><path d="M3 2h10v12H3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg> },
            { id: 'Property', count: 2, svg: <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><path d="M2 13L5 10l3 2 6-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><rect x="1" y="1" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.2"/></svg> },
            { id: 'Subscriptions', count: 6, svg: <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/><path d="M8 5v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg> }
          ].map(n => (
            <div key={n.id} className={`nav-item ${activeNav === n.id ? 'active' : ''}`} onClick={() => setActiveNav(n.id)}>
              {n.svg}
              {n.id}
              <span className="nav-count">{n.count}</span>
            </div>
          ))}

          <div className="sidebar-section-label">Actions</div>
          <div className={`nav-item ${activeNav === 'Send requests' ? 'active' : ''}`} onClick={() => setActiveNav('Send requests')}>
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><path d="M8 1v6M5 4l3-3 3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M1 10v4h14v-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Send requests
          </div>
          <div className={`nav-item ${activeNav === 'Activity log' ? 'active' : ''}`} onClick={() => setActiveNav('Activity log')}>
            <svg className="nav-icon" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/><path d="M8 5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="11" r=".7" fill="currentColor"/></svg>
            Activity log
          </div>

          <div className="sidebar-progress">
            <div className="sp-label">
              <span>Resolution progress</span>
              <span>{pct}%</span>
            </div>
            <div className="sp-bar-bg"><div className="sp-bar-fill" style={{ width: `${pct}%` }}></div></div>
            <div className="sp-chips">
              <span className="sp-chip chip-green">{doneCount} done</span>
              <span className="sp-chip chip-amber">5 active</span>
              <span className="sp-chip chip-stone">{23 - doneCount - 5} pending</span>
            </div>
          </div>
        </div>

        <div className="main-content">
          <div className="page-header animate-up">
            <div className="page-title-area">
              <div className="page-eyebrow">Estate overview</div>
              <div className="page-title">{userName}</div>
              <div className="page-sub">23 linked accounts found · Last synced just now</div>
            </div>
            <div className="header-actions">
              <button className="btn-outline" onClick={() => showToast('Generating PDF report…','📄')}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 2h10v12H3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                Export report
              </button>
              <button className="btn-solid" onClick={() => showToast('Drafting notification letters…','✉️')}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M1 4l7 5 7-5M1 4h14v9H1V4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>
                Send all letters
              </button>
            </div>
          </div>

          <div className="summary-strip animate-up" style={{ animationDelay: '.05s' }}>
            <div className="summary-card">
              <div className="sc-label">Total assets found</div>
              <div className="sc-value">₹34.2L</div>
              <div className="sc-sub">Across 4 financial accounts</div>
              <div className="sc-trend trend-up">↗ 2 accounts still pending</div>
            </div>
            <div className="summary-card">
              <div className="sc-label">Tasks completed</div>
              <div className="sc-value">{doneCount}</div>
              <div className="sc-sub">Out of 23 total tasks</div>
              <div className="sc-trend trend-warn">⏳ 5 in progress</div>
            </div>
            <div className="summary-card">
              <div className="sc-label">Est. savings</div>
              <div className="sc-value">₹82K</div>
              <div className="sc-sub">Vs. lawyer + CA fees</div>
              <div className="sc-trend trend-up">↗ Based on similar estates</div>
            </div>
            <div className="summary-card">
              <div className="sc-label">Time to closure</div>
              <div className="sc-value">~18d</div>
              <div className="sc-sub">Estimated remaining</div>
              <div className="sc-trend trend-up">↗ 3x faster than average</div>
            </div>
          </div>

          <div className="data-section animate-up" style={{ animationDelay: '.1s' }}>
            <div className="ds-header">
              <span className="ds-title">Financial accounts</span>
              <div className="ds-line"></div>
              <span className="ds-count">4 accounts</span>
            </div>
            {buildGrid('fin', cardsData.fin)}
          </div>
          <div className="data-section animate-up" style={{ animationDelay: '.13s' }}>
            <div className="ds-header">
              <span className="ds-title">Government & Aadhaar linked</span>
              <div className="ds-line"></div>
              <span className="ds-count">4 records</span>
            </div>
            {buildGrid('gov', cardsData.gov)}
          </div>
          <div className="data-section animate-up" style={{ animationDelay: '.16s' }}>
            <div className="ds-header">
              <span className="ds-title">Documents & Identity</span>
              <div className="ds-line"></div>
              <span className="ds-count">4 documents</span>
            </div>
            {buildGrid('doc', cardsData.doc)}
          </div>
          <div className="data-section animate-up" style={{ animationDelay: '.19s' }}>
            <div className="ds-header">
              <span className="ds-title">Property & Land records</span>
              <div className="ds-line"></div>
              <span className="ds-count">2 properties</span>
            </div>
            {buildGrid('prop', cardsData.prop)}
          </div>
          <div className="data-section animate-up" style={{ animationDelay: '.22s' }}>
            <div className="ds-header">
              <span className="ds-title">Subscriptions & services</span>
              <div className="ds-line"></div>
              <span className="ds-count">6 found</span>
            </div>
            {buildGrid('sub', cardsData.sub)}
          </div>

          <div className="data-section animate-up" style={{ animationDelay: '.25s' }}>
            <div className="ds-header">
              <span className="ds-title">Activity log</span>
              <div className="ds-line"></div>
            </div>
            <div className="activity-panel">
              <div className="ap-header">
                <span className="ap-title">Recent actions</span>
                <span className="ap-all">View all →</span>
              </div>
              <div className="tl">
                {timelineData.map((item, i) => {
                  const typeClass = item.type === 'success' ? 'td-success' : item.type === 'pending' ? 'td-pending' : 'td-info';
                  return (
                    <div key={i} className="tl-row">
                      <div className="tl-left">
                        <div className={`tl-dot-wrap ${typeClass}`}>{item.icon}</div>
                        {i < timelineData.length - 1 && <div className="tl-connector"></div>}
                      </div>
                      <div className="tl-content-wrap">
                        <div className="tl-title">{item.title}</div>
                        <div className="tl-sub">{item.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Modal 
        isOpen={isModalOpen}
        pendingAction={pendingAction}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmAction}
      />
    </div>
  );
}
