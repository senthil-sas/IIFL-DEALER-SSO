import { createStore } from "vuex";
import "vue3-toastify/dist/index.css";

// files
import auth from "./modules/auth.ts";
import errorHandle from "./modules/errorhandling.ts";

const store = createStore({
  state: {
    loginStage: "mobile",
    stageMsg: null,
    env: import.meta.env.VITE_ENV,
    window : {},
    fraudAlertLocalKey: "dealer_fraud_alert_last_seen",
  },

  mutations: {
    setLoginStage(state: any, payload: any) {
      state.loginStage = payload;
    },
    setstageMsg(state: any, payload: any) {
      state.stageMsg = payload;
    },
    setWindowSize(state:any, payload:any) {
      state.window = payload
    },
  },

  actions: { },

  getters: {
    getLoginStage: (state:any) => state.loginStage,
    getstageMsg: (state:any) => state.stageMsg,
    getBuildVersion: ( state:any ) => state.buildVersion,
    getWindowSize: (state:any) => state.window,
    getIsMobileView: (state: any ) => { return state.window.width < 1024},
    getActiveFilterArray: (state:any) => state.activeFilterArray,
  },

  modules: {
    auth,
    errorHandle,
  },
});

export default store;
