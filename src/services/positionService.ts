import { getUrl, authHeaderMain } from "./env/env";
// import { getModule } from "./env/modules";

let moduleName = getUrl().COREMODULE
import axios from "axios";
const AXIOS = axios.create({
  baseURL: getUrl().COREBASEURL,
});

function getPositions() {
  return AXIOS.post(`${moduleName}positions`, {}, authHeaderMain());
}

function convert(payload: any) {
  return AXIOS.put(`${moduleName}positions`, payload, authHeaderMain());
}

const position = {
  getPositions,
  convert,
};
export default position;