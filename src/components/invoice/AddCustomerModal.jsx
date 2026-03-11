import { useState } from "react";

//const FIELD = (label, key, type = "text", placeholder = "", required = false) => ({ label, key, type, placeholder, required });

const GST_TYPES = ["REGISTER", "UNREGISTER", "CONSUMER", "COMPOSITE", "EXEMPTED"];

export default function AddCustomerModal({ onSave, onClose }) {
  const [form, setForm] = useState({
    name: "", aliasName: "", contact: "", address: "", area: "", city: "",
    gstType: "", gst: "", state: "", contPerson: "", contPersonNum: "",
    birthday: "", anniversary: "", email: "", otherDetails: "", openingBalance: "0",
  });

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSave = () => {
    if (!form.name.trim())    { alert("Customer Name is required"); return; }
    if (!form.contact.trim()) { alert("Contact Number is required"); return; }
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box" style={{ width: 740, maxHeight: "90vh" }}>
        <div className="modal-header">
          <span className="modal-title">Add Customer</span>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="modal-body" style={{ padding: "20px", overflowY: "auto", maxHeight: "calc(90vh - 120px)" }}>
          <div className="add-cust-grid">

            <div>
              <label className="label required">Customer Name</label>
              <input className="fd-input" placeholder="Enter Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
            </div>
            <div>
              <label className="label required">Alias Name</label>
              <input className="fd-input" placeholder="Enter Alias Name" value={form.aliasName} onChange={(e) => set("aliasName", e.target.value)} />
            </div>
            <div>
              <label className="label required">Reg. Contact No.</label>
              <input className="fd-input" placeholder="Enter Contact Number" value={form.contact} onChange={(e) => set("contact", e.target.value)} />
            </div>

            <div style={{ gridColumn: "1 / 2", gridRow: "2 / 4" }}>
              <label className="label">Address</label>
              <textarea className="fd-input" rows={4} style={{ resize: "none", height: "100%" }} placeholder="Enter Address" value={form.address} onChange={(e) => set("address", e.target.value)} />
            </div>
            <div>
              <label className="label required">Area</label>
              <div style={{ display: "flex", gap: 6 }}>
                <input className="fd-input" placeholder="Select Option" value={form.area} onChange={(e) => set("area", e.target.value)} />
                <button className="fd-btn fd-btn-blue fd-btn-sm" style={{ whiteSpace: "nowrap" }}>+ Area</button>
              </div>
            </div>
            <div>
              <label className="label required">City</label>
              <div style={{ display: "flex", gap: 6 }}>
                <input className="fd-input" placeholder="Select Option" value={form.city} onChange={(e) => set("city", e.target.value)} />
                <button className="fd-btn fd-btn-blue fd-btn-sm" style={{ whiteSpace: "nowrap" }}>+ City</button>
              </div>
            </div>
            <div>
              <label className="label required">GST Type</label>
              <select className="fd-select" value={form.gstType} onChange={(e) => set("gstType", e.target.value)}>
                <option value="">Select Option</option>
                {GST_TYPES.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="label">GST No.</label>
              <input className="fd-input" placeholder="Enter GST Number" value={form.gst} onChange={(e) => set("gst", e.target.value)} />
            </div>

            <div>
              <label className="label required">Customer State</label>
              <select className="fd-select" value={form.state} onChange={(e) => set("state", e.target.value)}>
                <option value="">Select Option</option>
                {["GUJARAT","MAHARASHTRA","RAJASTHAN","DELHI","KARNATAKA","TAMIL NADU","UTTAR PRADESH","WEST BENGAL"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Contact Person</label>
              <input className="fd-input" placeholder="Enter Contact Person" value={form.contPerson} onChange={(e) => set("contPerson", e.target.value)} />
            </div>
            <div>
              <label className="label">Contact Person No.</label>
              <input className="fd-input" placeholder="Enter Contact Person No." value={form.contPersonNum} onChange={(e) => set("contPersonNum", e.target.value)} />
            </div>

            <div>
              <label className="label">Birthday</label>
              <input className="fd-input" type="date" value={form.birthday} onChange={(e) => set("birthday", e.target.value)} />
            </div>
            <div>
              <label className="label">Anniversary</label>
              <input className="fd-input" type="date" value={form.anniversary} onChange={(e) => set("anniversary", e.target.value)} />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="fd-input" type="email" placeholder="Enter Email" value={form.email} onChange={(e) => set("email", e.target.value)} />
            </div>

            <div style={{ gridColumn: "1 / 3" }}>
              <label className="label">Other Details</label>
              <input className="fd-input" placeholder="Enter Details" value={form.otherDetails} onChange={(e) => set("otherDetails", e.target.value)} />
            </div>
            <div>
              <label className="label required">Opening Balance</label>
              <input className="fd-input" type="number" value={form.openingBalance} onChange={(e) => set("openingBalance", e.target.value)} />
            </div>

          </div>
        </div>

        <div className="modal-footer">
          <button className="fd-btn fd-btn-ghost" onClick={onClose}>Cancel</button>
          <button className="fd-btn fd-btn-primary" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
