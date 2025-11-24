import { getUrl, authHeaderMain } from "./env/env";
// import { getModule } from "./env/modules";
import axios from "axios";
import store from "../store/index"

let moduleName = getUrl().COREMODULE

const AXIOS = axios.create({
  baseURL: getUrl().COREBASEURL,
});

function getOrders() {
  return AXIOS.post(`${moduleName}orders/book`,{}, authHeaderMain());
}

function getTradeBook() {
  return AXIOS.post(`${moduleName}orders/trades`,{}, authHeaderMain());
}

function cancelOrder(orderNo: any) {
  let temp:any = authHeaderMain()
  const requestOptions = {
    data:{ deviceId: store.state.auth.deviceId, userAgent: navigator.userAgent }, headers: temp.headers
  }
  
  return AXIOS.delete(`${moduleName}orders/${orderNo}`,requestOptions);
}

function cancelAllOrder() {
  let temp:any = authHeaderMain()
  const requestOptions = {
    data:{ deviceId: store.state.auth.deviceId, userAgent: navigator.userAgent }, headers: temp.headers
  }
  return AXIOS.delete(`${moduleName}orders/cancelAll`,requestOptions);
}

function getOrderHistory(orderNo: any) {
  return AXIOS.post(`${moduleName}orders/${orderNo}`,{}, authHeaderMain());
}

const placeOrder = (payload: any) => {
  return AXIOS.post(`${moduleName}orders/`, payload, authHeaderMain());
};

const modifyOrder = (payload: any) => {
  return AXIOS.put(`${moduleName}orders/${payload.orderNo}`, payload.json, authHeaderMain());
};

const checkMargin = (payload: any) => {
  return AXIOS.post(
    `${moduleName}preordermargin`,
    payload,
    authHeaderMain()
  );
};

function cancelGtdOrder(triggerId: any) {
  let temp:any = authHeaderMain()
  const requestOptions = {
    data:{ deviceId: store.state.auth.deviceId, userAgent: navigator.userAgent }, headers: temp.headers
  }
  
  return AXIOS.delete(`${moduleName}orders/trigger/${triggerId}`,requestOptions);
}


// // Request Interceptor
// AXIOS.interceptors.request.use((config:any) => {
//   console.log('--- API REQUEST ---');
//   console.log('URL:', config.baseURL + config.url);
//   console.log('Method:', config.method);
//   // console.log('Params:', config.params || {});
//   console.log('Data:', JSON.stringify(config.data) || {});
//   return config;
// }, error => {
//   console.error('Request Error:', error);
//   return Promise.reject(error);
// });

// // Response Interceptor
// AXIOS.interceptors.response.use((response:any) => {
//   console.log('--- API RESPONSE ---');
//   console.log('URL:', response.config.baseURL + response.config.url);
//   console.log('Status:', response.status);
//   console.log('Response Data:', JSON.stringify(response.data));
//   return response;
// }, error => {
//   console.error('Response Error:', error.response || error);
//   return Promise.reject(error);
// });


const ordersServices = {
  getOrders,
  getTradeBook,
  cancelOrder,
  getOrderHistory,
  placeOrder,
  modifyOrder,
  checkMargin,
  cancelAllOrder,
  cancelGtdOrder
};

export default ordersServices;
