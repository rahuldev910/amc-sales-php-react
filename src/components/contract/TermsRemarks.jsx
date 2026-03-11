import { useEffect } from "react";

export default function TermsRemarks({ terms, termsName, setTermsName, termsDesc, setTermsDesc, remarks, setRemarks }) {
  useEffect(() => {
    const obj = terms.find((t) => t.id === termsName);
    if (obj) setTermsDesc(obj.description.replace(/<[^>]*>/g, ""));
    else setTermsDesc("");
  }, [termsName, terms, setTermsDesc]);

  return (
    <div className="card">
      <div className="section-title">Terms & Remarks</div>

      <div style={{ marginBottom: 14 }}>
        <label className="label">Remarks</label>
        <textarea
          className="fd-input"
          rows={2}
          placeholder="Remarks..."
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          style={{ resize: "vertical" }}
        />
      </div>

      <div style={{ marginBottom: 14 }}>
        <label className="label required">Terms Name</label>
        <select className="fd-select" value={termsName} onChange={(e) => setTermsName(e.target.value)}>
          <option value="">Select Terms</option>
          {terms.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>

      {termsDesc && (
        <div style={{ background: "#f8faff", border: "1px solid #e0e7ff", borderRadius: 8, padding: "12px 14px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", marginBottom: 6, letterSpacing: 0.5 }}>
            Terms Description
          </div>
          <p style={{ fontSize: 13, color: "#334155", lineHeight: 1.6 }}>{termsDesc}</p>
        </div>
      )}
    </div>
  );
}
