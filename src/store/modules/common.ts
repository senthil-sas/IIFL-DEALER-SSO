import commonService from "../../services/commonService";
import { setPrice, getChg,getPerChg } from "../../composables/commonFunctions";

const getDefaultState = () =>{
  return {
    pinData: [],
    formAuthToken: '',
    isMobileMenu : false,
    loader: false,
    devRevData: '',
    formAuthResp: {}
  };
}
const state = getDefaultState()
  const mutations = {
    setPinData(state:any, payload:any){
        state.pinData = payload
    },
    setFormAuthToken(state:any, payload:string) {
      state.formAuthToken = payload
    },
    RESET_STATE(state: any) {
      Object.assign(state, getDefaultState());
    },
    setIsMobileMenu(state:any, payload:boolean) {
      state.isMobileMenu = payload
    },
    setLoader(state:any, payload:any) {
      state.loader = payload
    },
    setDevRevData(state:any, payload:any) {
      state.devRevData = payload;
      localStorage.setItem("devRevData", JSON.stringify(payload))
    },
    setFormAuthResp(state:any, payload:any) {
      state.formAuthResp = payload
    }
  };
const actions = {
  async getPinDetails({ commit, dispatch}:any){
      await commonService.getPinDetails().then(async(resp:any) =>{
            let indexData: any = []
            if(resp.status && resp.data.status == "Ok" && resp.data.message == "Success" && resp.data.result && resp.data.result.length > 0){
                for(let scrip of resp.data.result){
                    if (scrip.segment && scrip.segment.includes('_idx')) {
                        scrip.exchIndex = `${scrip.exchange}::index`
                    }
                    scrip.ltp = scrip.chg = scrip.pchg = scrip.c = "0.00"
                    if(scrip.pdc && (scrip.pdc) > 0){
                        scrip.c = scrip.pdc
                    }
                    scrip.topic = 'prod/marketfeed/mw/v1/'
                    scrip.topic += scrip.exchange.toLowerCase() + "/" + scrip.token
                    
                    
                    if((window as any).tickers && (window as any).tickers[scrip.topic]) {
                      let data = (window as any).tickers[scrip.topic]
                      if(data) {
                        scrip.pdc = data.PClose ? data.PClose : scrip.pdc
                        if (data.LastRate) {
                          scrip.ltp = data.LastRate ? data.LastRate : scrip.ltp ? scrip.ltp : scrip.pdc
                          scrip.ltp = setPrice(scrip.ltp,scrip.exchange);
                          scrip.pltp = scrip.ltp
                          if (scrip.pdc) {
                            scrip.chg = getChg(scrip.ltp,scrip.pdc,scrip.exchange)
                          }
                          scrip.pchg = getPerChg(scrip.chg,scrip.pdc,scrip.exchange)
                        }
                      }
                    }
                }
                indexData = resp.data.result
            }
          await commit('setPinData', indexData)
          dispatch("subscribe")
        },
      (err: any) => {
        dispatch("errorHandle/errorLog", err, { root: true });
      }
    );
  },

  async updatePinDetails({dispatch}:any, payload:any){
    commonService.updatePinDetails({...payload }).then(async(resp:any) =>{
        if(resp.status == 200 && resp.data.status == "Ok" && resp.data.message == "Success"){
          await dispatch('getPinDetails')
        }
        if(resp.data && resp.data.message == "Failed"){
          let json = {
            data: {
              title: "",
              type: "danger",
              message: resp.data.message,
              duration: 4500,
            },
            position: "",
          };
          dispatch("errorHandle/toaster", json, { root: true });
        }
      },
      (err: any) => {
        dispatch("errorHandle/errorLog", err, { root: true });
      }
    );

  },

  async subscribe({ dispatch, rootGetters }: any) {
    if (rootGetters["ws/isConnected"]) {
      let json = {
        from: "pinHeader",
        data: state.pinData
      }
      dispatch("ws/manageSubscriptions", json, { root: true })
    }
  },

  async getFormAuthToken({ dispatch, commit }: any) {
      await commonService.getFormAuthToken().then(async(resp:any) => {
        if(resp.status == 200 && Array.isArray(resp.data.result) && resp.data.result[0] &&resp.data.result[0].head.statusDescription == 'Success' && resp.data.result[0].hasOwnProperty("JwtToken")) {
          commit("setFormAuthToken", resp.data.result[0].JwtToken)
          await commit("setFormAuthResp", resp.data.result[0])
          await dispatch("setCookie")
        } else {
          commit("setFormAuthToken", "")
          await commit("setFormAuthResp", {})
        }
      },
      (err: any) => {
        dispatch("errorHandle/errorLog", err, { root: true });
      })
  },

  async sendFeedBack({ dispatch, rootGetters, commit }: any, payload: any) {
      commit("setLoader", true)
      const json = {
        "head": {
          "RequestCode": "IIFLFEEDBACKMEC",
          "key": import.meta.env.VITE_AUTH_TOKEN_KEY,
          "appVer": rootGetters["auth/getVersionNo"],
          "appName": rootGetters["auth/getAppName"],
          "osName": rootGetters["auth/getOsType"],
          "LoginId": rootGetters["auth/getClientCode"],
        },
        "body": {
          "Rating": payload.Rating,
          "Comments": payload.Comments
        }
      }
      let resp:any;
      await commonService.sendFeedBack(json).then((res:any) => {
          resp = res
      }, (error:any) => {
        dispatch("errorHandle/errorLog", error, { root: true });
      }).finally(() => {
        commit("setLoader", false)
      })
      return resp.data
  },

  async setCookie() {
    const cookieName = "chartAuthToken";
    const cookieValue = state.formAuthToken
    const cookieExpiration = new Date();
    cookieExpiration.setTime(cookieExpiration.getTime() + (8 * 60 * 60 * 1000)); // 8 hours expiry
    document.cookie = `${cookieName}=${cookieValue}; expires=${cookieExpiration.toUTCString()}; path=/; domain=.iiflcapital.com; secure; samesite=lax`;
    localStorage.setItem(cookieName, cookieValue)
  },

  async createDevRevToken({ commit }: any, json: any) {
    let resp: any;
    await commonService.createDevRevToken(json).then((res: any) => {
      resp = res
      if(res.status == 201 && res.data.token_type == 'bearer' && res.data.access_token) {
        commit("setDevRevData", res.data)
      } else {
        commit("setDevRevData", '')
      }
    }, () => {
      // dispatch("errorHandle/errorLog", error, { root: true });
    })
    return resp?.data || null
  },
  };
  const getters = {
    getPinData: (state:any) => state.pinData,
    getFormAuthToken: (state:any ) => state.formAuthToken,
    getIsMobileMenu: (state:any) => state.isMobileMenu,
    getLoader: (state:any) => state.loader,
    getDevRevData: (state:any) => state.devRevData,
    getFormAuthResp: (state:any) => state.formAuthResp
  };
  const common = {
    namespaced: true,
    state,
    mutations,
    actions,
    getters,
  };
  export default common;
  