const SALE_CATEGORIES = ["SALES", "AMC", "BOS"];

export default function InvoiceDetails({
  invoiceNo, setInvoiceNo, invoiceDate, setInvoiceDate,
  saleCategory, setSaleCategory, amcTypeId, setAmcTypeId, amcTypes,
}) {
  return (
    <div className="card">
      <div className="section-title">Invoice Details</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div>
          <label className="label required">Invoice Number</label>
          <input className="fd-input" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />
        </div>
        <div>
          <label className="label required">Invoice Date</label>
          <input className="fd-input" type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label className="label required">Type</label>
          <select className="fd-select" value={saleCategory} onChange={(e) => { setSaleCategory(e.target.value); setAmcTypeId(""); }}>
            <option value="">Select Type</option>
            {SALE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {saleCategory === "AMC" && (
          <div>
            <label className="label required">AMC Type</label>
            <select className="fd-select" value={amcTypeId} onChange={(e) => setAmcTypeId(e.target.value)}>
              <option value="">Select AMC Type</option>
              {amcTypes.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}{a.rate ? ` — ₹${a.rate}` : ""}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
