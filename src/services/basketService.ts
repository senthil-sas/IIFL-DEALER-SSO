import { getUrl, authHeaderMain } from "./env/env";
import { getModule } from "./env/modules";
import axios from "axios";


let moduleName = getModule().basketModule
let spanModuleName = getUrl().COREMODULE

const AXIOS = axios.create({
  baseURL: getUrl().COREBASEURL,
});

function createBasket(payload: Object){
    return AXIOS.post(`${moduleName}/basketorder/create`, payload, authHeaderMain());
}
function renameBasket(payload: Object){
  return AXIOS.post(`${moduleName}/basketorder/rename`, payload, authHeaderMain());
}

function getBasketList(){
    return AXIOS.get(`${moduleName}/basketorder/get`, authHeaderMain())
}
function getIndividualBasketList(payload:any){
  return AXIOS.get(`${moduleName}/basketorder/get/scrips/${payload}`, authHeaderMain())
}
function addBasketScrips(payload:any){
  return AXIOS.post(`${moduleName}/basketorder/add/scrips`,payload, authHeaderMain())
}

function deleteBasket(payload: string){
  return AXIOS.delete(`${moduleName}/basketorder/delete/${payload}`, authHeaderMain());
}
function deleteBasketScrips(payload:any){
  return AXIOS.post(`${moduleName}/basketorder/delete/scrips`,payload, authHeaderMain())
}

function getSpanMargin(payload:any){
  return AXIOS.post(`${spanModuleName}/spanexposure`,payload, authHeaderMain())
}
const basketService = {
    createBasket,getBasketList,getIndividualBasketList,addBasketScrips,renameBasket,deleteBasket,deleteBasketScrips,getSpanMargin
};

export default basketService;