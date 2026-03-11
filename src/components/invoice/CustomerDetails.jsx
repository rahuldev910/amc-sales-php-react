import { useState, useRef, useEffect } from "react";
import { createPortal }     from "react-dom";
import AddCustomerModal     from "./AddCustomerModal.jsx";
import ShippingAddressModal from "./ShippingAddressModal.jsx";

export default function CustomerDetails({
  customers, custSearch, setCustSearch,
  selectCustomer, customerDetail, onCustomerAdded,
}) {
  const [showAddModal,     setShowAddModal]     = useState(false);
  const [showShipModal,    setShowShipModal]    = useState(false);
  const [shippingOverride, setShippingOverride] = useState(null);
  const [search,           setSearch]           = useState("");
  const [open,             setOpen]             = useState(false);
  const [pos,              setPos]              = useState({ top: 0, left: 0, width: 300 });

  const wrapRef  = useRef(null);
  const inputRef = useRef(null);
  const rafRef   = useRef(null);

  /* Live-track position every animation frame while open */
  useEffect(() => {
    if (!open) return;
    const track = () => {
      if (wrapRef.current) {
        const r = wrapRef.current.getBoundingClientRect();
        setPos({ top: r.bottom + 4, left: r.left, width: r.width });
      }
      rafRef.current = requestAnimationFrame(track);
    };
    rafRef.current = requestAnimationFrame(track);
    return () => cancelAnimationFrame(rafRef.current);
  }, [open]);

  const filtered = search.trim()
    ? customers.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        String(c.contact).includes(search))
    : customers;

  const openDrop = () => {
    setSearch("");
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  const pick = (c) => {
    setOpen(false); setSearch("");
    setCustSearch(c.name.trim());
    setShippingOverride(null);
    selectCustomer(c.id, c.name.trim());
  };

  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (!wrapRef.current?.contains(e.target) &&
          !document.getElementById("cust-drop-portal")?.contains(e.target)) {
        setOpen(false); setSearch("");
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  return (
    <>
      <div className="card">
        <div className="section-title required">Customer Details</div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <div ref={wrapRef} style={{ flex: 1, position: "relative" }}>
            {!open && (
              <button type="button" onClick={openDrop} style={{
                width: "100%", border: "1.5px solid #d1dbe8", borderRadius: 8,
                padding: "9px 34px 9px 13px", fontSize: 14,
                color: custSearch ? "#1e3a5f" : "#94a3b8",
                background: "#fff", textAlign: "left", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontWeight: custSearch ? 600 : 400,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                position: "relative", outline: "none", transition: "border 0.2s",
              }}>
                {custSearch || "Select Customer"}
                <span style={{ position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)", pointerEvents: "none" }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#1e3a5f">
                    <path d="M6 8L1 3h10z"/>
                  </svg>
                </span>
              </button>
            )}
            {open && (
              <input ref={inputRef} className="fd-input"
                placeholder="Type to filter customers…"
                value={search} onChange={e => setSearch(e.target.value)}
                autoComplete="off"
                style={{ borderColor: "#2563eb", boxShadow: "0 0 0 3px rgba(37,99,235,.1)" }}
              />
            )}
          </div>

          <button className="fd-btn fd-btn-blue fd-btn-sm"
            style={{ whiteSpace: "nowrap" }}
            onClick={() => setShowAddModal(true)}>
            + Customer
          </button>
        </div>

        {customerDetail ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <AddressBox title="Billing To" detail={customerDetail} />
            <AddressBox title="Shipping To" detail={customerDetail} showChange
              shippingOverride={shippingOverride}
              onChangeClick={() => setShowShipModal(true)} />
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: 20, color: "#94a3b8", fontSize: 13 }}>
            Search and select a customer to view details
          </div>
        )}
      </div>

      {open && createPortal(
        <div id="cust-drop-portal" style={{
          position: "fixed", top: pos.top, left: pos.left, width: pos.width,
          background: "#fff", border: "1.5px solid #c7d6e8", borderRadius: 10,
          boxShadow: "0 12px 36px rgba(30,58,95,0.18)",
          zIndex: 9999, maxHeight: 260, overflowY: "auto",
        }}>
          {filtered.length > 0
            ? filtered.map(c => (
                <div key={c.id}
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => pick(c)}
                  style={{ padding: "10px 14px", cursor: "pointer",
                    borderBottom: "1px solid #f1f5f9" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#eff6ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                >
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#1e3a5f" }}>{c.name.trim()}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{c.contact}</div>
                </div>
              ))
            : <div style={{ padding: "12px 14px", fontSize: 13, color: "#94a3b8", textAlign: "center" }}>
                No customers found
              </div>
          }
        </div>,
        document.body
      )}

      {showAddModal && (
        <AddCustomerModal
          onSave={c => { if (onCustomerAdded) onCustomerAdded(c); }}
          onClose={() => setShowAddModal(false)}
        />
      )}
      {showShipModal && customerDetail && (
        <ShippingAddressModal
          shipping={shippingOverride || { address: customerDetail.address, area: customerDetail.area, contact: customerDetail.contact }}
          onSave={data => setShippingOverride(data)}
          onClose={() => setShowShipModal(false)}
        />
      )}
    </>
  );
}

function AddressBox({ title, detail, showChange, shippingOverride, onChangeClick }) {
  return (
    <div style={{ background: "#f8faff", borderRadius: 10, padding: "14px 16px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase",
        marginBottom: 10, letterSpacing: 0.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {title}
        {showChange && (
          <button className="fd-btn fd-btn-sm"
            style={{ background: "#e0e7ff", color: "#4338ca", padding: "2px 10px", fontSize: 11 }}
            onClick={onChangeClick}>Change</button>
        )}
      </div>
      <div className="info-grid">
        <span className="info-label">Address</span>
        <span className="info-val" style={{ fontSize: 12 }}>
          {showChange && shippingOverride ? shippingOverride.address : detail.address}
        </span>
        <span className="info-label">Contact</span>
        <span className="info-val">
          {showChange && shippingOverride ? shippingOverride.contact : detail.contact}
        </span>
        {!showChange && (<>
          <span className="info-label">GST</span>
          <span className="info-val">{detail.gst || "—"}</span>
          <span className="info-label">State</span>
          <span className="info-val">{detail.state}</span>
        </>)}
        {showChange && (<>
          <span className="info-label">Area</span>
          <span className="info-val">{shippingOverride ? shippingOverride.area : detail.area}</span>
        </>)}
      </div>
    </div>
  );
}
