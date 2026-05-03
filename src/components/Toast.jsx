export function Toast({ messages }) {
  return (
    <div className="toast-stack" id="toast-stack">
      {messages.map((msg) => (
        <div key={msg.id} className="toast-item">
          <span className="toast-icon">{msg.icon}</span>
          <span className="toast-msg">{msg.text}</span>
        </div>
      ))}
    </div>
  );
}
