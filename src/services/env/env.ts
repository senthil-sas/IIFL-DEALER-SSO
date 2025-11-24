import store from "../../store";
// let domain = "uat";
export function getUrl() {
  return {
    BASEURL: import.meta.env.VITE_API_BASE_URL_LOGIN,
    AUTHMODULE: import.meta.env.VITE_API_AUTH_MODULE,
    COREBASEURL: import.meta.env.VITE_API_BASE_URL_OPEN,
    COREMODULE: import.meta.env.VITE_API_CORE_MODULE,
    SSOAUTHMODULE: import.meta.env.VITE_API_SSO_AUTH_MODULE,
    SSOAUTHMODULEAUTHORIZE: import.meta.env.VITE_API_SSO_AUTH_MODULE_AUTHORIZE,
    SSOBASEURL: import.meta.env.VITE_API_SSO_URL,
    WRAPPERMODULE: import.meta.env.VITE_COMMON_MODULE,
    NEWCOREBASEURL: import.meta.env.VITE_API_NEW_BASE_URL_OPEN,
  };
}

export function authHeader() {
  let userToken = store.state.auth.authToken;
  let obj:any = {};
  if(import.meta.env.MODE == "production" || import.meta.env.MODE == "prod") {
    obj.osName = store.getters["auth/getOsType"]
  }
  if (userToken) {
    obj.Authorization = `Bearer ${userToken}`;
  }
  obj = { headers: obj };
  return obj;
}

export function authHeaderMain() {
  let userToken = store.state.auth.accessToken;
  let obj:any = {};
  if(import.meta.env.MODE == "production" || import.meta.env.MODE == "prod") {
    obj.osName = store.getters["auth/getOsType"]
  }
  if (userToken) {
    obj.Authorization = `Bearer ${userToken}`;
  }
  obj = { headers: obj };
  return obj;
}

export function devRevHeader() {
  let obj:any = {};
  const token = 'eyJhbGciOiJSUzI1NiIsImlzcyI6Imh0dHBzOi8vYXV0aC10b2tlbi5kZXZyZXYuYWkvIiwia2lkIjoic3RzX2tpZF9yc2EiLCJ0eXAiOiJKV1QifQ.eyJhdWQiOlsiamFudXMiXSwiYXpwIjoiZG9uOmlkZW50aXR5OmR2cnYtaW4tMTpkZXZvLzIxNG41ako2M3o6ZGV2dS8yIiwiZXhwIjoxODQ4Mzg3NzcyLCJodHRwOi8vZGV2cmV2LmFpL2NsaWVudGlkIjoiZG9uOmlkZW50aXR5OmR2cnYtaW4tMTpkZXZvLzIxNG41ako2M3o6c3ZjYWNjLzEwIiwiaHR0cDovL2RldnJldi5haS9kZXZvX2RvbiI6ImRvbjppZGVudGl0eTpkdnJ2LWluLTE6ZGV2by8yMTRuNWpKNjN6IiwiaHR0cDovL2RldnJldi5haS9kZXZvaWQiOiJERVYtMjE0bjVqSjYzeiIsImh0dHA6Ly9kZXZyZXYuYWkvc3ZjYWNjIjoiZG9uOmlkZW50aXR5OmR2cnYtaW4tMTpkZXZvLzIxNG41ako2M3o6c3ZjYWNjLzEwIiwiaHR0cDovL2RldnJldi5haS90b2tlbnR5cGUiOiJ1cm46ZGV2cmV2OnBhcmFtczpvYXV0aDp0b2tlbi10eXBlOmFhdCIsImlhdCI6MTc1Mzc3OTc3MiwiaXNzIjoiaHR0cHM6Ly9hdXRoLXRva2VuLmRldnJldi5haS8iLCJqdGkiOiJkb246aWRlbnRpdHk6ZHZydi1pbi0xOmRldm8vMjE0bjVqSjYzejp0b2tlbi9XTk5SNWt5TSIsInN1YiI6ImRvbjppZGVudGl0eTpkdnJ2LWluLTE6ZGV2by8yMTRuNWpKNjN6OnN2Y2FjYy8xMCJ9.L9xRzevXlgh_T2xYGO0tLwUyNmfUCjxT3JN32wLmLBmRKlZkDQXmWwQqC9NyuY_MnYFFJoBTDPDp-gl4a_jLlnfdq5pzX4b7bqeBuW2dES7Wb7nmCIKnxxsq50XTLfvrnpINEW_fTnvrR8AAImEaaiId17QlxJJE0tDGmLidhXR7d0B559QvGxlgT9-AmqnnO6uPnKVOjs9AFDfWrJNTDA3GQbJqS1y8_EK-srC1jWfdZ8mLumPDV1xXJKNuXMAKL-9Y7WWFx-FS08cxHb0P-HPe8bAdHuUhVNtFppMLO6gJuR8ylIvump9nx_BlqhJSdRnBJdudss5HeXb4JVN09A'
  obj.Authorization = `Bearer ${token}`;
  obj = { headers: obj };
  return obj;
}

export function authHeaderOC() {
  let token = store.getters["common/getFormAuthToken"]
  let obj:any = {};
  if (token) {
    obj.Authorization = `Bearer ${token}`;
    obj.UserID = "ZyT47UW2g56";
    obj.Password = "H98qlU4Sn2";
  }
  obj = { headers: obj };
  return obj;
}
