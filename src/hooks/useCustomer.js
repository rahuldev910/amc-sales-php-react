import { useState, useEffect } from "react";
import { fetchCustomerDetail } from "../services/api";

export const useCustomer = () => {
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [customerDetail,     setCustomerDetail]     = useState(null);
  const [custSearch,         setCustSearch]         = useState("");
  const [showCustDrop,       setShowCustDrop]       = useState(false);

  useEffect(() => {
    if (!selectedCustomerId) { setCustomerDetail(null); return; }
    fetchCustomerDetail(selectedCustomerId).then((res) => {
      if (res.status === "true" && res.data?.[0]) setCustomerDetail(res.data[0]);
    });
  }, [selectedCustomerId]);

  const selectCustomer = (id, name) => {
    setSelectedCustomerId(id);
    setCustSearch(name.trim());
    setShowCustDrop(false);
  };

  return {
    selectedCustomerId,
    customerDetail,
    custSearch,
    setCustSearch,
    showCustDrop,
    setShowCustDrop,
    selectCustomer,
  };
};
