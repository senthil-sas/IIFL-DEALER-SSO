import { getUrl, authHeaderMain } from "./env/env";
// import { getModule } from "./env/modules";
import axios from "axios";

let moduleName = getUrl().COREMODULE

const AXIOS = axios.create({
    baseURL: getUrl().COREBASEURL,
});

function getProfile() {
    return AXIOS.get(`${moduleName}profile`, authHeaderMain());
}

const ordersServices = {
    getProfile
};

export default ordersServices;
