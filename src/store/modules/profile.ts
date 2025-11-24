import service from "../../services/profileService";
import errorModule from "../../services/errorMessage";
import route from "../../router/index"
const { isError } = errorModule;
const getDefaultState = () => {
  return  {
    profileData: ""
  }
}
const state = getDefaultState();

const mutations = {
  setProfileLoader(state: { loader: any }, payload: any) {
    state.loader = payload;
  },
  setProfileData(state: { profileData: any }, payload: any) {
    state.profileData = payload;
  },
  RESET_STATE(state: any) {
    Object.assign(state, getDefaultState());
  },
};

const actions = {
  async getProfile({state, commit, dispatch, rootGetters}: any, payload: any) {
    if(!state.loader){
      commit("setProfileLoader", true);
      await service
        .getProfile()
        .then(
          (res: any) => {
            if (
              res.status == 200 &&
              res.data.message == "Success" &&
              !isError(res.data.result.status) && res.data.result
            ) {
              commit("setProfileData", res.data.result);
              
              var isDormant = false
              const accountStatus = res.data.result.accountStatus.toUpperCase()
              isDormant = accountStatus == 'DORMANT'

              if (payload == "login") {
                const accountStatus = res.data.result.accountStatus.toUpperCase()
                const isDormant = accountStatus == 'DORMANT'
                if (!isDormant && res.data.result && res.data.result.exchanges && res.data.result.exchanges.length > 0 && (res.data.result.exchanges.includes("NSEFO") || res.data.result.exchanges.includes("BSEFO"))) {
                  commit('setIsRiskdiskcloursure', true, { root: true })
                }
                if(isDormant) {
                  commit('setIsDormantDialog', true, { root: true })
                } else {
                  commit('setIsDormantDialog', false, { root: true })
                }
              }
              if(isDormant) {
                commit('setIsDormantDialog', true, { root: true })
              } else {
                commit('setIsDormantDialog', false, { root: true })
              }
              
              // dispatch('initDevRev', res.data.result)
            } else if (payload == "login") {
              commit("setProfileData", "");
              res.data.status && res.data.status == "EC876" ? '' :
              commit('setIsRiskdiskcloursure', true, { root: true })
            } else {
              commit("setProfileData", "");
            }
            res.status == 200 && res.data.status && res.data.status && res.data.status == "EC876" ? commit('setIsBetaDialog', true, { root: true }) : ''
          },
          (err) => {
            dispatch("errorHandle/errorLog", err, { root: true });
          }
        )
        .finally(() => {
          commit("setProfileLoader", false);
          let userToken = rootGetters["auth/getAccessToken"];
          const path = route.currentRoute.value.path;
          const haptikNonVisiblePaths = rootGetters["getHaptikNonVisiblePaths"]
          if(userToken && haptikNonVisiblePaths.includes(path) == false){
            dispatch('initHaptikChatBot')
          }
        });
    }
  },

  async initDevRev({ dispatch, rootGetters }: any, profileData: any) {
    let clientCode: any = rootGetters["auth/getClientCode"];
    if (clientCode == '25310555') {
      clientCode += '_dev'
    }
    let devRevData = rootGetters["common/getDevRevData"]
    if (!devRevData.hasOwnProperty('access_token')) {
      // const payload = {
      //   "rev_info": {
      //     "user_ref": clientCode,
      //     "user_traits": {
      //       "display_name": profileData.clientName,
      //     }
      //   }
      // }
      const payload = {
        "name": profileData.clientName,
        "envName": "dev"
      }
      devRevData = await dispatch("common/createDevRevToken", payload, { root: true });
    }

    const sessionToken: any = devRevData.result && Array.isArray(devRevData.result) && devRevData.result[0].access_token ? devRevData.result[0].access_token : ''
    const appId = "DvRvStPZG9uOmNvcmU6ZHZydi1pbi0xOmRldm8vMjE0bjVqSjYzejpwbHVnX3NldHRpbmcvMV9ffHxfXzIwMjUtMDctMDcgMTA6MjA6MjYuNjYwNjg2Mjc2ICswMDAwIFVUQw==xlxendsDvRv"
    
    // Wait for the SDK to be available
    const initializePlugSDK = () => {
      if (!(window as any).plugSDK) {
        // If SDK is not loaded yet, wait and try again
        setTimeout(initializePlugSDK, 100);
        return;
      }

      try {
        if ((window as any).plugSDK.isPlugInitialized) {
          (window as any).plugSDK.shutdown();
        }
        // Initialize PLuG SDK
        (window as any).plugSDK.init({
          app_id: appId,
          debug: true,
          session_token: sessionToken,
          disable_plug_chat_window: true,
          enable_session_recording: true,
          session_recording_options: {
            sessionReplay: {
              maskAllInputs: false,
              maskInputOptions: {
                color: false,
                date: false
              },
              captureMouseMove: true,
              captureNetworkLogs: true,
              captureConsoleLogs: true,
              recordCrossOriginIframes: false
            }
          },
          identity: {
            "user_ref": clientCode,
            "user_traits": {
              "display_name": profileData.clientName,
              "custom_fields": {
                "tnt__accountStatus": profileData.accountStatus,
                "tnt__isPoaProvided": profileData.isPoaProvided,
                "tnt__isTotpEnabled": profileData.isTotpEnabled,
                "tnt__exchanges": String(profileData.exchanges),
                "tnt__orderComplexity": String(profileData.orderComplexity),
                "tnt__products": String(profileData.products),
              }
            }
          },
        });

      } catch (error) {
        console.error("Error initializing PLuG SDK:", error);
      }
    };

    // Start initialization process
    initializePlugSDK();
  },

  async initHaptikChatBot({ state, rootGetters }: any) {
    const clientCode: string = rootGetters["auth/getClientCode"];
    const accessToken: string = rootGetters["auth/getAccessToken"];
    const clientName: string = state.profileData.clientName;
    const haptikClientCode: string = "fe085cbfc9fd3a5d24ee7eb7025e48f154e72f29"
    const apiKey: string = "iifl:2a5004e6dc716dfd8eff08b8f16a3a78cff9b80a"
    const haptikInitSettings = {
      'business-id': 500,
      'client-id': haptikClientCode,
      'api-key': apiKey,
      'base-url': import.meta.env.VITE_HAPTIK_URL,
      'signup-type': 'third_party',
      'enable-typing-suggestions': true,
      'disable-ga': true,
      sdkEvents: (event: any) => {
        if (event.event_name === "HAPTIK_APP_EXPANDED") {
          localStorage.setItem("haptik-open", "true");
        }
        if (event.event_name === "HAPTIK_APP_MINIMIZED") {
          localStorage.setItem("haptik-open", "false");
          // wait a bit and check if it actually closed
          setTimeout(() => {
            const iframe = document.querySelector(".haptik-sdk-frame") as HTMLElement;
            if (iframe && iframe.style.display !== "none") {
              console.warn("Haptik didn’t close properly → forcing close");
              (window as any).HaptikSDK.expandWidget(false);
            }
          }, 300);
        }
      },
    };
    
    (window as any).haptikInitSettings = haptikInitSettings;

    function loadScript(src: string, id:string): Promise<void> {
      return new Promise((resolve, reject) => {
        if (document.getElementById(id)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = id;
        script.src = src;
        script.type = "text/javascript";
        script.charset = "UTF-8";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = (err) => reject(err);
        document.body.appendChild(script);
      });
    }

    function initHaptikCustomLogin() {
      console.log("Trying signup with:", {
        username: clientName,
        auth_id: clientCode,
        auth_code: accessToken,
      }, 'PARAMS');

      (window as any).HaptikSDK.signup(
        {
          username: clientName,
          auth_id: clientCode,
          auth_code: accessToken,
        },
        (success: any, error: any) => {
          
          if (success) {
            const wasOpen = localStorage.getItem("haptik-open") === "true";
            if (wasOpen) {
              setTimeout(() => {
                (window as any).HaptikSDK.expandWidget(wasOpen);
              }, 1000);
            }
          } else {
            console.error("Haptik signup failed", error);
          }
        }
      );
    }

    try {
      // await loadScript("https://toolassets.haptikapi.com/js-sdk/js/haptik-sdk-loader.js");
      // console.log("Script 1 loaded");

      await loadScript("https://toolassets.haptikapi.com/platform/javascript-xdk/production/loader.js", "haptik-sdk-loader");

      document.addEventListener("haptik_sdk", () => {
        initHaptikCustomLogin();
      });
    } catch (err) {
      console.error("Failed to load Haptik scripts:", err);
    }
  },

  async destroyChatBot() {
    (window as any).HaptikSDK?.destroy();
    const scripts = document.querySelectorAll('script[src]');
    scripts.forEach((script) => {
      const src = script.getAttribute('src');
      if (src && src.includes('https://toolassets.haptikapi.com/')) {
        script.remove();
      }
    });
  }

};
const getters = {
  getProfileData: (state: { profileData: any }) => state.profileData,
};

const profile = {
  namespaced: true,
  state: state,
  mutations: mutations,
  actions: actions,
  getters: getters,
};

export default profile;
