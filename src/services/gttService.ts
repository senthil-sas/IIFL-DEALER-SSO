import { getUrl, authHeaderMain, } from "./env/env";
import axios from "axios";

let moduleName = getUrl().WRAPPERMODULE

const AXIOS = axios.create({
    baseURL: getUrl().COREBASEURL,
});

function getGttList(payload: any) {
    return AXIOS.post(`${moduleName}order/getorderlist`, payload, authHeaderMain());
}

function cancel(payload:any) {
    return AXIOS.post(`${moduleName}order/cancelordergtt`, payload, authHeaderMain())
}

function modify(payload:any) {
    return AXIOS.post(`${moduleName}order/modifyordergtt`, payload, authHeaderMain())
}

function place(payload:any) {
    return AXIOS.post(`${moduleName}order/placeordergtt`, payload, authHeaderMain())
}

const gttServices = {
    getGttList, cancel, modify, place
};
export default gttServices;