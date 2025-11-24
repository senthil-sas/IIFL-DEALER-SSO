interface ImportMetaEnv {
    readonly VITE_API_BASE_URL_LOGIN: string;
    readonly VITE_API_BASE_URL_OPEN: string;
    readonly VITE_API_AUTH_MODULE: string;
    readonly VITE_API_CORE_MODULE: string;
    readonly VITE_IIFL_SSO_URL: string;
    readonly VITE_ENV: string;
    readonly VITE_WS_URL:string;
    readonly VITE_CHART_URL:string
    readonly VITE_AUTH_TOKEN_REQUEST_CODE:string
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}