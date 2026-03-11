import { useState, useRef, useEffect } from "react";
import { createPortal }  from "react-dom";
import { calcRow }       from "../../utils/calcUtils.js";
import SerialNumberModal from "../ui/SerialNumberModal.jsx";

const TrashIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
  </svg>
);

export default function ItemRow({ row, idx, items, onUpdate, onSelectItem, onRemove }) {
  const [open,        setOpen]        = useState(false);
  const [search,      setSearch]      = useState("");
  const [pos,         setPos]         = useState({ top: 0, left: 0, width: 240 });
  const [showSrModal, setShowSrModal] = useState(false);

  const cellRef  = useRef(null);
  const inputRef = useRef(null);
  const rafRef   = useRef(null);
  const dropId   = `idr-${row.id}`;

  /* Continuously track anchor position while open — survives scroll & resize */
  useEffect(() => {
    if (!open) return;
    const track = () => {
      if (cellRef.current) {
        const r = cellRef.current.getBoundingClientRect();
        setPos({ top: r.bottom + 4, left: r.left, width: Math.max(r.width, 240) });
      }
      rafRef.current = requestAnimationFrame(track);
    };
    rafRef.current = requestAnimationFrame(track);
    return () => cancelAnimationFrame(rafRef.current);
  }, [open]);

  const openDrop = () => {
    setSearch("");
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  const pick = (id, name) => { setOpen(false); setSearch(""); onSelectItem(id, name); };

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (!cellRef.current?.contains(e.target) &&
          !document.getElementById(dropId)?.contains(e.target)) {
        setOpen(false); setSearch("");
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open, dropId]);

  const filtered = search.trim()
    ? items.filter(i =>
        i.itemname.toLowerCase().includes(search.toLowerCase()) ||
        (i.partcode || "").toLowerCase().includes(search.toLowerCase()))
    : items;

  const calc        = calcRow(row);
  const qty         = parseInt(row.qty) || 1;
  const serialLabel = Array.isArray(row.serials) && row.serials.some(Boolean)
    ? `${row.serials.filter(Boolean).length}/${qty} S/N` : "SR. NO.";

  return (
    <>
      <tr>
        <td style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
          {idx + 1}
        </td>

        <td>
          <div ref={cellRef} style={{ position: "relative", minWidth: 200 }}>
            {!open && (
              <button type="button" onClick={openDrop} style={{
                width: "100%", border: "1.5px solid #dce6f0", borderRadius: 7,
                padding: "7px 28px 7px 10px", fontSize: 13,
                color: row.itemName ? "#1e3a5f" : "#94a3b8",
                background: "#fff", textAlign: "left", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontWeight: row.itemName ? 600 : 400,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                position: "relative", outline: "none",
              }}>
                {row.itemName || "Select Item"}
                <span style={{ position: "absolute", right: 9, top: "50%",
                  transform: "translateY(-50%)", pointerEvents: "none", opacity: 0.5 }}>
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="#1e3a5f">
                    <path d="M6 8L1 3h10z"/>
                  </svg>
                </span>
              </button>
            )}
            {open && (
              <input ref={inputRef} className="row-input"
                placeholder="Type to filter…" value={search}
                onChange={e => setSearch(e.target.value)}
                autoComplete="off"
                style={{ minWidth: 200, borderColor: "#2563eb",
                  boxShadow: "0 0 0 3px rgba(37,99,235,.1)" }}
              />
            )}
          </div>
        </td>

        <td><input className="row-input" type="number" min="1" value={row.qty}
          onChange={e => { onUpdate("qty", e.target.value); onUpdate("serials", []); }}
          style={{ width: 60 }} /></td>
        <td><select className="row-input" value={row.rateType}
          onChange={e => onUpdate("rateType", e.target.value)} style={{ width: 100 }}>
          <option>W.O. TAX</option><option>W. TAX</option>
        </select></td>
        <td><input className="row-input" type="number" value={row.gst}
          onChange={e => onUpdate("gst", e.target.value)} style={{ width: 60 }} /></td>
        <td><input className="row-input" type="number" value={row.rate}
          onChange={e => onUpdate("rate", e.target.value)} style={{ width: 80 }} /></td>
        <td><select className="row-input" value={row.discType}
          onChange={e => onUpdate("discType", e.target.value)} style={{ width: 105 }}>
          <option value="FIXED">FIXED (₹)</option>
          <option value="PERCENTAGE">PERCENTAGE</option>
        </select></td>
        <td><input className="row-input" type="number" value={row.discount}
          onChange={e => onUpdate("discount", e.target.value)} style={{ width: 80 }} /></td>
        <td style={{ fontWeight: 700, color: "#1e3a5f",
          fontFamily: "'DM Mono',monospace", fontSize: 13, whiteSpace: "nowrap" }}>
          ₹{calc.total.toFixed(2)}
        </td>
        <td><input className="row-input" type="number" value={row.wtyMo}
          onChange={e => onUpdate("wtyMo", e.target.value)} style={{ width: 60 }} /></td>
        <td>
          <button onClick={() => setShowSrModal(true)} style={{
            background: "#1e3a5f", border: "none", borderRadius: 6,
            padding: "6px 10px", cursor: "pointer", color: "#fff",
            fontSize: 11, fontWeight: 700, whiteSpace: "nowrap",
            fontFamily: "'DM Sans',sans-serif",
          }}>{serialLabel}</button>
        </td>
        <td style={{ textAlign: "center" }}>
          <button onClick={onRemove} style={{
            background: "#fee2e2", border: "none", borderRadius: 6,
            padding: "6px 8px", cursor: "pointer", color: "#dc2626",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}><TrashIcon /></button>
        </td>
      </tr>

      {open && createPortal(
        <div id={dropId} style={{
          position: "fixed", top: pos.top, left: pos.left, width: pos.width,
          background: "#fff", border: "1.5px solid #c7d6e8", borderRadius: 10,
          boxShadow: "0 12px 36px rgba(30,58,95,0.18)",
          zIndex: 9999, maxHeight: 260, overflowY: "auto",
        }}>
          {filtered.length > 0
            ? filtered.map(i => (
                <div key={i.id}
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => pick(i.id, i.itemname)}
                  style={{ padding: "10px 14px", cursor: "pointer",
                    borderBottom: "1px solid #f1f5f9" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#eff6ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                >
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#1e3a5f" }}>{i.itemname}</div>
                  {i.partcode && <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{i.partcode}</div>}
                </div>
              ))
            : <div style={{ padding: "12px 14px", fontSize: 13, color: "#94a3b8", textAlign: "center" }}>
                No items found
              </div>
          }
        </div>,
        document.body
      )}

      {showSrModal && (
        <SerialNumberModal qty={qty} existingSerials={row.serials || []}
          onSave={serials => onUpdate("serials", serials)}
          onClose={() => setShowSrModal(false)}
        />
      )}
    </>
  );
}
