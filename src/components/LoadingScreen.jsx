import { useEffect, useState } from 'react';
import { SOURCES } from '../data';

export function LoadingScreen({ onComplete }) {
  const [activeSourceIndex, setActiveSourceIndex] = useState(-1);

  useEffect(() => {
    let timeouts = [];
    SOURCES.forEach((src, i) => {
      let t = setTimeout(() => {
        setActiveSourceIndex(i);
      }, src.delay);
      timeouts.push(t);
    });

    let doneTimeout = setTimeout(() => {
      setActiveSourceIndex(SOURCES.length);
      setTimeout(() => {
        onComplete();
      }, 700);
    }, 6200);
    timeouts.push(doneTimeout);

    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div id="screen-loading" className="screen active" style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--white)' }}>
      <div className="loading-container animate-in">
        <div className="loading-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px' }}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          Afterloom
        </div>
        <div className="orbital-loader">
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
          <div className="ring-center"></div>
        </div>
        <div className="loading-title">Fetching linked records</div>
        <div className="loading-sub">Securely connecting to government and financial systems</div>
        <div className="sources-list" id="sources-list">
          {SOURCES.map((src, i) => {
            let status = 'Waiting';
            let itemClass = 'source-item';
            if (activeSourceIndex > i) {
              status = 'Done ✓';
              itemClass += ' done';
            } else if (activeSourceIndex === i) {
              status = 'Connecting…';
              itemClass += ' active';
            }
            return (
              <div key={i} className={itemClass}>
                <div className="src-icon">{src.icon}</div>
                <span>{src.label}</span>
                <span className="src-status">{status}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
