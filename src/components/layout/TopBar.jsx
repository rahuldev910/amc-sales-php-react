export default function TopBar({ onSave, onCancel, saving }) {
  return (
    <div style={{
      background: "#1e3a5f", padding: "0 32px", height: 60,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 50,
      boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
    }}>
      <span style={{ color: "#fff", fontSize: 16, fontWeight: 700, letterSpacing: 0.5 }}>
        SALES AND AMC ENTRY
      </span>
      <div style={{ display: "flex", gap: 10 }}>
        <button
          className="fd-btn"
          style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button className="fd-btn fd-btn-blue" onClick={onSave} disabled={saving} style={{ minWidth: 80 }}>
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
