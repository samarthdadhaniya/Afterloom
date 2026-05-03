export function Modal({ isOpen, pendingAction, onClose, onConfirm }) {
  if (!isOpen || !pendingAction) return null;

  return (
    <div className="modal-overlay open" id="modal-overlay" onClick={(e) => {
      if (e.target.id === 'modal-overlay') onClose();
    }}>
      <div className="modal-box">
        <div className="modal-icon" id="modal-icon">📤</div>
        <div className="modal-title" id="modal-title">{pendingAction.item.primary}</div>
        <div className="modal-body" id="modal-body">
          This will send an official request to the relevant authority on behalf of the estate. Afterloom will track progress and notify you of any updates or documents required.
        </div>
        <div className="modal-meta" id="modal-meta">
          <strong>Account:</strong> {pendingAction.item.name}<br/>
          <strong>Provider:</strong> {pendingAction.item.detail.split('·')[0].trim()}<br/>
          <strong>Action:</strong> {pendingAction.item.primary}
        </div>
        <div className="modal-actions">
          <button className="btn-modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-modal-confirm" id="modal-confirm-btn" onClick={onConfirm}>Send request</button>
        </div>
      </div>
    </div>
  );
}
