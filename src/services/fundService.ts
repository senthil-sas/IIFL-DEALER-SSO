import { getUrl, authHeaderMain } from "./env/env";
// import { getModule } from "./env/modules";
import axios from "axios";

let moduleName = getUrl().COREMODULE

const AXIOS = axios.create({
  baseURL: getUrl().COREBASEURL,
});

function getRmsLimits() {
  // return AXIOS.get(`${moduleName}limits`, authHeaderMain());
  return AXIOS.post(`${moduleName}limits`,{}, authHeaderMain());
}

const funds = {
  getRmsLimits,
};

export default funds;
