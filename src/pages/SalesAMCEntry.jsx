import { useState, useEffect } from "react";
import { useInvoiceData }  from "../hooks/useInvoiceData";
import { useCustomer }     from "../hooks/useCustomer";
import { useInvoiceRows }  from "../hooks/useInvoiceRows";
import { calcSummary, getGSTSplit } from "../utils/calcUtils";
import { todayISO, addOneYear }     from "../utils/dateUtils";

import TopBar          from "../components/layout/TopBar";
import InvoiceDetails  from "../components/invoice/InvoiceDetails";
import CustomerDetails from "../components/invoice/CustomerDetails";
import ItemsTable      from "../components/items/ItemsTable";
import TaxSummary      from "../components/summary/TaxSummary";
import ChargesTotal    from "../components/summary/ChargesTotal";
import ContractDetails from "../components/contract/ContractDetails";
import TermsRemarks    from "../components/contract/TermsRemarks";
import Toast           from "../components/ui/Toast";
import GlobalStyles    from "../components/ui/GlobalStyles";

export default function SalesAMCEntry() {
  const { invData, customers, items, terms, amcTypes, loading } = useInvoiceData();
  const [allCustomers, setAllCustomers] = useState([]);

  useEffect(() => { setAllCustomers(customers); }, [customers]);

  const [invoiceNo,    setInvoiceNo]    = useState("");
  const [invoiceDate,  setInvoiceDate]  = useState(todayISO());
  const [saleCategory, setSaleCategory] = useState("");
  const [amcTypeId,    setAmcTypeId]    = useState("");

  const customerHook = useCustomer();
  const rowsHook     = useInvoiceRows();

  const [addCharge,  setAddCharge]  = useState(0);
  const [lessCharge, setLessCharge] = useState(0);
  const [roundOff,   setRoundOff]   = useState(false);

  const [contractFrom, setContractFrom] = useState(todayISO());
  const [contractTo,   setContractTo]   = useState(addOneYear(todayISO()));
  const [noService,    setNoService]    = useState(0);
  const [remarks,      setRemarks]      = useState("");
  const [termsName,    setTermsName]    = useState("");
  const [termsDesc,    setTermsDesc]    = useState("");

  const [saving, setSaving] = useState(false);
  const [toast,  setToast]  = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (invData) setInvoiceNo(`${invData.invoice_prefix || ""}${invData.invno || ""}`);
  }, [invData]);

  const companyState  = invData?.company_state?.toUpperCase() || "";
  const customerState = customerHook.customerDetail?.state?.toUpperCase() || "";
  const isSameState   = !!(companyState && customerState && companyState === customerState);

  const { preTaxTotal, totalDiscount, totalTax, roundOffAmt, totalAmount } =
    calcSummary(rowsHook.rows, addCharge, lessCharge, roundOff);

  const { sgst, cgst, igst } = getGSTSplit(totalTax, isSameState);

  const handleCustomerAdded = (newCust) => {
    const tempId = "new_" + Date.now();
    setAllCustomers((prev) => [{ id: tempId, code: tempId, name: newCust.name, contact: newCust.contact }, ...prev]);
    showToast(`Customer "${newCust.name}" added!`);
  };

  const handleSave = async () => {
    if (!customerHook.selectedCustomerId) { showToast("Please select a customer", "error"); return; }
    if (!saleCategory) { showToast("Please select a type", "error"); return; }
    if (saleCategory === "AMC" && !amcTypeId) { showToast("Please select AMC type", "error"); return; }
    if (!termsName) { showToast("Please select terms", "error"); return; }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 900));
    setSaving(false);
    showToast("Invoice saved successfully!");
  };

  const handleCancel = () => showToast("Form cleared", "error");

  if (loading)
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
        <GlobalStyles />
        <div className="spinner" />
        <p style={{ color: "#1e3a5f", fontSize: 15 }}>Loading invoice data...</p>
      </div>
    );

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", fontFamily: "'DM Sans', sans-serif" }}>
      <GlobalStyles />
      <Toast toast={toast} />

      <TopBar invoiceNo={invoiceNo} onSave={handleSave} onCancel={handleCancel} saving={saving} />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 20px", display: "flex", flexDirection: "column", gap: 20 }}>

        <div className="grid-2">
          <InvoiceDetails
            invoiceNo={invoiceNo}       setInvoiceNo={setInvoiceNo}
            invoiceDate={invoiceDate}   setInvoiceDate={setInvoiceDate}
            saleCategory={saleCategory} setSaleCategory={setSaleCategory}
            amcTypeId={amcTypeId}       setAmcTypeId={setAmcTypeId}
            amcTypes={amcTypes}
          />
          <CustomerDetails
            customers={allCustomers}
            custSearch={customerHook.custSearch}
            setCustSearch={customerHook.setCustSearch}
            showCustDrop={customerHook.showCustDrop}
            setShowCustDrop={customerHook.setShowCustDrop}
            selectCustomer={customerHook.selectCustomer}
            customerDetail={customerHook.customerDetail}
            onCustomerAdded={handleCustomerAdded}
          />
        </div>

        <ItemsTable
          rows={rowsHook.rows}
          items={items}
          onAddRow={rowsHook.addRow}
          onUpdateRow={rowsHook.updateRow}
          onSelectItem={rowsHook.selectItem}
          onRemoveRow={rowsHook.removeRow}
        />

        <div className="grid-2">
          <TaxSummary
            preTaxTotal={preTaxTotal} totalDiscount={totalDiscount}
            sgst={sgst} cgst={cgst} igst={igst} isSameState={isSameState}
          />
          <ChargesTotal
            addCharge={addCharge}   setAddCharge={setAddCharge}
            lessCharge={lessCharge} setLessCharge={setLessCharge}
            roundOff={roundOff}     setRoundOff={setRoundOff}
            roundOffAmt={roundOffAmt} totalAmount={totalAmount}
          />
        </div>

        <div className="grid-2">
          <ContractDetails
            contractFrom={contractFrom} setContractFrom={setContractFrom}
            contractTo={contractTo}     setContractTo={setContractTo}
            noService={noService}       setNoService={setNoService}
          />
          <TermsRemarks
            terms={terms}
            termsName={termsName} setTermsName={setTermsName}
            termsDesc={termsDesc} setTermsDesc={setTermsDesc}
            remarks={remarks}     setRemarks={setRemarks}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, paddingBottom: 24 }}>
          <button className="fd-btn fd-btn-ghost" onClick={handleCancel}>Cancel</button>
          <button className="fd-btn fd-btn-primary" onClick={handleSave} disabled={saving} style={{ minWidth: 120 }}>
            {saving ? "Saving..." : "Save Invoice"}
          </button>
        </div>

      </div>
    </div>
  );
}
