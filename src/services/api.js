import { ENDPOINTS } from "../constants/api";
import { fetchJSON }  from "../utils/fetchUtils";

export const getSalesInvNo       = ()      => fetchJSON(ENDPOINTS.SALES_INV_NO);
export const fetchCustomers      = ()      => fetchJSON(ENDPOINTS.FETCH_CUSTOMERS);
export const fetchCustomerDetail = (encId) => fetchJSON(ENDPOINTS.CUSTOMER_DETAIL(encId));
export const fetchAllItems       = ()      => fetchJSON(ENDPOINTS.FETCH_ALL_ITEMS);
export const fetchItemMaster     = (encId) => fetchJSON(ENDPOINTS.ITEM_MASTER(encId));
export const fetchTerms          = ()      => fetchJSON(ENDPOINTS.TERMS_CONDITIONS);
export const fetchAmcTypes       = ()      => fetchJSON(ENDPOINTS.AMC_TYPE);
