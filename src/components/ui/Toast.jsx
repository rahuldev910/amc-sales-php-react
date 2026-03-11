export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div
      style={{
        position: "fixed", top: 20, right: 20,
        padding: "14px 20px", borderRadius: 10,
        fontSize: 14, fontWeight: 600, zIndex: 9999,
        animation: "slideIn 0.3s ease",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        background:  toast.type === "error" ? "#fee2e2" : "#dcfce7",
        color:       toast.type === "error" ? "#dc2626" : "#16a34a",
        border: `1px solid ${toast.type === "error" ? "#fecaca" : "#bbf7d0"}`,
      }}
    >
      {toast.msg}
    </div>
  );
}
