
import { getUrl, authHeaderMain } from "./env/env";
import axios from "axios";

const AXIOS = axios.create({
    baseURL: getUrl().COREBASEURL,
});

function getTopAndLowGainers() {
    return AXIOS.get(`v3/client-util/idea/get/gainer/loser`, authHeaderMain());
}

const scanners = {
    getTopAndLowGainers,
};

export default scanners;
