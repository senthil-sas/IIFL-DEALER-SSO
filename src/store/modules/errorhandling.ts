import router from "../../router";
import notification from "../../notification";
import { getDeviceId } from "../../composables/commonFunctions";
import store from "../index"
declare const TLSummary: any;
const state = {
  failureAcion: ''
};
const mutations = {
  setFailureAction(state: { failureAcion: any }, payload: any) {
    state.failureAcion = payload;
  },
};
const actions = {
  toaster({ state }: any, payload: any) {
    notification.open(
      payload.data,
      payload.position ? payload.position : state.toasterPalce
    );
  },
  errorLog({state, dispatch }: any, payload: any) {
    let tempToaster: any = {};
    if(payload.code == 'ERR_NETWORK') {
      tempToaster = {
        title: "",
        type: "danger",
        message: payload.message,
        duration: 4500,
      };
      dispatch("toaster", { data: tempToaster, position: "" }) 
      return
    }
    
    // let path = router.currentRoute.value.path;
    // let toast = path == "/" ? false : true;
    if (payload.response.status && payload.response.status == 404 || payload.response.status == 405) {
      tempToaster = {
        title: "",
        type: "danger",
        message: "We'II Be Back Soon",
        duration: 4500,
      };
    } else if (
      payload.response.status &&
      payload.response.status > 400 &&
      payload.response.status < 500 
    ) {
      payload.response.status == 401
        ? (tempToaster = {
            title: "",
            type: "danger",
            message: "Your session has been invalidated. Kindly re-login",
            duration: 4500,
            isPossibletoMulti: true,
          })
        : (tempToaster = {
            title: "",
            type: "danger",
            message: payload.response.data,
            duration: 4500,
            isPossibletoMulti: true,
          });
      dispatch("resetLocal");
    } else if (payload.response.status && (payload.response.status >= 500 || payload.response.status == 400) ) {
      tempToaster = {
        title: "",
        type: "danger",
        message: "Something went wrong. Please try after sometime",
        duration: 4500,
      };
    }
    if (state.failureAcion != "router") {
      dispatch("toaster", { data: tempToaster, position: "" })
    }
  },

  async resetLocal({ dispatch, commit }: any) {
    dispatch("ws/disconnectMQTT", "", { root:true })
    commit("auth/RESET_STATE", "", { root: true });
    commit("watch/RESET_STATE", '', { root: true })
    commit("alert/RESET_STATE", '', { root: true })
    commit("basket/RESET_STATE", '', { root: true })
    commit("common/RESET_STATE", '', { root: true })
    commit("funds/RESET_STATE", '', { root: true })
    commit("holding/RESET_STATE", '', { root: true })
    commit("idea/RESET_STATE", '', { root: true })
    commit("orders/RESET_STATE", '', { root: true })
    commit("ow/RESET_STATE", '', { root: true })
    commit("position/RESET_STATE", '', { root: true })
    commit("profile/RESET_STATE", '', { root: true })
    commit("scanner/RESET_STATE", '', { root: true })
    commit("settings/RESET_STATE", '', { root: true })
    commit("sip/RESET_STATE", '', { root: true })
    commit("oc/RESET_STATE", '', { root: true })
    getDeviceId()
	const POPUP_KEY = store.state.fraudAlertLocalKey
    const fraudAlertLastSeen = localStorage.getItem(POPUP_KEY)
    let uid =
      localStorage.getItem("clientCode") &&
      localStorage.getItem("clientCode") != "undefined"
        ? localStorage.getItem("clientCode")
        : null;
        localStorage.clear();
		if(fraudAlertLastSeen) {
          localStorage.setItem(POPUP_KEY, fraudAlertLastSeen)
        }
        uid ? commit("auth/setClientCode", uid, { root: true }) : ''
    router.currentRoute.value.path != "/" ? router.push("/") : commit('setLoginStage', 'mobile', { root:true });
    
    if((window as any)?.plugSDK?.isPlugInitialized) {
      (window as any).plugSDK?.shutdown();
    }
    (window as any).HaptikSDK?.destroy();
    TLSummary?.closeTLModal();
  },
};
const getters = {
  getPreviousAction:(state:any)=> state.failureAcion,
};

const errorHandle = {
  namespaced: true,
  state: state,
  mutations: mutations,
  actions: actions,
  getters: getters,
};
export default errorHandle;
