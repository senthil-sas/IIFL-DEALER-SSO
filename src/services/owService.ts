import { getUrl, authHeaderMain } from "./env/env";
import { getModule } from "./env/modules";

// let moduleName = getModule().mwModule;
let scripInfo = getModule().scripInfoModule
import axios from "axios";
const AXIOS = axios.create({
    baseURL: getUrl().NEWCOREBASEURL,
});

// const getContarctInfo = (payload:any) => {
//     return AXIOS.post(`${moduleName}/marketWatch/contract/info`, payload, authHeaderMain());
// }

const getScripInfo = (payload:any) => {
    return AXIOS.post(`${scripInfo}security/info`, payload, authHeaderMain());
}

const ow = {
    // getContarctInfo,
    getScripInfo
};
export default ow;
