import { useState, useRef } from "react";
import AddCustomerModal      from "./AddCustomerModal";
import ShippingAddressModal  from "./ShippingAddressModal";

export default function CustomerDetails({
  customers, custSearch, setCustSearch,
  showCustDrop, setShowCustDrop,
  selectCustomer, customerDetail, onCustomerAdded,
}) {
  const [showAddModal,     setShowAddModal]     = useState(false);
  const [showShipModal,    setShowShipModal]    = useState(false);
  const [shippingOverride, setShippingOverride] = useState(null);
  const debounceRef = useRef(null);

  const filtered =
    custSearch.length >= 2
      ? customers.filter(
          (c) =>
            c.name.toLowerCase().includes(custSearch.toLowerCase()) ||
            String(c.contact).includes(custSearch)
        )
      : [];

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setCustSearch(val);
    clearTimeout(debounceRef.current);
    if (val.length >= 2) {
      debounceRef.current = setTimeout(() => setShowCustDrop(true), 200);
    } else {
      setShowCustDrop(false);
    }
  };

  return (
    <>
      <div className="card">
        <div className="section-title required">Customer Details</div>

        <div style={{ position: "relative", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              className="fd-input"
              placeholder="Search customer (min. 2 characters)..."
              value={custSearch}
              onChange={handleSearchChange}
              onFocus={() => { if (custSearch.length >= 2) setShowCustDrop(true); }}
              autoComplete="off"
            />
            <button
              className="fd-btn fd-btn-blue fd-btn-sm"
              style={{ whiteSpace: "nowrap" }}
              onClick={() => setShowAddModal(true)}
            >
              + Customer
            </button>
          </div>

          {custSearch.length > 0 && custSearch.length < 2 && (
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4, paddingLeft: 4 }}>
              Type at least 2 characters to search
            </div>
          )}

          {showCustDrop && custSearch.length >= 2 && (
            <div className="cust-drop">
              {filtered.length > 0 ? filtered.map((c) => (
                <div key={c.id} className="cust-item"
                  onClick={() => { selectCustomer(c.id, c.name); setShippingOverride(null); setShowCustDrop(false); }}>
                  <div style={{ fontWeight: 600 }}>{c.name.trim()}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>{c.contact}</div>
                </div>
              )) : (
                <div style={{ padding: "12px 14px", fontSize: 13, color: "#94a3b8", textAlign: "center" }}>
                  No customers found
                </div>
              )}
            </div>
          )}

          {showCustDrop && (
            <div style={{ position: "fixed", inset: 0, zIndex: 99 }} onClick={() => setShowCustDrop(false)} />
          )}
        </div>

        {customerDetail ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <AddressBox title="Billing To" detail={customerDetail} />
            <AddressBox
              title="Shipping To"
              detail={customerDetail}
              showChange
              shippingOverride={shippingOverride}
              onChangeClick={() => setShowShipModal(true)}
            />
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: 20, color: "#94a3b8", fontSize: 13 }}>
            Search and select a customer to view details
          </div>
        )}
      </div>

      {showAddModal && (
        <AddCustomerModal
          onSave={(newCust) => { if (onCustomerAdded) onCustomerAdded(newCust); }}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {showShipModal && customerDetail && (
        <ShippingAddressModal
          shipping={shippingOverride || { address: customerDetail.address, area: customerDetail.area, contact: customerDetail.contact }}
          onSave={(data) => setShippingOverride(data)}
          onClose={() => setShowShipModal(false)}
        />
      )}
    </>
  );
}

function AddressBox({ title, detail, showChange, shippingOverride, onChangeClick }) {
  return (
    <div style={{ background: "#f8faff", borderRadius: 10, padding: "14px 16px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", marginBottom: 10, letterSpacing: 0.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {title}
        {showChange && (
          <button className="fd-btn fd-btn-sm"
            style={{ background: "#e0e7ff", color: "#4338ca", padding: "2px 10px", fontSize: 11 }}
            onClick={onChangeClick}>
            Change
          </button>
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
        {!showChange && (
          <>
            <span className="info-label">GST</span>
            <span className="info-val">{detail.gst || "—"}</span>
            <span className="info-label">State</span>
            <span className="info-val">{detail.state}</span>
          </>
        )}
        {showChange && (
          <>
            <span className="info-label">Area</span>
            <span className="info-val">{shippingOverride ? shippingOverride.area : detail.area}</span>
          </>
        )}
      </div>
    </div>
  );
}
