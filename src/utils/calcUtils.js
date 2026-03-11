export const emptyRow = () => ({
  id: Math.random().toString(36).slice(2),
  itemId:   "",
  itemName: "",
  qty:      1,
  rateType: "W.O. TAX",
  gst:      0,
  rate:     0,
  discType: "FIXED",
  discount: 0,
  wtyMo:    0,
  srNo:     "",
  serials:  [],
  total:    0,
  preTax:   0,
  taxAmt:   0,
  discAmt:  0,
});

export const calcRow = (row) => {
  const qty  = parseFloat(row.qty)      || 0;
  const rate = parseFloat(row.rate)     || 0;
  const gst  = parseFloat(row.gst)      || 0;
  const disc = parseFloat(row.discount) || 0;

  let preTax = 0;

  if (row.rateType === "W. TAX") {
    const divisor = 1 + gst / 100;
    preTax = (rate / divisor) * qty;
  } else {
    preTax = qty * rate;
  }

  let discAmt = 0;
  if (row.discType === "PERCENTAGE") {
    discAmt = preTax * (disc / 100);
  } else {
    discAmt = disc;
  }

  const taxable = preTax - discAmt;
  const taxAmt  = taxable * (gst / 100);
  const total   = taxable + taxAmt;

  return { ...row, preTax, taxAmt, discAmt, total };
};

export const calcSummary = (rows, addCharge, lessCharge, roundOff) => {
  const calcedRows    = rows.map(calcRow);
  const preTaxTotal   = calcedRows.reduce((s, r) => s + r.preTax,   0);
  const totalDiscount = calcedRows.reduce((s, r) => s + r.discAmt,  0);
  const totalTax      = calcedRows.reduce((s, r) => s + r.taxAmt,   0);
  const subTotal      = calcedRows.reduce((s, r) => s + r.total,    0);
  const beforeRound   = subTotal + parseFloat(addCharge || 0) - parseFloat(lessCharge || 0);
  const roundOffAmt   = roundOff ? Math.round(beforeRound) - beforeRound : 0;
  const totalAmount   = beforeRound + roundOffAmt;

  return { preTaxTotal, totalDiscount, totalTax, subTotal, beforeRound, roundOffAmt, totalAmount };
};

export const getGSTSplit = (totalTax, isSameState) => ({
  sgst: isSameState ? totalTax / 2 : 0,
  cgst: isSameState ? totalTax / 2 : 0,
  igst: isSameState ? 0 : totalTax,
});
