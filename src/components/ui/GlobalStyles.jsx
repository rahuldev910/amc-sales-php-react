export default function GlobalStyles() {
  return (
    <style>{`
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #f0f4f8; font-family: 'DM Sans', sans-serif; }
      input, select, textarea { font-family: 'DM Sans', sans-serif; }

      .fd-input { width:100%; border:1.5px solid #d1dbe8; border-radius:8px; padding:9px 13px; font-size:14px; color:#1e3a5f; background:#fff; outline:none; transition:border 0.2s; }
      .fd-input:focus { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }

      .fd-select { width:100%; border:1.5px solid #d1dbe8; border-radius:8px; padding:9px 13px; font-size:14px; color:#1e3a5f; background:#fff; outline:none; appearance:none; cursor:pointer; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231e3a5f' d='M6 8L1 3h10z'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; }
      .fd-select:focus { border-color:#2563eb; box-shadow:0 0 0 3px rgba(37,99,235,0.1); }

      .fd-btn { border:none; border-radius:8px; padding:9px 18px; font-size:14px; font-weight:600; cursor:pointer; transition:all 0.2s; font-family:'DM Sans',sans-serif; }
      .fd-btn-primary { background:#1e3a5f; color:#fff; }
      .fd-btn-primary:hover { background:#163057; transform:translateY(-1px); box-shadow:0 4px 12px rgba(30,58,95,0.3); }
      .fd-btn-blue { background:#2563eb; color:#fff; }
      .fd-btn-blue:hover { background:#1d4ed8; }
      .fd-btn-sm { padding:6px 12px; font-size:13px; }
      .fd-btn-ghost { background:#fff; color:#64748b; border:1.5px solid #e2e8f0; }

      .card { background:#fff; border-radius:14px; padding:24px; box-shadow:0 1px 4px rgba(0,0,0,0.07); }
      .label { font-size:12px; font-weight:600; color:#64748b; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:6px; display:block; }
      .section-title { font-size:13px; font-weight:700; color:#1e3a5f; text-transform:uppercase; letter-spacing:1px; margin-bottom:16px; padding-bottom:10px; border-bottom:2px solid #e8f0fe; }
      .required::after { content:" *"; color:#dc2626; }

      .info-grid { display:grid; grid-template-columns:auto 1fr; gap:6px 12px; font-size:13px; }
      .info-label { color:#94a3b8; font-weight:500; }
      .info-val { color:#1e3a5f; font-weight:600; }

      .total-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:14px; }
      .total-label { color:#64748b; font-weight:500; }
      .total-val { color:#1e3a5f; font-weight:700; font-family:'DM Mono',monospace; }
      .total-val.tax { color:#2563eb; }

      .toggle { position:relative; display:inline-block; width:40px; height:22px; }
      .toggle input { opacity:0; width:0; height:0; }
      .toggle-slider { position:absolute; inset:0; background:#cbd5e1; border-radius:22px; cursor:pointer; transition:0.3s; }
      .toggle-slider::before { content:""; position:absolute; width:16px; height:16px; left:3px; top:3px; background:#fff; border-radius:50%; transition:0.3s; }
      .toggle input:checked + .toggle-slider { background:#2563eb; }
      .toggle input:checked + .toggle-slider::before { transform:translateX(18px); }

      .cust-drop { position:absolute; top:calc(100% + 4px); left:0; right:0; background:#fff; border:1.5px solid #d1dbe8; border-radius:10px; box-shadow:0 8px 24px rgba(0,0,0,0.12); z-index:100; max-height:240px; overflow-y:auto; }
      .cust-item { padding:10px 14px; cursor:pointer; font-size:14px; color:#1e3a5f; border-bottom:1px solid #f1f5f9; transition:background 0.15s; }
      .cust-item:hover { background:#eff6ff; }
      .cust-item:last-child { border-bottom:none; }

      .table-wrap { overflow-x:auto; }
      table { width:100%; border-collapse:collapse; min-width:900px; }
      thead th { background:#1e3a5f; color:#fff; padding:10px 8px; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:0.5px; white-space:nowrap; }
      tbody tr { border-bottom:1px solid #f1f5f9; transition:background 0.15s; }
      tbody tr:hover { background:#f8faff; }
      tbody td { padding:8px 6px; }

      .row-input { border:1.5px solid #e2e8f0; border-radius:7px; padding:7px 9px; font-size:13px; color:#1e3a5f; background:#fff; outline:none; width:100%; min-width:0; transition:border 0.2s; font-family:'DM Sans',sans-serif; }
      .row-input:focus { border-color:#2563eb; }
      .item-select-wrap { position:relative; min-width:160px; }
      .item-drop { position:absolute; top:calc(100% + 2px); left:0; right:0; background:#fff; border:1.5px solid #d1dbe8; border-radius:8px; box-shadow:0 6px 20px rgba(0,0,0,0.1); z-index:80; max-height:200px; overflow-y:auto; min-width:200px; }
      .item-drop-item { padding:8px 12px; cursor:pointer; font-size:13px; color:#1e3a5f; border-bottom:1px solid #f1f5f9; }
      .item-drop-item:hover { background:#eff6ff; }

      .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
      @media (max-width:768px) { .grid-2 { grid-template-columns:1fr !important; } }

      .spinner { width:48px;height:48px;border:4px solid #dbeafe;border-top-color:#1e3a5f;border-radius:50%;animation:spin 0.8s linear infinite;margin:auto; }
      @keyframes spin { to { transform: rotate(360deg); } }

      .modal-backdrop { position:fixed;inset:0;background:rgba(15,23,42,0.5);z-index:200;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(2px);animation:fadeIn 0.15s ease; }
      .modal-box { background:#fff;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,0.2);display:flex;flex-direction:column;max-height:90vh;overflow:hidden; }
      .modal-header { display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid #f1f5f9; }
      .modal-title { font-size:16px;font-weight:700;color:#1e3a5f; }
      .modal-close { background:none;border:none;cursor:pointer;color:#94a3b8;padding:4px;border-radius:6px;display:flex;align-items:center;justify-content:center;transition:all 0.15s; }
      .modal-close:hover { background:#fee2e2;color:#dc2626; }
      .modal-body { overflow-y:auto; }
      .modal-footer { display:flex;justify-content:flex-end;gap:10px;padding:16px 20px;border-top:1px solid #f1f5f9; }
      @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }

      .add-cust-grid { display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px; }
      @keyframes slideIn { from { transform:translateX(100px); opacity:0; } to { transform:translateX(0); opacity:1; } }
    `}</style>
  );
}
