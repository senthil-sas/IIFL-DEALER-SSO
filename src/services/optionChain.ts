import { getUrl, authHeaderMain } from "./env/env";
import axios from "axios";

const module = getUrl().WRAPPERMODULE
const AXIOS = axios.create({
    baseURL: getUrl().COREBASEURL,
});

function getOptionChain(payload:any) {
    return AXIOS.post(`${module}optionChain/getOptionChainList`, payload, authHeaderMain());
}

function getOptionChainWithExpiry(payload:any) {
    return AXIOS.post(`${module}optionChain/getOptionsForSymbol`, payload, authHeaderMain());
}

const oc = {
    getOptionChain, getOptionChainWithExpiry
};

export default oc;
