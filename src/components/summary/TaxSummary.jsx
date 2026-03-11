export default function TaxSummary({ preTaxTotal, totalDiscount, sgst, cgst, igst, isSameState }) {
  return (
    <div className="card">
      <div className="section-title">Summary</div>
      <div className="total-row">
        <span className="total-label">Pre Tax Amount</span>
        <span className="total-val">₹{preTaxTotal.toFixed(2)}</span>
      </div>
      <div className="total-row">
        <span className="total-label">Total Discount</span>
        <span className="total-val" style={{ color: "#dc2626" }}>-₹{totalDiscount.toFixed(2)}</span>
      </div>
      {isSameState ? (
        <>
          <div className="total-row">
            <span className="total-label">SGST</span>
            <span className="total-val tax">₹{sgst.toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span className="total-label">CGST</span>
            <span className="total-val tax">₹{cgst.toFixed(2)}</span>
          </div>
        </>
      ) : (
        <div className="total-row">
          <span className="total-label">IGST</span>
          <span className="total-val tax">₹{igst.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}
