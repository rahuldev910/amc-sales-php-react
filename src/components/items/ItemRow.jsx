import { useState, useRef } from "react";
import { calcRow } from "../../utils/calcUtils";
import SerialNumberModal from "../ui/SerialNumberModal";

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);

export default function ItemRow({ row, idx, items, onUpdate, onSelectItem, onRemove }) {
  const [showDrop,    setShowDrop]    = useState(false);
  const [search,      setSearch]      = useState(row.itemName || "");
  const [showSrModal, setShowSrModal] = useState(false);
  const debounceRef = useRef(null);

  const filtered =
    search.length >= 2
      ? items.filter(
          (i) =>
            i.itemname.toLowerCase().includes(search.toLowerCase()) ||
            (i.partcode || "").toLowerCase().includes(search.toLowerCase())
        )
      : [];

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    onUpdate("itemName", val);
    clearTimeout(debounceRef.current);
    if (val.length >= 2) {
      debounceRef.current = setTimeout(() => setShowDrop(true), 200);
    } else {
      setShowDrop(false);
    }
  };

  const calc = calcRow(row);
  const qty  = parseInt(row.qty) || 1;

  const serialLabel = Array.isArray(row.serials) && row.serials.some(Boolean)
    ? `${row.serials.filter(Boolean).length}/${qty} S/N`
    : "SR. NO.";

  return (
    <>
      <tr>
        <td style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>{idx + 1}</td>

        <td>
          <div className="item-select-wrap">
            <input
              className="row-input"
              placeholder="Search item (2+ chars)..."
              value={search}
              onFocus={() => { if (search.length >= 2) setShowDrop(true); }}
              onChange={handleSearchChange}
              autoComplete="off"
            />
            {showDrop && (
              <div className="item-drop">
                {filtered.length > 0 ? filtered.map((i) => (
                  <div key={i.id} className="item-drop-item"
                    onClick={() => { setSearch(i.itemname); setShowDrop(false); onSelectItem(i.id, i.itemname); }}>
                    <div style={{ fontWeight: 600 }}>{i.itemname}</div>
                    {i.partcode && <div style={{ fontSize: 11, color: "#94a3b8" }}>{i.partcode}</div>}
                  </div>
                )) : (
                  <div style={{ padding: "10px 12px", fontSize: 12, color: "#94a3b8" }}>
                    {search.length < 2 ? "Type 2+ chars to search" : "No items found"}
                  </div>
                )}
              </div>
            )}
            {showDrop && <div style={{ position: "fixed", inset: 0, zIndex: 79 }} onClick={() => setShowDrop(false)} />}
          </div>
        </td>

        <td>
          <input className="row-input" type="number" min="1" value={row.qty}
            onChange={(e) => { onUpdate("qty", e.target.value); onUpdate("serials", []); }}
            style={{ width: 60 }} />
        </td>

        <td>
          <select className="row-input" value={row.rateType} onChange={(e) => onUpdate("rateType", e.target.value)} style={{ width: 100 }}>
            <option>W.O. TAX</option>
            <option>W. TAX</option>
          </select>
        </td>

        <td><input className="row-input" type="number" value={row.gst} onChange={(e) => onUpdate("gst", e.target.value)} style={{ width: 60 }} /></td>
        <td><input className="row-input" type="number" value={row.rate} onChange={(e) => onUpdate("rate", e.target.value)} style={{ width: 80 }} /></td>

        <td>
          <select className="row-input" value={row.discType} onChange={(e) => onUpdate("discType", e.target.value)} style={{ width: 100 }}>
            <option value="FIXED">FIXED(₹)</option>
            <option value="PERCENTAGE">PERCENTAGE</option>
          </select>
        </td>

        <td><input className="row-input" type="number" value={row.discount} onChange={(e) => onUpdate("discount", e.target.value)} style={{ width: 80 }} /></td>

        <td style={{ fontWeight: 700, color: "#1e3a5f", fontFamily: "'DM Mono',monospace", fontSize: 13, whiteSpace: "nowrap" }}>
          ₹{calc.total.toFixed(2)}
        </td>

        <td><input className="row-input" type="number" value={row.wtyMo} onChange={(e) => onUpdate("wtyMo", e.target.value)} style={{ width: 60 }} /></td>

        <td>
          <button
            onClick={() => setShowSrModal(true)}
            style={{ background: "#1e3a5f", border: "none", borderRadius: 6, padding: "6px 10px", cursor: "pointer", color: "#fff", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", fontFamily: "'DM Sans',sans-serif", letterSpacing: 0.3 }}>
            {serialLabel}
          </button>
        </td>

        <td style={{ textAlign: "center" }}>
          <button onClick={onRemove}
            style={{ background: "#fee2e2", border: "none", borderRadius: 6, padding: "6px 8px", cursor: "pointer", color: "#dc2626", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <TrashIcon />
          </button>
        </td>
      </tr>

      {showSrModal && (
        <SerialNumberModal
          qty={qty}
          existingSerials={row.serials || []}
          onSave={(serials) => onUpdate("serials", serials)}
          onClose={() => setShowSrModal(false)}
        />
      )}
    </>
  );
}
