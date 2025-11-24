import { getUrl, authHeaderMain } from "./env/env";
import { getModule } from "./env/modules";
import axios from "axios";


let moduleName = getModule().commonModule
let wrapperModule = getModule().wrapperModule

const AXIOS = axios.create({
  baseURL: getUrl().NEWCOREBASEURL,
});

function getPinDetails() {
  return AXIOS.get(`${moduleName}startbar/get`, authHeaderMain());
}
function updatePinDetails(payload:Object){
  return AXIOS.post(`${moduleName}startbar/add`, payload, authHeaderMain());
}
function getFormAuthToken(){
  return AXIOS.get(`${wrapperModule}formtoken/get`, authHeaderMain());
}

function saveAsmGsm(payload:any){
  return AXIOS.post(`${wrapperModule}formtoken/saveAsmGsm`,payload, authHeaderMain());
}

function getMarketStatus(payload:any){
  return AXIOS.post(`${wrapperModule}formtoken/getMarketStatus`,payload, authHeaderMain());
}

function getBrokerage(payload:any){
  return AXIOS.post(`${wrapperModule}formtoken/get/brokerage`,payload, authHeaderMain());
}

function sendFeedBack(payload:any) {
  return AXIOS.post(`${wrapperModule}formtoken/getFeedBack`,payload, authHeaderMain());
}

function createDevRevToken(payload:any) {
  // return AXIOS.post(`https://api.devrev.ai/auth-tokens.create`,payload, devRevHeader());
  return AXIOS.post(`${wrapperModule}token/create`,payload, authHeaderMain());
}
const commonService = {
    getPinDetails,updatePinDetails, getFormAuthToken, saveAsmGsm,getMarketStatus,getBrokerage,sendFeedBack, createDevRevToken
};

export default commonService;