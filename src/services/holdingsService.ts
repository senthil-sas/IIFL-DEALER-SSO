import { getUrl, authHeaderMain } from "./env/env";
// import { getModule } from "./env/modules";
import axios from "axios";

let moduleName = getUrl().COREMODULE

const AXIOS = axios.create({
	baseURL: getUrl().COREBASEURL,
});

function getHoldings() {
	return AXIOS.post(`${moduleName}holdings`,{}, authHeaderMain());
}

const holdingsServices = {
	getHoldings
};
export default holdingsServices;