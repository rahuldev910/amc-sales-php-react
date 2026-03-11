import { useState } from "react";

export default function ShippingAddressModal({ shipping, onSave, onClose }) {
  const [address, setAddress] = useState(shipping?.address || "");
  const [area,    setArea]    = useState(shipping?.area    || "");
  const [contact, setContact] = useState(shipping?.contact || "");

  return (
    <div className="modal-backdrop">
      <div className="modal-box" style={{ width: 520 }}>
        <div className="modal-header">
          <span className="modal-title">Change Shipping Address</span>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="modal-body" style={{ padding: "20px" }}>
          <div style={{ marginBottom: 14 }}>
            <label className="label">Address</label>
            <textarea
              className="fd-input"
              rows={3}
              style={{ resize: "vertical" }}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label className="label">Area</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input className="fd-input" value={area} onChange={(e) => setArea(e.target.value)} placeholder="Enter area" />
              <button className="fd-btn fd-btn-blue fd-btn-sm" style={{ whiteSpace: "nowrap" }}>+ Area</button>
            </div>
          </div>

          <div>
            <label className="label">Contact</label>
            <input className="fd-input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter contact number" />
          </div>
        </div>

        <div className="modal-footer">
          <button className="fd-btn fd-btn-ghost" onClick={onClose}>Close</button>
          <button
            className="fd-btn fd-btn-primary"
            onClick={() => { onSave({ address, area, contact }); onClose(); }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
