import Toggle from "../ui/Toggle";

export default function ChargesTotal({ addCharge, setAddCharge, lessCharge, setLessCharge, roundOff, setRoundOff, roundOffAmt, totalAmount }) {
  return (
    <div className="card">
      <div className="section-title">Charges & Total</div>

      <div style={{ marginBottom: 12 }}>
        <label className="label">Add Charge</label>
        <input className="fd-input" type="number" value={addCharge} onChange={(e) => setAddCharge(e.target.value)} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label className="label">Less Charge</label>
        <input className="fd-input" type="number" value={lessCharge} onChange={(e) => setLessCharge(e.target.value)} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span className="label" style={{ marginBottom: 0 }}>Round Off</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Toggle checked={roundOff} onChange={(e) => setRoundOff(e.target.checked)} />
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 14, color: "#64748b" }}>
            {roundOffAmt >= 0 ? "+" : ""}{roundOffAmt.toFixed(2)}
          </span>
        </div>
      </div>

      <div style={{ background: "#1e3a5f", borderRadius: 10, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <span style={{ color: "#93c5fd", fontWeight: 700, fontSize: 14, letterSpacing: 0.5 }}>TOTAL AMOUNT</span>
        <span style={{ color: "#fff", fontFamily: "'DM Mono',monospace", fontSize: 22, fontWeight: 700 }}>
          ₹{totalAmount.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
