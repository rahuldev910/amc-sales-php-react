import { useState } from "react";
import { emptyRow } from "../utils/calcUtils";
import { fetchItemMaster } from "../services/api";

export const useInvoiceRows = () => {
  const [rows, setRows] = useState([emptyRow()]);

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);

  const removeRow = (id) =>
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));

  const updateRow = (id, field, value) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));

  const selectItem = async (rowId, itemEncId, itemName) => {
    updateRow(rowId, "itemId",   itemEncId);
    updateRow(rowId, "itemName", itemName);
    const data = await fetchItemMaster(itemEncId);
    if (data.status === "true" && data.data?.[0]) {
      const item = data.data[0];
      setRows((prev) =>
        prev.map((r) =>
          r.id === rowId
            ? {
                ...r,
                itemId:   itemEncId,
                itemName,
                gst:   parseFloat(item.gst)      || 0,
                rate:  parseFloat(item.sal_rate) || 0,
                wtyMo: parseFloat(item.warranty) || 0,
              }
            : r
        )
      );
    }
  };

  return { rows, addRow, removeRow, updateRow, selectItem };
};
