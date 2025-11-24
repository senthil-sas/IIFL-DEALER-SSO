
import { getUrl, authHeaderMain } from "./env/env";
import axios from "axios";

const AXIOS = axios.create({
    baseURL: getUrl().COREBASEURL,
});

function getIdeas(payload:any) {
    return AXIOS.post(`/v3/client-util/idea/details`, payload, authHeaderMain());
}

const idea = {
    getIdeas,
};

export default idea;
