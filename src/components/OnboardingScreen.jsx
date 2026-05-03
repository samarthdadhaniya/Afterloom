import React, { useState } from 'react';

export function OnboardingScreen({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    relation: 'spouse',
    aadhaar: '',
    name: '',
    pan: '',
    dc: '',
    dod: ''
  });

  const handleNext = (n) => setCurrentStep(n);

  const formatAadhaar = (val) => {
    let v = val.replace(/\D/g, '').slice(0, 12);
    return v.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
  };

  const handleStartLoading = () => {
    onComplete({ name: formData.name || 'Rajesh Kumar Mehta' });
  };

  return (
    <div id="screen-onboard" className="screen active">
      <div className="onboard-left">
        <div className="left-logo">
          <div className="logo-mark" style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px' }}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            Afterloom
          </div>
          <div className="logo-tag">Estate Navigator</div>
        </div>
        <div className="left-headline">
          <h2>Everything handled.<br/>When it matters most.</h2>
          <p>Afterloom connects to 40+ government systems and service providers to automatically handle what needs to happen after a loved one passes.</p>
        </div>
        <div className="left-stats">
          <div className="stat-item">
            <div className="stat-num">40+</div>
            <div className="stat-label">Tasks automated</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">72h</div>
            <div className="stat-label">vs. months manually</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">₹0</div>
            <div className="stat-label">Legal fees saved</div>
          </div>
        </div>
      </div>

      <div className="onboard-right">
        <div className="intake-card animate-up">
          <div className="intake-step-bar" id="step-bar">
            {[0, 1, 2, 3].map((step, i) => (
              <React.Fragment key={step}>
                <div className={`step-dot ${currentStep === step ? 'active' : currentStep > step ? 'done' : ''}`}>
                  {currentStep > step ? '✓' : step + 1}
                </div>
                {i < 3 && <div className="step-line"></div>}
              </React.Fragment>
            ))}
          </div>

          {currentStep === 0 && (
            <div id="step-0" className="animate-up">
              <div className="intake-header">
                <div className="intake-eyebrow">Getting started</div>
                <div className="intake-title">Your relationship to the estate</div>
                <div className="intake-body">Please select your role. This helps Afterloom determine your legal authority and what actions you can take on behalf of the estate.</div>
              </div>
              <div className="radio-grid" style={{ marginBottom: '1.5rem' }}>
                {[
                  { id: 'spouse', icon: '💑', title: 'Spouse / Partner', desc: 'Widowed, executor rights' },
                  { id: 'child', icon: '👨‍👩‍👦', title: 'Child / Sibling', desc: 'Legal heir, next of kin' },
                  { id: 'nominee', icon: '📋', title: 'Nominee / Executor', desc: 'Named in will or policy' },
                  { id: 'other', icon: '👤', title: 'Other relative', desc: 'Extended family' }
                ].map((opt) => (
                  <div key={opt.id} className={`radio-card ${formData.relation === opt.id ? 'selected' : ''}`} onClick={() => setFormData({ ...formData, relation: opt.id })}>
                    <div className="rc-icon">{opt.icon}</div>
                    <div className="rc-title">{opt.title}</div>
                    <div className="rc-desc">{opt.desc}</div>
                  </div>
                ))}
              </div>
              <button className="btn-primary" onClick={() => handleNext(1)}>
                Continue
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          )}

          {currentStep === 1 && (
            <div id="step-1" className="animate-up">
              <div className="intake-header">
                <div className="intake-eyebrow">Identity verification</div>
                <div className="intake-title">Deceased's Aadhaar number</div>
                <div className="intake-body">This 12-digit number unlocks DigiLocker, UIDAI, and government property records. All data is encrypted end-to-end and never stored beyond your session.</div>
              </div>
              <div className="field-group">
                <div className="field-label">Aadhaar Number</div>
                <input className="field-input" value={formData.aadhaar} onChange={e => setFormData({...formData, aadhaar: formatAadhaar(e.target.value)})} placeholder="XXXX  XXXX  XXXX" maxLength="14" />
                <div className="field-hint">Format: 4821 6734 9012 — 12 digits, no dashes</div>
              </div>
              <div className="field-group">
                <div className="field-label">Deceased's full name (as on Aadhaar)</div>
                <input className="field-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Rajesh Kumar Mehta" />
              </div>
              <button className="btn-primary" onClick={() => handleNext(2)}>
                Continue
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button className="btn-ghost" onClick={() => handleNext(0)}>← Back</button>
            </div>
          )}

          {currentStep === 2 && (
            <div id="step-2" className="animate-up">
              <div className="intake-header">
                <div className="intake-eyebrow">Financial & tax records</div>
                <div className="intake-title">PAN card number</div>
                <div className="intake-body">Links to the Income Tax portal, SEBI-registered demat accounts, and bank accounts via the account aggregator framework.</div>
              </div>
              <div className="field-group">
                <div className="field-label">PAN Number</div>
                <input className="field-input" value={formData.pan} onChange={e => setFormData({...formData, pan: e.target.value.toUpperCase()})} placeholder="ABCDE1234F" style={{textTransform: 'uppercase'}} maxLength="10" />
                <div className="field-hint">10-character alphanumeric identifier</div>
              </div>
              <button className="btn-primary" onClick={() => handleNext(3)}>
                Continue
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button className="btn-ghost" onClick={() => handleNext(1)}>← Back</button>
            </div>
          )}

          {currentStep === 3 && (
            <div id="step-3" className="animate-up">
              <div className="intake-header">
                <div className="intake-eyebrow">Final step</div>
                <div className="intake-title">Death certificate details</div>
                <div className="intake-body">The official certificate issued by the Municipal Corporation or Gram Panchayat. This authorises Afterloom to act on behalf of the estate.</div>
              </div>
              <div className="field-group">
                <div className="field-label">Certificate Number</div>
                <input className="field-input" value={formData.dc} onChange={e => setFormData({...formData, dc: e.target.value})} placeholder="e.g. MH/MUM/2024/DC/44821" />
                <div className="field-hint">Found at the top of the death certificate</div>
              </div>
              <div className="field-group">
                <div className="field-label">Date of death</div>
                <input className="field-input" type="date" value={formData.dod} onChange={e => setFormData({...formData, dod: e.target.value})} />
              </div>
              <button className="btn-primary" onClick={handleStartLoading}>
                Begin secure scan
                <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button className="btn-ghost" onClick={() => handleNext(2)}>← Back</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
