import { useState, useEffect } from "react";

export default function SerialNumberModal({ qty, existingSerials = [], onSave, onClose }) {
  const count = parseInt(qty) || 1;
  const [serials, setSerials] = useState(() => {
    const arr = Array.from({ length: count }, (_, i) => existingSerials[i] || "");
    return arr;
  });

  useEffect(() => {
    setSerials(Array.from({ length: count }, (_, i) => existingSerials[i] || ""));
  }, [count,existingSerials]);

  const updateSerial = (idx, val) =>
    setSerials((prev) => prev.map((s, i) => (i === idx ? val : s)));

  return (
    <div className="modal-backdrop">
      <div className="modal-box" style={{ width: 420 }}>
        <div className="modal-header">
          <span className="modal-title">Add Serial Numbers</span>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="modal-body" style={{ maxHeight: 360, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          {serials.map((s, i) => (
            <div key={i}>
              <label className="label" style={{ marginBottom: 4 }}>Serial Number {i + 1}</label>
              <input
                className="fd-input"
                placeholder={`Enter Serial Number ${i + 1}`}
                value={s}
                onChange={(e) => updateSerial(i, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button className="fd-btn fd-btn-ghost" onClick={onClose}>Close</button>
          <button className="fd-btn fd-btn-primary" onClick={() => { onSave(serials); onClose(); }}>Save</button>
        </div>
      </div>
    </div>
  );
}
