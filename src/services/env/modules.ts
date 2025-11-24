export function getModule() {
  return {
    authModule: "auth/v1/access",
    mwModule: import.meta.env.VITE_MW_MODULE,
    scripsModule: import.meta.env.VITE_SEARCH_MODULE,
    scripInfoModule: import.meta.env.VITE_SCRIPINFO_MODULE,
    ordersModule: "core-api",
    profileModule: "core-api",
    fundsModule: "core-api",
    holdingsModule: "core-api",
    positionsModule: "core-api",
    ssoModule: 'sso-auth',
    // ssoAuthModule:'open-api/api/sso-auth'
    ssoAuthModule:'',
    commonModule: import.meta.env.VITE_CLIENT_UTIL_MODULE,
    basketModule: 'v2/bo-rest',
    wrapperModule: import.meta.env.VITE_COMMON_MODULE
  };
}
