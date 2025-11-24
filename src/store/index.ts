import { createStore } from "vuex";
import router from "../router/index.ts";
import "vue3-toastify/dist/index.css";
import { exchangeMapping } from "../composables/commonFunctions.ts"

// files
import auth from "./modules/auth.ts";
import errorHandle from "./modules/errorhandling.ts";
import common from "./modules/common.ts";
import {buildtime} from "../../package.json"
const store = createStore({
  state: {
    exchangeVersion: "1.0.07",
    appVersion: "1.0.0",
    buildDateAndTime: buildtime,
    loginStage: "mobile",
    activePageTab: 0,
    stageMsg: null,
    env: import.meta.env.VITE_ENV,
    window : {},
    fraudAlertLocalKey: "fraud_alert_last_seen",
  },
  mutations: {
    setLoginStage(state: any, payload: any) {
      state.loginStage = payload;
      payload && payload != "sso_auth_msg" ? localStorage.setItem("loginStage", payload) : "";
    },
    setActivePageTab(state: any, payload: any) {
      state.activePageTab = payload;
    },
    setQuries(state: any, payload: any) {
      let tempQuries: any = state.queries;
      let path = payload.path ? payload.path.toString().replace("/", "") : router.currentRoute.value.path.toString().replace("/", "");
      if (payload.action == "intial") {
        tempQuries = payload.data;
      } else if (payload.action == "override") {
        if (payload.data.path && tempQuries[payload.data.path]) {
          payload.data.hasOwnProperty("tab") ? (tempQuries[payload.data.path].query.tab = payload.data.tab) : "";
          payload.data.hasOwnProperty("sTab1") ? (tempQuries[payload.data.path].query.sTab1 = payload.data.sTab1) : "";
          state.activePageTab = payload.data.sTab1 ? payload.data.sTab1 : payload.data.tab;
        }
      } else {
        state.defaultQueries && state.defaultQueries[path] && !tempQuries[path] ? (tempQuries[path] = state.defaultQueries[path]) : "";
        if (path && tempQuries[path]) {
          payload.data.hasOwnProperty("tab") ? (tempQuries[path].query.tab = payload.data.tab) : "";
          payload.data.hasOwnProperty("sTab1") ? (tempQuries[path].query.sTab1 = payload.data.sTab1) : "";
          payload.data.hasOwnProperty("sTab2") ? (tempQuries[path].query.sTab2 = payload.data.sTab2) : "";
        }
      }
      state.queries = tempQuries;
      localStorage.setItem("tabQuries", JSON.stringify(tempQuries));
    },
    setstageMsg(state: any, payload: any) {
      state.stageMsg = payload;
    },
    setActionBtnParams(state:any, params:any) {
      state.actionBtnParams = params;
    },
    setIsRiskdiskcloursure(state: any, payload: any) {
      state.isRiskdiskcloursure = payload;
      payload ? localStorage.setItem("isRisk", JSON.stringify(payload)) : localStorage.removeItem("isRisk");
    },
    setChartUrl(state: any, payload: any) {
      state.chartUrl = payload;
    },
    setMiniChartUrl(state:any, payload:any) {
      state.miniChartUrl = payload
    },
    setHeaderMenu(state: any, payload: any) {
      state.headerMenu = payload;
    },
    setOrderTabs(state:any, payload:any) {
      state.orderTabs = payload
    },
    setWindowSize(state:any, payload:any) {
      state.window = payload
    },
    setIsBetaDialog(state:any, payload:any){
      state.isBetaDialog = payload
    },
    setCommodityInfo(state:any, payload:any){
      state.commodityInfo = payload
    },
    setIsFilterApplied(state:any, payload:any){
      state.isFilterApplied = payload
    },
    setActiveFilterArray(state:any, payload:any){
      state.activeFilterArray = payload
    },
    setIsDormantDialog(state: any, payload: any) {
      state.isDormantDialog = payload
    },
    setCommonFilter(state: any, payload: any) {
      state.commonFilter = payload
    },
  },
  actions: {
    actionBtnParams({ commit }:any, params:any) {
      commit("setActionBtnParams", params);
    },
    async updateChartUrl({ state, commit, rootGetters, dispatch }: any, chartData: any) {
      if(!rootGetters["common/getFormAuthToken"]) {
          await dispatch("common/getFormAuthToken");
      }
      await dispatch("ow/getContractInfo", {
        exchange: chartData.exchange,
        token: chartData.token || chartData.instrumentId,
        from: 'chart'
      });
      const infoData = rootGetters["ow/getContractChartData"] ? rootGetters["ow/getContractChartData"] : '';
      if (!chartData || !infoData) return;
      
      const isCash = infoData.exchange == 'NSEEQ' || infoData.exchange == "BSEEQ"
      const optionType = infoData.optionType
      const isOption = (optionType == 'CE' || optionType == 'PE') && !isCash
      const isFuture = infoData.optionType == 'XX' || infoData.optionType == '' && !isCash
      const type = await dispatch('findChartType', infoData)
      const strikePrice = await dispatch('findStrikePrice', infoData.formattedInsName)
      const symbol = infoData.symbol      
      
      localStorage.setItem("chartData", JSON.stringify(chartData));
      const cd = chartData;
      const chartDomain = chartData?.chartType == 'mini' ? import.meta.env.VITE_MINI_CHART_URL : import.meta.env.VITE_CHART_URL
      let baseUrl = `${chartDomain}/${chartData?.chartType == 'mini' ? 'index.html' : 'basic.html'}?`;
      const exch: any = exchangeMapping.get(cd.exchange) || null;
      const appName = rootGetters['auth/getAppName'];
      const appVersion = state.appVersion;
      // const osType = rootGetters["auth/getOsType"]; Harsel menioned keep it as the WEBEXTERNAL then only template will available on the mobile
      const clientCode = rootGetters["auth/getClientCode"];
      const theme = rootGetters["settings/getTheme"];
      const params = new URLSearchParams({
        type: type,
        period: "1",
        exchange: exch.code,
        exchType: exch.type,
        range: "D",
        symbol: symbol,
        scripCode: cd.token,
        appName: appName,
        appVer: appVersion,
        osName: "WEBEXTERNAL",
        loginId: clientCode,
        clientCode: clientCode,
        theme: theme,
      });
      if(isFuture || isOption) {
        const expiry = await dispatch('parseExpiry', infoData.expiry)
        params.set('expiry_date', expiry);
      }
      if(isOption) {
        params.set('option_type', optionType);
        params.set('strike_price', strikePrice);
      }
      // console.log("ChartParmas ====>", params.toString());
      baseUrl = baseUrl + params.toString();
      commit("setMiniChartUrl", "");
      commit("setChartUrl", "");
      if(chartData?.chartType == 'mini') {
        commit("setMiniChartUrl", baseUrl);
      } else {
        commit("setChartUrl", baseUrl);
      }
    },
    updateHeaderMenuCount({ state, commit, rootGetters }: any) {
      const positionsCount = Array.isArray(rootGetters["position/getPositionsList"]) ? rootGetters["position/getPositionsList"].length : null;
      const holdingsCount = Array.isArray(rootGetters["holding/getHoldList"]) ? rootGetters["holding/getHoldList"].length : null;
      state.headerMenu.forEach((el: any) => {
        if (el.name == "Positions") {
          el.count = positionsCount ? ` (${positionsCount})` : "";
        } else if (el.name == "Holdings") {
          el.count = holdingsCount ? ` (${holdingsCount})` : "";
        }
      });
      commit("setHeaderMenu", state.headerMenu);
    },

    async validSession({commit}: any) {
      let accessToken = localStorage.getItem("accessToken") && localStorage.getItem("accessToken") != "undefined" && localStorage.getItem("accessToken") != "null" ? JSON.parse(localStorage.getItem("accessToken")!) : null;
      let clientCode = localStorage.getItem("clientCode") && localStorage.getItem("clientCode") != "undefined" && localStorage.getItem("clientCode") != "null" ? localStorage.getItem("clientCode") : null;
      clientCode ? commit("auth/setClientCode", clientCode, { root:true }) : "";
      accessToken ? commit("auth/setAccessToken", accessToken, { root:true }) : "";
      return accessToken && clientCode
    },

    updateOrderMenuCount({ state, commit, rootGetters }: any) {
      const ordersCount = Array.isArray(rootGetters["orders/getAllOrders"]) ? rootGetters["orders/getAllOrders"].length : null;
      const pendingCount = Array.isArray(rootGetters["orders/getOpenOrders"]) ? rootGetters["orders/getOpenOrders"].length : null;
      const tradeCount = Array.isArray(rootGetters["orders/getTradeBook"]) ? rootGetters["orders/getTradeBook"].length : null;
      const gttCount = Array.isArray(rootGetters["gtt/getGttList"]) ? rootGetters["gtt/getGttList"].length : null;

      state.orderTabs.forEach((el: any) => {
        if (el.name == 'All') {
          el.count = ordersCount
        } else if (el.name == 'Pending') {
          el.count = pendingCount
        } else if (el.name == 'Executed') {
          el.count = tradeCount
        } else if (el.name == 'GTT') {
          el.count = gttCount
        }
      });
      commit("setOrderTabs", state.orderTabs);
    },

    async findChartType(_: any, infoData: any) {
      const isCash = infoData.exchange == 'NSEEQ' || infoData.exchange == "BSEEQ"
      const isOption = infoData.optionType == 'CE' || infoData.optionType == 'PE'
      const isFuture = (infoData.optionType == 'XX' || infoData.optionType == '') && !isCash
      const isCurrency = infoData.exchange == 'NSECURR' || infoData.exchange == "BSECURR"
      
      const isCommodity = infoData.exchange == 'MCXCOMM' || infoData.exchange == "NCDEXCOMM" || infoData.exchange == "NSECOMM" || infoData.exchange == "BSECOMM"
      const isFNO = infoData.exchange == 'NSEFO' || infoData.exchange == 'BSEFO'
      let type = 'overview'
      if(isCash) {
        type = 'overview'
      } else if(isOption && (isCurrency || isCommodity)) {
        type = 'options-curcom'
      } else if(isFuture && (isCurrency || isCommodity)) {
        type = 'future-curcom'
      } else if(isOption && isFNO) {
        type = 'options'
      } else if(isFuture && isFNO) {
        type = 'futures'
      }
      return type;
    },

    async findStrikePrice(_: any, string: any) {
      const match = string.match(/(\d+)\s+(CE|PE)\b/i);
      const strikePrice = match ? parseInt(match[1]) : null;
      return strikePrice
    },

    async parseExpiry(_: any, input: any) {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

      const [year, month, day] = input.split("-");
      return `${day}-${months[parseInt(month, 10) - 1]}-${year}`;
    },
  },
  getters: {
    getActivePageTab: (state:any) => state.activePageTab,
    getOrderTabs: (state:any) => state.orderTabs,
    getLoginStage: (state:any) => state.loginStage,
    getstageMsg: (state:any) => state.stageMsg,
    getInvestEqTabs: (state:any) => state.investEqTabs,
    getIdeaTabs: (state:any) => state.ideaTabs,
    getetftabs: (state:any) => state.etfs,
    getideasEquitytabs: (state:any) => state.ideasEquitytabs,
    getActionBtnParams: (state:any) => state.actionBtnParams,
    getFundsSSO: (state:any) => state.fundsSSO,
    getChartUrl: (state: any) => state.chartUrl,
    getMiniChartUrl: (state: any) => state.miniChartUrl,
    getHeaderMenu: (state: any) => state.headerMenu,
    getQueries: (state: any ) => state.queries,
    getBuildVersion: ( state:any ) => state.buildVersion,
    getExchangeVersion: (state:any) => state.exchangeVersion,
    getWindowSize: (state:any) => state.window,
    getProfileMenu: (state:any) => state.profileMenu,
    getIsMobileView: (state: any ) => { return state.window.width < 1024},
    getAppVersion: (state:any) => state.appVersion,
    getActiveFilterArray: (state:any) => state.activeFilterArray,
    getIsDormantDialog: (state:any) => state.isDormantDialog,
    getHaptikNonVisiblePaths: (state:any) => state.haptikNonVisiblePaths
  },
  modules: {
    auth,
    errorHandle,
    common,
  },
});

export default store;
