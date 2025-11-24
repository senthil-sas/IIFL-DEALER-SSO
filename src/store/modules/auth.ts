import router from "../../router";
import { loginService } from "../../services/loginServices";
import errorModule from "../../services/errorMessage";
import { timer } from "../../composables/commonFunctions";
import clientForge from "../../services/nodeForge";
const { isError, errorCodes } = errorModule;
function getErrorMessage(code: any) {
  let error = "";
  errorCodes.map((el) => {
    if (el.code == code) {
      error = el.message;
    }
  });
  return error;
}

const getDefaultState = () => {
  return {
    versionNo: "A.0.0.1",
    authToken: "",
    userId: "",
    clientName: "",
    clientCode: "",
    wrongPassword: false,
    errorMessage: "",
    qrCode: "",
    secretKey: "",
    clientMobile: "",
    clientEmailId: "",
    loader: false,
    appName: "IIFLMARKETSWEB",
    ipAddress: "",
    osType: "WEBINTERNAL",
    // osType: "WINDOWS",
    otpData: "",
    errorOn: "",
    isLogoutDialog: false,
    ssoQuery: "",
    isAuthDialog: false,
    authCode: "",
    resendTime: 60,
    resendCount: 1,
    timerValue: 0,
    isLoginEnd: false,
    isChangePasswordDialog: false,
    staticDeviceId: "DEVICE_RGS_LAP",
    ssoAppDetails: "",
    accessToken: "",
    isLogoutLoader: false,
    deviceId: "",
    encryptKey: "",
    lastGetEncryptCall: '',
    fullpageLoader: false
  };
};
const state = getDefaultState();
const actions = {
  // async getOsType({ commit }: any) {
  //   const os = navigator.userAgent;

  //   let type = "Unknown OS";
  //   if (os.includes("Win")) type = "WINDOWS";
  //   if (os.includes("Mac")) type = "MACOS";
  //   if (os.includes("X11") || os.includes("Linux")) type = "LINUX";
  //   if (os.includes("Android")) type = "ANDROID";
  //   if (os.includes("iPhone") || os.includes("iPad")) type = "IOS";

  //   commit("setOsType", type);
  // },
  // async getIpAddress({ commit }: any) {
  //   const response = await fetch("https://api.ipify.org?format=json");
  //   const data = await response.json();
  //   commit("setIpAddress", data);
  // },
  async verifyClient({ state, commit, dispatch }: any, payload: any) {
    // commit("setAuthLoader", true);
    commit("setClientCode", payload.userId);
    let json = {
      userId: payload.userId,
      osName: state.osType,
      IsPANEntered: "N",
      DeviceID: state.deviceId,
    };
    await loginService
      .verifyClient(json)
      .then(
        (res: any) => {
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.length > 0 && !res.data.result[0]?.status) {
            if (res.data.result[0].ClientName) {
              commit("setClientName", res.data.result[0].ClientName);
            }
            if (res.data.result[0].ClientCode) {
              commit("setClientCode", res.data.result[0].ClientCode);
            }
          } else {
            res.data.result[0].status && res.data.result[0].status == "EC004" ? commit("setLoginStage", "accBlock", { root: true }) : "";
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        // commit("setAuthLoader", false);
      });
  },
  async validatePassword({ state, dispatch, commit }: any, payload: any) {
    if (!state.encryptKey) {
      await dispatch("callGetInitialCall", 'validatePassword');
    }

    let json = {
      userId: payload.userId,
      password: payload.password,
      deviceId: state.deviceId,
      versionNo: state.versionNo,
      appName: state.appName,
      osName: state.osType,
    };
    commit("setClientCode", payload.userId ? payload.userId : "");
    commit("setAuthLoader", true);
    let stage: string = "";
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .validatePassword({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData); 
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && !isError(res.data.result.status)) {
            if (res.data.result.ClientName) {
              commit("setClientName", res.data.result.ClientName);
            }
            if (res.data.result.userId) {
              commit("setClientCode", res.data.result.userId);
            }
            commit("setAuthToken", res.data.result.token ? res.data.result.token : "");
            if (res.data.result.isTOtpAvailable) {
              stage = "totp";
            } else {
              commit("setClientMobile", res.data.result.mobileNumber ? res.data.result.mobileNumber : "");
              commit("setClientEmailId", res.data.result.emailId ? res.data.result.emailId : "" );
              stage = "otp";
              let json = {
                userId: state.clientCode,
                appName: state.appName,
                osName: state.osType,
                deviceId: state.deviceId,
                versionNo: state.versionNo,
              };
              commit("setOtpData", json);
            }
          } else {
            if (res.data.result.status == "EC004") {
              stage = "accBlock";
            }
            res.data.result.status == "EC052" ? commit("setLoginStage", "timerPage", { root: true }) : "";
            commit("setErrorOn", "password");
            commit("setErrorMessage", getErrorMessage(res.data.result.status));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(async () => {
        await commit("setAuthLoader", false);
        // dispatch("verifyClient", { userId: payload.userId });
        if (stage) {
          commit("setLoginStage", stage, { root: true });
        }
      });
  },
  async sendOtp({ state, commit, dispatch }: any, payload: any) {
    commit("setErrorMessage", "");
    commit("setAuthLoader", true);
    commit("setOtpData", payload);
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(payload), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .resendOtp({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result.status == "Success" && !isError(res.data.result.status)) {
            commit("setLoginStage", "otp", { root: true });
            commit("setClientMobile", res.data.result.mobileNumber ? res.data.result.mobileNumber : "");
            commit("setClientEmailId", res.data.result.emailId ? res.data.result.emailId : "" );
          } else {
            res.data.result.status == "EC052" ? commit("setLoginStage", "timerPage", { root: true }) : "";
            commit("setErrorMessage", getErrorMessage(res.data.result.status));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async validateOtp({ state, commit, dispatch, rootGetters }: any, payload: any) {
    commit("setAuthLoader", true);

    let json: any = {
      userId: state.clientCode,
      receivedOtp: payload,
      // macAddress: state.ipAddress?.ip,
      deviceId: state.deviceId,
      //  deviceName: state.osType,
      appName: state.appName,
      osName: state.osType,
    };
    if (rootGetters["auth/getSsoQuery"] && Object.keys(rootGetters["auth/getSsoQuery"]).length > 0 && rootGetters["auth/getSsoQuery"].appkey) {
      json.vendor = rootGetters["auth/getSsoQuery"].appkey;
    }
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .validateOtp({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.success == "Success") {
            commit("setIsLoginEnd", true);

            commit("setResendCount", "reset");

            commit("setAccessToken", res.data.result.accessToken ? res.data.result.accessToken : "");
            localStorage.removeItem("loginStage");

            commit("setOtpData", "");

            await dispatch("naviGateSSOValidate", res.data);
          } else {
            await commit("setErrorMessage", getErrorMessage(res.data.result.status));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  // TOTP
  async generateTotp({ state, commit, dispatch }: any) {
    let json = {
      userId: state.clientCode,
      // macAddress: state.ipAddress?.ip,
      deviceId: state.deviceId,
      // deviceName: state.osType,
      appName: state.appName,
      osName: state.osType,
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    commit("setAuthLoader", true);
    await loginService
      .generateTotp({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.result.status == "Success" && res.data.message == "Success") {
            commit("setLoginStage", "totpGenerate", { root: true });
            commit("setClientMobile", res.data.result.mobileNumber ? res.data.result.mobileNumber : "");
            commit("setClientEmailId", res.data.result.emailId ? res.data.result.emailId : "" );
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result?.status));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async getScanner({ state, commit, dispatch }: any, payload: any) {
    commit("setAuthLoader", true);
    let json = {
      userId: state.clientCode,
      receivedOtp: payload,
      //  macAddress: state.ipAddress?.ip,
      deviceId: state.deviceId,
      // deviceName: state.osType,
      appName: state.appName,
      osName: state.osType,
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .getScanner({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result?.status == "Success") {
            commit("setResendCount", "reset");
            commit("setQRCode", res.data.result?.scanImge);
            commit("setSecretKey", res.data.result?.secKey);
            commit("setLoginStage", "registerTotp", { root: true });
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result?.status));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async enableTotp({ state, commit, dispatch }: any, payload: any) {
    let json = {
      userId: state.clientCode,
      totp: payload,
      //   macAddress: state.ipAddress?.ip,
      deviceId: state.deviceId,
      // deviceName: state.osType,
      appName: state.appName,
      osName: state.osType,
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    commit("setAuthLoader", true);
    await loginService
      .enableTotp({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result.message == "TOTP Enabled successfully") {
            commit(
              "setstageMsg",
              {
                stage: "totp",
                msg: `Your TOTP Registration, is successful!`,
              },
              { root: true }
            );
            commit("setLoginStage", "success_msg", { root: true });
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result.status ? res.data.result.status : ""));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async validateTotp({ state, commit, dispatch, rootGetters }: any, payload: any) {
    commit("setAuthLoader", true);
    let json: any = {
      userId: state.clientCode,
      totp: payload,
      //   macAddress: state.ipAddress?.ip,
      deviceId: state.deviceId,
      //   deviceName: state.osType,
      appName: state.appName,
      osName: state.osType,
    };
    if (rootGetters["auth/getSsoQuery"] && Object.keys(rootGetters["auth/getSsoQuery"]).length > 0 && rootGetters["auth/getSsoQuery"].appkey) {
      json.vendor = rootGetters["auth/getSsoQuery"].appkey;
    }
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .validateTotp({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.success == "Success" && !isError(res.data.result.status)) {
            commit("setAccessToken", res.data.result.accessToken ? res.data.result.accessToken : "");

            localStorage.removeItem("loginStage");
            commit("setIsLoginEnd", true);
            await dispatch("naviGateSSOValidate", res.data);
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result.status ? res.data.result.status : ""));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  // Unblock
  async unblockAccount({ state, commit, dispatch }: any, payload: any) {
    commit("setOtpData", payload);
    commit("setAuthLoader", true);
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(payload), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .unblockAccount({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.status == "Success" && !isError(res.data.result.status)) {
            commit("setClientCode", payload.userId);
            commit("setClientMobile", res.data.result.mobileNumber ? res.data.result.mobileNumber : "");
            commit("setClientEmailId", res.data.result.emailId ? res.data.result.emailId : "" );
            commit("setLoginStage", "unblockAccountVerify", { root: true });
            commit("setAuthToken", res.data.result.token ? res.data.result.token : "");
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result.status ? res.data.result.status : ""));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async unblockValidateOtp({ state, commit, dispatch }: any, payload: any) {
    commit("setAuthLoader", true);
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(payload), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .verifyUnblock({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result?.status == "Success") {
            commit("setResendCount", "reset");
            // commit("setLoginStage", "password", { root: true });

            commit(
              "setstageMsg",
              {
                stage: "mobile",
                msg: "Your account has been successfully unblocked!",
              },
              { root: true }
            );
            commit("setLoginStage", "success_msg", { root: true });
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result.status ? res.data.result.status : ""));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async forgotPassword({ state, commit, dispatch }: any, payload: any) {
    commit("setOtpData", payload);
    commit("setAuthLoader", true);
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(payload), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .forgotPassword({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }

          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result?.status == "Success") {
            commit("setClientCode", payload.userId);
            commit("setLoginStage", "forgotPasswordVerify", { root: true });
            commit("setAuthToken", res.data.result.token ? res.data.result.token : "");
            commit("setClientMobile", res.data.result.mobileNumber ? res.data.result.mobileNumber : "");
            commit("setClientEmailId", res.data.result.emailId ? res.data.result.emailId : "" );
          } else {
            commit("setErrorMessage", getErrorMessage(res.data.result.status ? res.data.result.status : ""));
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async verifyForgotPassword({ state, commit, dispatch }: any, payload: any) {
    commit("setAuthLoader", true);
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(payload), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .verifyForgotPassword({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          if (res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && !res.data.result.status.startsWith("EC")) {
            commit("setResendCount", "reset");
            commit("setAuthToken", res.data.result.token ? res.data.result.token : "");
            commit("setLoginStage", "setNewPassword", { root: true });
          } else if (res.data.result.status.startsWith("EC")) {
            commit("setErrorMessage", res.data.result.message);
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async resetPassword({ state, commit, dispatch }: any, payload: any) {
    commit("setAuthLoader", true);
    let json = {
      userId: state.clientCode,
      password: payload,
      osName: state.osType,
      deviceId: state.deviceId,
      appName: state.appName,
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .resetPassword({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          const successMsg = "Your password has been set successfully!"
          if (res.status == 200 && res.data.status == "Ok" && res.data.result && !res.data.result.status.startsWith("EC")) {
            if (router.currentRoute.value.path == "/") {
              commit(
                "setstageMsg",
                {
                  stage: "mobile",
                  msg: successMsg
                },
                { root: true }
              );

              commit("setLoginStage", "success_msg", { root: true });
            } else {
              dispatch(
                "errorHandle/toaster",
                {
                  data: {
                    title: "",
                    type: "success",
                    message: res.data.result.message,
                    duration: 4500,
                    isPossibletoMulti: false,
                  },
                  position: "",
                },
                { root: true }
              );
            }
            commit("setIsChangePasswordDialog", false);
          } else if (res.data.result.status.startsWith("EC")) {
            commit("setErrorMessage", res.data.result.message ? res.data.result.message : "");
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },
  async logout({ state, commit, dispatch }: any) {
    commit("setIsLogoutLoader", true);
    if (!state.encryptKey) {
      await dispatch("callGetInitialCall", 'logout');
    }
    let json = {
      userId: state.clientCode,
      deviceId: state.deviceId,
      appName: state.appName,
      osName: state.osType,
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    await loginService
      .logout({ cEncData: encryPtData })
      .then(
        async (res: any) => {
          if (res.data) {
            let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
            res.data = JSON.parse(decryptData);
          }
          dispatch("errorHandle/resetLocal", "", { root: true });
        },
        () => {
          dispatch("errorHandle/resetLocal", "", { root: true });
          // dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setIsLogoutLoader", false);
      });
  },
  async callTimer(_: any, payload: any) {
    timer(Number(payload));
  },

  async callSsoAPI({ state }: any, payload: any) {
    let formatKey = `${import.meta.env.VITE_IIFL_SSO_URL}?Msg=${state.clientCode}|${state.accessToken}|${payload.key}|ONT1&APPSource=CODIFI`
    let url = '' ;
    if(payload.additionalParameter){
      url = `${formatKey}${payload.additionalParameter}`
    }else{
      url = formatKey
    }
    
    window.open(url);
  },
  async naviGateSSOValidate({ state, rootGetters, commit, dispatch }: any, payload: any) {
    let stage: any = rootGetters["getLoginStage"] && rootGetters["getLoginStage"] != "sso_auth_msg" ? rootGetters["getLoginStage"] : "mobile";
    if (rootGetters["auth/getSsoQuery"] && Object.keys(rootGetters["auth/getSsoQuery"]).length > 0 && rootGetters["auth/getSsoQuery"].appkey && payload.result) {
      if (state.ssoAppDetails && state.ssoAppDetails.ssoType && (state.ssoAppDetails.ssoType == "VENDOR" || state.ssoAppDetails.ssoType == "SELF")) {
        if (payload.result.isAuthorized && payload.result.redirectUrl) {
          dispatch("navigateUrl", payload.result.redirectUrl);
        } else if (!payload.result.isAuthorized) {
          stage = "authorize";
        } else {
          commit(
            "setstageMsg",
            {
              stage: "SSO",
              msg: `Invalid App Key: The app key you entered is incorrect. Please double-check and try again.`,
            },
            { root: true }
          );
          stage = "sso_auth_msg";
        }
      } else {
        commit(
          "setstageMsg",
          {
            stage: "SSO",
            msg: `Invalid App Key: The app key you entered is incorrect. Please double-check and try again.`,
          },
          { root: true }
        );
        stage = "sso_auth_msg";
      }
      commit("setLoginStage", stage, { root: true });
    } else {
      await dispatch("getValidToken", "login");
    }
  },
  async get_Sso_App_Details({ commit, dispatch, rootGetters }: any, payload: any) {
    if(payload.from && payload.from == 'router'){
      commit('setFullpageLoader', true)
    }
    let json: any = {
      vendor: payload.appkey,
    };
    let stage: any = rootGetters["getLoginStage"] && rootGetters["getLoginStage"] != "sso_auth_msg" ? rootGetters["getLoginStage"] : "mobile";
    await loginService
      .getAppSso(json)
      .then(
        (resp) => {
          let appDetails: any = "";
          let msg = ''
          if (resp.status == 200 && resp.data.message == "Success" && resp.data.status == "Ok") {
            if (resp.data.result && resp.data.result.length > 0 && resp.data.result[0].hasOwnProperty("appName")) {
              appDetails = { ...resp.data.result[0], appkey: json.vendor };
            }
          } else {
            msg = `Invalid App Key: The app key you entered is incorrect. Please double-check and try again.`
            if (payload.from == 'router') {
              commit(
                "setstageMsg",
                {
                  stage: "SSO",
                  msg: msg,
                },
                { root: true }
              );
            } else {
              dispatch(
                "errorHandle/toaster",
                {
                  data: {
                    title: "",
                    type: "danger",
                    message: msg,
                    duration: 4500,
                  },
                  position: "",
                },
                { root: true }
              );
            }
            if(payload.from == 'router') {
              stage = "sso_auth_msg";
            }
          }
          commit("setSsoAppDetails", appDetails)
          if (payload.from && payload.from != 'router' && appDetails) {
            dispatch('getAuthorizeApi')
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setLoginStage", stage, { root: true });
         commit('setFullpageLoader', false)
      });
  },

  async getAuthorizeApi({ state, commit, dispatch }: any) {
    let json = {
      userId: state.clientCode,
      vendor: state.ssoAppDetails.appkey,
    };
    commit("setAuthLoader", true);
    await loginService
      .ssoAuthorize(json)
      .then(
        (resp) => {
          if (resp.status == 200 && resp.data.status == "Ok" && resp.data.message == "Success" && resp.data.result && resp.data.result.length > 0) {
            dispatch("navigateUrl", resp.data.result[0].redirectUrl);
          } else {
            dispatch(
              "errorHandle/toaster",
              {
                data: {
                  title: "",
                  type: "danger",
                  message: resp.data.message,
                  duration: 4500,
                },
                position: "",
              },
              { root: true }
            );
          }
        },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit("setAuthLoader", false);
      });
  },

  async navigateUrl({ commit, rootGetters }: any, payload: any) {
    if (payload.includes("https://iifl.codifi.in/?code=") || payload.includes("https://iifl.codifi.in/?authcode=") || payload.includes("null?code=") || payload.includes("null?authcode=") || payload.includes("null?authCode=")) {
      let trimUrl = "";
      let validAuthCodeKey = "";
      if (payload.includes("https://iifl.codifi.in/?code=")) {
        trimUrl = payload.replace("https://iifl.codifi.in/?code=", "").trim();
        validAuthCodeKey = "code=";
      }
      if (payload.includes("https://iifl.codifi.in/?authcode=")) {
        trimUrl = payload.replace("https://iifl.codifi.in/?authcode=", "").trim();
        validAuthCodeKey = "authcode=";
      }
      if (payload.includes("null?authcode=")) {
        trimUrl = payload.replace("null?authcode=", "").trim();
        validAuthCodeKey = "authcode=";
      }
      if (payload.includes("null?code=")) {
        trimUrl = payload.replace("null?code=", "").trim();
        validAuthCodeKey = "code=";
      }
      if (payload.includes("null?authCode=")) {
        trimUrl = payload.replace("null?authCode=", "").trim();
        validAuthCodeKey = "authCode=";
      }
      let removeUrl = trimUrl.replace("null", "");
      let appkey = removeUrl.includes("&") ? removeUrl.split("&")[0] : removeUrl;
      commit("setAuthCode", appkey);
      commit("setIsAuthDialog", true);
      const params = new URLSearchParams(validAuthCodeKey + trimUrl);
      router.replace({ path: router.currentRoute.value.path, query: Object.fromEntries(params.entries()) });
    } else {
      let isSelf = router.currentRoute.value.path == '/';
      let redirectUrl = payload;
      if (rootGetters["auth/getSsoQuery"] && Object.keys(rootGetters["auth/getSsoQuery"]).length > 0 && rootGetters["auth/getSsoQuery"].redirecturl && payload.includes('?')) {
        const ssoQuery = getRawQueryParams();

        redirectUrl = ssoQuery.redirecturl;

        const keysToSkip = ['redirecturl', 'appkey', 'v'];

        let additionalParams = Object.keys(ssoQuery)
          .filter(key => !keysToSkip.includes(key))
          .map(key => `&${key}=${ssoQuery[key]}`)
          .join('');

        let checkQuery = payload.includes('?') ? payload.split('?') : ''
        let formatedQuery = ''
        if (checkQuery) {
          let filterQueryParams = checkQuery.filter((el: any) => el.includes('&')).map((el: any) => el.split('&')).flat()
          if (filterQueryParams && filterQueryParams.length > 0) {
            for (let qry of filterQueryParams) {
              if (qry && (qry.startsWith('auth') || qry.startsWith('client'))) {
                formatedQuery ? formatedQuery += `&${qry}` : formatedQuery = qry
              }
            }
          }

        }
        if (additionalParams) {
          redirectUrl += redirectUrl.includes('?') ? `${additionalParams}&${formatedQuery}` : `?${additionalParams.substring(1, additionalParams.length - 1)}&${formatedQuery}`;
        } else {
          redirectUrl += redirectUrl.includes('?') ? `?${formatedQuery}` : `?${formatedQuery}`;
        }
      }
      window.open(redirectUrl, isSelf ? "_self" : "_blank");
    }
  },
  
  async callGetInitialCall({state,commit, dispatch }: any, payload:any) {
   
    if(!state.lastGetEncryptCall){
      commit('setLastGetEncryptCall', payload)
      commit("setAuthLoader", true);
      const keyPair = await clientForge.generateKeyPair().then((resp) => {
        return resp;
      });
      let json: any = {
        ceData: keyPair.publicKeyBase64,
      };
      await loginService
        .getInitialCall(json)
        .then(
          async (resp) => {
            if (resp.status == 200 && resp.data && resp.data.cPubKey) {
              await commit("setEncryptKey", {
                clientPublicKey: keyPair.publicKeyBase64,
                clientPrivateKey: keyPair.privateKeyBase64,
                serverPublicKey: resp.data.cPubKey,
              });
            }
          },
          (err: any) => {
            dispatch("errorHandle/errorLog", err, { root: true });
          }
        )
        .finally(() => {
          commit("setAuthLoader", false);
        });
    }
      

  },
  async getValidToken({state,commit, dispatch}:any, payload:any){
    commit('setFullpageLoader', true)
    commit("setAuthLoader", true)
    commit("errorHandle/setFailureAction", payload,{root: true});
    if (!state.encryptKey) {
      await dispatch("callGetInitialCall", 'getValidToken');
    }
    let json = {
      userId: state.clientCode,
      token: state.accessToken
    };
    let encryPtData = await clientForge.clientSideEncryption(JSON.stringify(json), state.encryptKey.serverPublicKey, state.encryptKey.clientPublicKey);
    loginService.validToken({ cEncData: encryPtData }).then(async(res: any) =>{
      if (res.data) {
        let decryptData = await clientForge.simulateClientDecryption(res.data.cRespEncData, state.encryptKey.clientPrivateKey);
        res.data = JSON.parse(decryptData);
      }
      if(res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.status && res.data.result.status == "Success"){
        (payload == "router" || payload == "login") ? await router.push("/home") : ''
        payload == "login" ? dispatch("profile/getProfile", payload,{ root: true }) : ''
      }
      if(res.status == 200 && res.data.status == "Ok" && res.data.message == "Success" && res.data.result && res.data.result.status && res.data.result.status == "EC044"){
        let activeQuery = router.currentRoute.value.query
        let isPostLogin = activeQuery && Object.keys(activeQuery).length > 0 && activeQuery.clientCode && activeQuery.sessionId
        if(isPostLogin){
          router.replace({path:'/', query: {}})
        }
        dispatch("errorHandle/errorLog", {response: {status: 401}}, { root: true });
      }
      
   },
        (err: any) => {
          dispatch("errorHandle/errorLog", err, { root: true });
        }
      )
      .finally(() => {
        commit('setFullpageLoader', false)
        commit("setAuthLoader", false);
      });
  }
};
const mutations = {
  setAuthLoader(state: any, payload: any) {
    state.loader = payload;
  },
  setErrorOn(state: any, payload: any) {
    state.errorOn = payload;
  },
  setClientName(state: any, payload: any) {
    state.clientName = payload;
  },
  setOtpData(state: any, payload: any) {
    state.otpData = payload;
  },
  setClientCode(state: any, payload: any) {
    state.clientCode = payload;
    localStorage.setItem("clientCode", payload);
  },
  setAuthToken(state: any, payload: any) {
    state.authToken = payload;
    localStorage.setItem("authToken", JSON.stringify(payload));
  },

  setAccessToken(state: any, payload: any) {
    state.accessToken = payload;
    localStorage.setItem("accessToken", JSON.stringify(payload));
  },

  setWrontPassword(state: any, payload: any) {
    state.wrongPassword = payload;
  },
  setErrorMessage(state: any, payload: any) {
    state.errorMessage = payload;
  },
  setQRCode(state: any, payload: any) {
    state.qrCode = payload;
  },
  setSecretKey(state: any, payload: any) {
    state.secretKey = payload;
  },
  setClientMobile(state: any, payload: any) {
    state.clientMobile = payload;
  },
  setClientEmailId(state:any, payload:any) {
    state.clientEmailId = payload
  },
  setDeviceId(state: any, payload: any) {
    state.deviceId = payload;
  },
  setOsType(state: any, payload: any) {
    state.osType = payload;
  },
  setIpAddress(state: any, payload: any) {
    state.ipAddress = payload;
  },
  setIsLogoutDialog(state: { isLogoutDialog: any }, payload: any) {
    state.isLogoutDialog = payload;
  },
  setSsoQuery(state: any, payload: any) {
    state.ssoQuery = payload;
  },
  setIsAuthDialog(state: any, payload: any) {
    state.isAuthDialog = payload;
  },
  setAuthCode(state: any, payload: any) {
    state.authCode = payload;
  },
  setResendCount(state: { resendCount: any }, payload: any) {
    state.resendCount = payload && payload == "reset" ? 1 : state.resendCount + 1;
    localStorage.setItem("resendCount", state.resendCount);
  },
  setTimerValue(state: { timerValue: any }, payload: any) {
    state.timerValue = payload;
  },
  setIsLoginEnd(state: { isLoginEnd: any }, payload: any) {
    state.isLoginEnd = payload;
    localStorage.setItem("isLoginEnd", payload);
  },
  setIsChangePasswordDialog(state: { isChangePasswordDialog: any }, payload: any) {
    state.isChangePasswordDialog = payload;
  },
  setSsoAppDetails(state: any, payload: any) {
    state.ssoAppDetails = payload;
  },
  setEncryptKey(state: any, payload: any) {
    state.encryptKey = payload;
  },
  setIsLogoutLoader(state: { isLogoutLoader: boolean }, payload: boolean) {
    state.isLogoutLoader = payload;
  },
  RESET_STATE(state: any) {
    Object.assign(state, getDefaultState());
  },
  setLastGetEncryptCall(state:any, payload:any){
    state.lastGetEncryptCall = payload
  },
  setFullpageLoader(state:any, payload:any){
    state.fullpageLoader = payload
  }
};
const getters = {
  getIsLogoutDialog: (state: any) => state.isLogoutDialog,
  getSsoQuery: (state: any) => state.ssoQuery,
  getErrorMessage: (state: any) => state.errorMessage,
  getResendTime: (state: { resendTime: any }) => state.resendTime,
  getTimerValue: (state: { timerValue: any }) => state.timerValue,
  getIsChangePasswordDialog: (state: { isChangePasswordDialog: any }) => state.isChangePasswordDialog,
  getOsType: (state: { osType: string }) => state.osType,
  getDeviceId: (state: { deviceId: string }) => state.deviceId,
  getIsLogoutLoader: (state: { isLogoutLoader: boolean }) => state.isLogoutLoader,
  getAccessToken: (state: { accessToken: string }) => state.accessToken,
  getClientCode: (state: { clientCode:string }) => state.clientCode,
  getClientEmailId: (state: { clientEmailId: string }) => state.clientEmailId,
  getVersionNo: (state: { versionNo: string }) => state.versionNo,
  getAppName: (state:any) => state.appName,
};
const auth = {
  namespaced: true,
  state: state,
  actions: actions,
  mutations: mutations,
  getters: getters,
};
export default auth;


// handle redirect URL in SSO query
function getRawQueryParams() {
  const url = window.location.href;
  let query = '';
  const hashIndex = url.indexOf('#/?');
  const altHashIndex = url.indexOf('#/');
  if (hashIndex !== -1) {
    query = url.substring(hashIndex + 3);
  } else if (altHashIndex !== -1 && url.includes('?')) {
    query = url.substring(url.indexOf('?', altHashIndex) + 1);
  } else if (url.includes('?')) {
    let checkQuery = url.split('?')
    if(checkQuery.length > 0) {
      checkQuery.forEach((el:any, idx:any) => {
        if(idx != 0) {
          query ? query += `?${el}` : query = `${el}`
        }
      })
    }
  }
  const result:any = {};
  const parts = query.split('&');

  let i = 0;
  while (i < parts.length) {
    const [rawKey, ...rest] = parts[i].split('=');
    const key = rawKey;
    let value = rest.join('=');

    result[key] = value;
    i++;
  }

  return result;
}