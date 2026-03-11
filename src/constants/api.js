export const API_BASE =
  process.env.NODE_ENV === "production"
    ? (process.env.REACT_APP_API_BASE || "https://fielddesk.in/app/api")
    : "/app/api";

export const ENDPOINTS = {
  SALES_INV_NO:        `${API_BASE}/getsalesinvno.php`,
  FETCH_CUSTOMERS:     `${API_BASE}/fetch_customers.php`,
  CUSTOMER_DETAIL:     (encId) => `${API_BASE}/customer.php?getcustomerid={${encId}}`,
  FETCH_ALL_ITEMS:     `${API_BASE}/fetch_allitem.php`,
  ITEM_MASTER:         (encId) => `${API_BASE}/itemmaster.php?getitemid={${encId}}`,
  TERMS_CONDITIONS:    `${API_BASE}/termsandconditionlist.php`,
  AMC_TYPE:            `${API_BASE}/amctype.php?amctype`,
};
