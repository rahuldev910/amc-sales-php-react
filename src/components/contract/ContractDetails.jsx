import { useState, useEffect } from "react";
import { addOneYear } from "../../utils/dateUtils";

const addDays = (dateStr, days) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
};

const genServiceDates = (contractFrom, count) => {
  const n = parseInt(count) || 0;
  return Array.from({ length: n }, (_, i) => addDays(contractFrom, (i + 1) * 30));
};

export default function ContractDetails({
  contractFrom, setContractFrom, contractTo, setContractTo, noService, setNoService,
}) {
  const [serviceDates, setServiceDates] = useState(() =>
    genServiceDates(contractFrom, noService)
  );

  useEffect(() => {
    setServiceDates(genServiceDates(contractFrom, noService));
  }, [contractFrom, noService]);

  const updateServiceDate = (idx, val) =>
    setServiceDates((prev) => prev.map((d, i) => (i === idx ? val : d)));

  const count = parseInt(noService) || 0;

  return (
    <div className="card">
      <div className="section-title">Contract Details</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
        <div>
          <label className="label">Contract From</label>
          <input
            className="fd-input"
            type="date"
            value={contractFrom}
            onChange={(e) => {
              setContractFrom(e.target.value);
              setContractTo(addOneYear(e.target.value));
            }}
          />
        </div>
        <div>
          <label className="label">Contract To</label>
          <input
            className="fd-input"
            type="date"
            value={contractTo}
            onChange={(e) => setContractTo(e.target.value)}
          />
        </div>
      </div>

      <div style={{ marginBottom: count > 0 ? 20 : 0 }}>
        <label className="label">No. of Service</label>
        <input
          className="fd-input"
          type="number"
          min="0"
          max="52"
          value={noService}
          onChange={(e) => setNoService(e.target.value)}
        />
      </div>

      {count > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12, paddingTop: 4, borderTop: "1px solid #f1f5f9" }}>
            Service Schedule ({count} visits)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {serviceDates.map((date, i) => (
              <div key={i}>
                <label className="label" style={{ fontSize: 10, marginBottom: 3 }}>
                  Service-{i + 1}
                </label>
                <input
                  className="fd-input"
                  type="date"
                  value={date}
                  onChange={(e) => updateServiceDate(i, e.target.value)}
                  style={{ fontSize: 13, padding: "7px 10px" }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
