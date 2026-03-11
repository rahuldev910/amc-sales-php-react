import ItemRow from "./ItemRow";

export default function ItemsTable({ rows, items, onAddRow, onUpdateRow, onSelectItem, onRemoveRow }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div className="section-title" style={{ marginBottom: 0, borderBottom: "none", paddingBottom: 0 }}>
          Items / Services
        </div>
        <button className="fd-btn fd-btn-blue fd-btn-sm" onClick={onAddRow}>+ ADD</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th style={{ width: 36 }}>NO.</th>
              <th>ITEM / SERVICE</th>
              <th style={{ width: 70 }}>QTY</th>
              <th style={{ width: 110 }}>RATE TYPE</th>
              <th style={{ width: 70 }}>GST%</th>
              <th style={{ width: 90 }}>RATE</th>
              <th style={{ width: 110 }}>DISC TYPE</th>
              <th style={{ width: 90 }}>DISCOUNT</th>
              <th style={{ width: 80 }}>TOTAL</th>
              <th style={{ width: 70 }}>WTY/MO</th>
              <th style={{ width: 90 }}>SR. NO.</th>
              <th style={{ width: 50 }}>DEL</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <ItemRow
                key={row.id}
                row={row}
                idx={idx}
                items={items}
                onUpdate={(field, val) => onUpdateRow(row.id, field, val)}
                onSelectItem={(encId, name) => onSelectItem(row.id, encId, name)}
                onRemove={() => onRemoveRow(row.id)}
              />
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={onAddRow}
        style={{ marginTop: 12, width: "100%", padding: 10, background: "#f1f5f9", border: "1.5px dashed #cbd5e1", borderRadius: 8, color: "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s" }}
        onMouseOver={(e) => (e.target.style.background = "#e0e7ff")}
        onMouseOut={(e) => (e.target.style.background = "#f1f5f9")}
      >
        + Add Item
      </button>
    </div>
  );
}
