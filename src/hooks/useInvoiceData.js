import { useState, useEffect } from "react";
import {
  getSalesInvNo,
  fetchCustomers,
  fetchAllItems,
  fetchTerms,
  fetchAmcTypes,
} from "../services/api";

export const useInvoiceData = () => {
  const [invData,   setInvData]   = useState(null);
  const [customers, setCustomers] = useState([]);
  const [items,     setItems]     = useState([]);
  const [terms,     setTerms]     = useState([]);
  const [amcTypes,  setAmcTypes]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [inv, custs, itms, trms, amc] = await Promise.all([
          getSalesInvNo(),
          fetchCustomers(),
          fetchAllItems(),
          fetchTerms(),
          fetchAmcTypes(),
        ]);
        setInvData(inv);
        setCustomers(Array.isArray(custs) ? custs : []);
        setItems(Array.isArray(itms) ? itms : []);
        setTerms(trms.terms || []);
        setAmcTypes(amc.amctype || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { invData, customers, items, terms, amcTypes, loading, error };
};
