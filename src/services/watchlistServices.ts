import { getUrl, authHeaderMain } from "./env/env";
import { getModule } from "./env/modules";

let moduleName = getModule().mwModule;
let scripsModule = getModule().scripsModule;

import axios from "axios";
const AXIOS = axios.create({
    baseURL: getUrl().NEWCOREBASEURL,
});

function getMwList() {
    return AXIOS.get(`${moduleName}/marketWatch/getAllMwScripsDetails`, authHeaderMain());
}

function deleteScripList(payload: any) {
    return AXIOS.post(`${moduleName}/marketWatch/deletescrip`, payload, authHeaderMain());
}

function addScripList(payload: any) {
    return AXIOS.post(`${moduleName}/marketWatch/addscrip`, payload, authHeaderMain());
}

function getSearchList(payload: any) {
    return AXIOS.post(`${scripsModule}/search/`, payload, authHeaderMain());
}

function sortMwList(payload: any) {
    return AXIOS.post(`${moduleName}/marketWatch/sortMwScrips`, payload, authHeaderMain());
}
function renameMarketWatch(payload: any) {
    return AXIOS.post(`${moduleName}/marketWatch/renameMW`, payload, authHeaderMain());
}
function recentlyViewed() {
    return AXIOS.get(`${moduleName}/scrip/recentlyViewed`, authHeaderMain());
}

const watchlistServices = {
    getMwList,
    deleteScripList,
    addScripList,
    getSearchList,
    sortMwList,
    renameMarketWatch,
    recentlyViewed,
};

export default watchlistServices;
