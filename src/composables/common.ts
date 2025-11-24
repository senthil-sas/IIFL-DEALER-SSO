import { computed } from "vue";
import store from "../store";
import {setPrice,getChg} from  './commonFunctions'
import router from "../router";
const closeDepth = () => {
  store.commit("watch/setDepthIndex", -1);
  store.commit("watch/setDepthData", "");
  store.commit("watch/setIsDepthDialog", false);
};

const openDepthDialog = (scripData: any, from?:string) => {
  scripData.from = from || ''
  store.commit("watch/setDepthData", scripData);
  store.commit("watch/setIsDepthDialog", true);
};
const currentExch = computed(() => store.getters["ow/getCurrentExch"]);

  function setDefaultValues(scrip: any, holdList: any) {
     
  let zeroVal = "0.00";
  if (
    (scrip.segment && scrip.segment.includes("_idx")) ||
    scrip.segment == "INDEX"
  ) {
    scrip.exchIndex = `${scrip.exchange}::index`;
  }

  if (holdList && holdList.length > 0) {
    holdList.forEach((el: any) => {
      if (el.exchange == scrip.exchange && el.token == scrip.token) {
        scrip.holdQty = el.netQty;
      }
    });
  }

  scrip.pdc = scrip.pdc ? scrip.pdc : 0;

  let tickerData: any = (window as any).tick;
  let key = `${scrip.exchange}|${scrip.token}`;
  scrip.oi =
    tickerData && tickerData[key] && tickerData[key].oi
      ? tickerData[key].oi
      : zeroVal; 
      
  scrip.o =
    tickerData && tickerData[key] && tickerData[key].o
      ? tickerData[key].o
      : zeroVal;
  scrip.h =
    tickerData && tickerData[key] && tickerData[key].h
      ? tickerData[key].h
      : zeroVal;
  scrip.l =
    tickerData && tickerData[key] && tickerData[key].l
      ? tickerData[key].l
      : zeroVal;
  scrip.c =
    tickerData && tickerData[key] && tickerData[key].c
      ? tickerData[key].c
      : zeroVal;

  scrip.pdc =
    tickerData && tickerData[key] && tickerData[key].c
      ? tickerData[key].c
      : zeroVal;

  scrip.ltp =
    tickerData && tickerData[key] && tickerData[key].lp
      ? tickerData[key].lp
      : scrip.pdc;

  scrip.chg = getChg(scrip.ltp, scrip.pdc, scrip.exchange);
  scrip.pchg =
    tickerData && tickerData[key] && tickerData[key].pc
      ? tickerData[key].pc
      : zeroVal;

  scrip.BPrice1 =
    tickerData && tickerData[key] && tickerData[key].bp1
      ? tickerData[key].bp1
      : zeroVal;
  scrip.BPrice2 =
    tickerData && tickerData[key] && tickerData[key].bp2
      ? tickerData[key].bp2
      : zeroVal;
  scrip.BPrice3 =
    tickerData && tickerData[key] && tickerData[key].bp3
      ? tickerData[key].bp3
      : zeroVal;
  scrip.BPrice4 =
    tickerData && tickerData[key] && tickerData[key].bp4
      ? tickerData[key].bp4
      : zeroVal;
  scrip.BPrice5 =
    tickerData && tickerData[key] && tickerData[key].bp5
      ? tickerData[key].bp5
      : zeroVal;
  scrip.BOrders1 =
    tickerData && tickerData[key] && tickerData[key].bo1
      ? tickerData[key].bo1
      : 0;
  scrip.BOrders2 =
    tickerData && tickerData[key] && tickerData[key].bo2
      ? tickerData[key].bo2
      : 0;
  scrip.BOrders3 =
    tickerData && tickerData[key] && tickerData[key].bo3
      ? tickerData[key].bo3
      : 0;
  scrip.BOrders4 =
    tickerData && tickerData[key] && tickerData[key].bo4
      ? tickerData[key].bo4
      : 0;
  scrip.BOrders5 =
    tickerData && tickerData[key] && tickerData[key].bo5
      ? tickerData[key].bo5
      : 0;
  scrip.BQty1 =
    tickerData && tickerData[key] && tickerData[key].bq1
      ? tickerData[key].bq1
      : 0;
  scrip.BQty2 =
    tickerData && tickerData[key] && tickerData[key].bq2
      ? tickerData[key].bq2
      : 0;
  scrip.BQty3 =
    tickerData && tickerData[key] && tickerData[key].bq3
      ? tickerData[key].bq3
      : 0;
  scrip.BQty4 =
    tickerData && tickerData[key] && tickerData[key].bq4
      ? tickerData[key].bq4
      : 0;
  scrip.BQty5 =
    tickerData && tickerData[key] && tickerData[key].bq5
      ? tickerData[key].bq5
      : 0;

  scrip.totalbuyqty =
    tickerData && tickerData[key] && tickerData[key].tbq
      ? tickerData[key].tbq
      : 0;

  scrip.SPrice1 =
    tickerData && tickerData[key] && tickerData[key].sp1
      ? tickerData[key].sp1
      : zeroVal;
  scrip.SPrice2 =
    tickerData && tickerData[key] && tickerData[key].sp2
      ? tickerData[key].sp2
      : zeroVal;
  scrip.SPrice3 =
    tickerData && tickerData[key] && tickerData[key].sp3
      ? tickerData[key].sp3
      : zeroVal;
  scrip.SPrice4 =
    tickerData && tickerData[key] && tickerData[key].sp4
      ? tickerData[key].sp4
      : zeroVal;
  scrip.SPrice5 =
    tickerData && tickerData[key] && tickerData[key].sp5
      ? tickerData[key].sp5
      : zeroVal;

  scrip.Sorders1 =
    tickerData && tickerData[key] && tickerData[key].so1
      ? tickerData[key].so1
      : 0;
  scrip.Sorders2 =
    tickerData && tickerData[key] && tickerData[key].so2
      ? tickerData[key].so2
      : 0;
  scrip.Sorders3 =
    tickerData && tickerData[key] && tickerData[key].so3
      ? tickerData[key].so3
      : 0;
  scrip.Sorders4 =
    tickerData && tickerData[key] && tickerData[key].so4
      ? tickerData[key].so4
      : 0;
  scrip.Sorders5 =
    tickerData && tickerData[key] && tickerData[key].so5
      ? tickerData[key].so5
      : 0;

  scrip.SQty1 =
    tickerData && tickerData[key] && tickerData[key].sq1
      ? tickerData[key].sq1
      : 0;
  scrip.SQty2 =
    tickerData && tickerData[key] && tickerData[key].sq2
      ? tickerData[key].sq2
      : 0;
  scrip.SQty3 =
    tickerData && tickerData[key] && tickerData[key].sq3
      ? tickerData[key].sq3
      : 0;
  scrip.SQty4 =
    tickerData && tickerData[key] && tickerData[key].sq4
      ? tickerData[key].sq4
      : 0;
  scrip.SQty5 =
    tickerData && tickerData[key] && tickerData[key].sq5
      ? tickerData[key].sq5
      : 0;

  scrip.totalsellqty =
    tickerData && tickerData[key] && tickerData[key].tsq
      ? tickerData[key].tsq
      : 0;

  scrip.volume =
    tickerData && tickerData[key] && tickerData[key].v ? tickerData[key].v : 0;
  scrip.lc =
    tickerData && tickerData[key] && tickerData[key].lc
      ? tickerData[key].lc
      : zeroVal;
  scrip.uc =
    tickerData && tickerData[key] && tickerData[key].uc
      ? tickerData[key].uc
      : zeroVal;

  scrip.ltt =
    tickerData && tickerData[key] && tickerData[key].ltt
      ? tickerData[key].ltt
      : 0;
  scrip.ltq =
    tickerData && tickerData[key] && tickerData[key].ltq
      ? tickerData[key].ltq
      : zeroVal;
  scrip.avg =
    tickerData && tickerData[key] && tickerData[key].ap
      ? tickerData[key].ap
      : zeroVal;
  scrip.weekHigh =
    tickerData && tickerData[key] && tickerData[key]["52h"]
      ? tickerData[key]["52h"]
      : 0;
  scrip.weeklow =
    tickerData && tickerData[key] && tickerData[key]["52l"]
      ? tickerData[key]["52l"]
      : 0;
  scrip.expiry =
    tickerData && tickerData[key] && tickerData[key].expiry
      ? tickerData[key].expiry
      : scrip.expiry;
  return scrip;
}

const changeTab = (tab: any) => {
  let activePrimaryTab = store.getters["watch/getActivePrimaryTab"];
  let userdefinedList = store.getters["watch/getUserdefinedList"];
  let predefinedList = store.getters["watch/getPredefinedList"];

  if (activePrimaryTab == "watchlist") {
    store.commit("watch/setActiveUserdefinedTab", tab);

    store.commit(
      "watch/setActiveList",
      userdefinedList[tab]?.scrips ? userdefinedList[tab]?.scrips : []
    );
    const exchanges = userdefinedList[tab]?.scrips.map(
      (obj: any) => obj.exchange
    );

    // Use a Set to filter out duplicates
    const uniqueExch = [...new Set(exchanges)];
    store.commit("watch/setWatchlistExchanges", uniqueExch);
    //  store.commit("watch/setActiveList", []);
  }

  if (activePrimaryTab == "predefinedlist") {
    store.commit("watch/setActivePredefinedTab", tab);

    let list: any = predefinedList[tab].scrips
      ? predefinedList[tab].scrips
      : [];
    // store.commit("watch/setActiveList", list);
    store.dispatch("watch/setActiveList", list)

    const exchanges = predefinedList[tab]?.scrips.map(
      (obj: any) => obj.exchange
    );

    // Use a Set to filter out duplicates
    const uniqueExch = [...new Set(exchanges)];
    store.commit("watch/setWatchlistExchanges", uniqueExch);
  }
  store.dispatch("watch/checkSocketStatus");
  const activeSortKey = store.getters["watch/getActiveSortKey"];
  commonSort(activeSortKey);
};
const enableOw = () => {
  // store.commit("ow/setIsReviewOrder", false);
  store.commit("ow/setOrderStage", "fill");
  store.commit("ow/setIsOwVisible", true);
};
const calculatePrc = (ltp: number, percentage: number) => {
  let value: number = ltp + (ltp * percentage) / 100;
  return value ? setPrice(value, currentExch.value) : value;
};


const calculateChangePrc = (ltp: any, pdc: any) => {
  const chg = pdc - ltp;
  return setPrice(chg, currentExch.value);
};

const keyPressNumeric = (event: any, data: any) => {
  if (event.target.value.length > 10) {
    event.preventDefault();
    return false;
  }
  var inp = String.fromCharCode(event.keyCode);
  if (event.keyCode == 46) {
    if (data.includes(".")) {
      event.preventDefault();
    }
  }
  if (event.keyCode != 13) {
    if (/^[0-9\d,]*\.?[0-9\d,]*$/.test(inp)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
};

const ruppesFormat = (num: any) => {
  var n1, n2;
  num = num + "" || "";
  n1 = num.split(".");
  n2 = n1[1] || null;
  n1 = n1[0]?.toString()?.replace(/(\d)(?=(\d\d)+\d$)/g, "$1,");
  num = n2 ? n1 + "." + n2 : n1;
  return num;
};

const removeComma = (value: any) => {
  let v = value?.toString().replace(/,/g, ",");
  return parseFloat(v);
};

function getProfileDP(name: string) {
  const parts = name?.split(" ");
  let initials;
  if (parts?.length) {
    initials = parts.map((part) => part.charAt(0).toUpperCase()).join("");
  }
  return initials;
}
function setOrderPreference() {}
function getPriceTypeName(priceType: string) {
  if (priceType) {
    if (priceType == "L") {
      return "Limit";
    } else if (priceType == "MKT") {
      return "Market";
    } else {
      return priceType;
    }
  } else {
    return "";
  }
}
function getPcodeName(product: string) {
  if (product) {
    if (product == "MIS") {
      return "Intraday";
    } else if (product == "CNC") {
      return "Delivery";
    } else {
      return product;
    }
  } else {
    return "";
  }
}
function getOrderTypeName(orderType: string) {
  if (orderType) {
    if (orderType == "Cover") {
      return "CO";
    } else if (orderType == "bracket") {
      return "BO";
    } else {
      return orderType;
    }
  } else {
    return "";
  }
}
function callChart() {
  // chartBus.methods.checkMethod(data, "common");
}
function convertProduct(getConvertData: any) {
  return getConvertData["exchange"] == "NSEFO" ||
    getConvertData["exchange"] == "BSEFO"
    ? getConvertData.product == "CNC"
      ? "MIS"
      : "CNC"
    : getConvertData.product == "NRML"
    ? "MIS"
    : "NRML";
}
async function openAnalysis(data: any) {
  store.commit("ow/setSelectedData", data)
  store.commit("ow/setcalledPage", 'stockdetails')
  // store.commit("ow/setshowOwType", type.charAt(0).toUpperCase() + type.slice(1))
  await store.dispatch("ow/getContractInfo", {
    data: data,
    page: 'stockdetails',
  });
  data.contractInfo = store.getters["ow/getContractData"]
  store.commit("analysis/setAnalysisData", data);
  setTimeout(() => {
  router.push("/analysis");
  }, 1);
}

function setChangeType(prod: any, type: any) {
  let OrderType: any =
    prod == "CO" || prod == "BO" || prod == "Regular"
      ? prod
      : prod == "AMO"
      ? "Regular"
      : store.state.ow.modelOrderTab;

  store.commit("ow/setModelOrderTab", OrderType);
  if (type == "orderType") {
    store.commit("ow/setIsAmo", prod == "AMO");
  }

  prod == "CO" ? store.commit("ow/setIsStopLoss", false) : "";
  prod == "BO" ? store.commit("ow/setModelValitityType", "DAY") : "";
  if (type == "price") {
    store.commit("ow/setPriceType", prod);
    store.dispatch("ow/changeOrderType", "change");
  }
  prod == "CO" || prod == "BO"
    ? store.commit("ow/setActivePcodeAndIndex", { key: "MIS", id: 0 })
    : "";

  (prod == "BO" || prod == "CO") && store.state.ow.priceType != "SL"
    ? store.commit("ow/setPriceType", "L")
    : "";
  if (type == "prodType") {
    store.commit("ow/setactivePcode", prod);
  }

  //
  store.commit("ow/setPreference", {
    orderTab: store.state.ow.modelOrderTab,
    prodType: store.state.ow.activePcode,
    PriceType: store.state.ow.priceType,
    validType: store.state.ow.modelValitityType,
    // isStoploss: this.isStopLoss,
    // coPer: this.modelCoverPercentage,
    // freqency: this.frequency,
  });

  store.dispatch("ow/setPrcAndProdTypes", "change");
}

function formatedate(date: any, format: any) {
  const currentDate = new Date(date);
  let tempDate =
    currentDate.getDate() > 9
      ? currentDate.getDate()
      : `0${currentDate.getDate()}`;
  let tempMonth =
    currentDate.getMonth() + 1 > 9
      ? currentDate.getMonth() + 1
      : `0${currentDate.getMonth() + 1}`;
  let tempYear = currentDate.getFullYear();
  let tempHour = currentDate.getHours().toString().padStart(2, "0");
  let tempMins = currentDate.getMinutes().toString().padStart(2, "0");
  let tempSecs = currentDate.getSeconds().toString().padStart(2, "0");
  let formattedDate;
  if (format == "YYYY-MM-DD") {
    formattedDate = `${tempYear}-${tempMonth}-${tempDate}`;
  } else if (format == "D-T") {
    formattedDate = `${tempDate}-${tempMonth}-${tempYear} ${tempHour}:${tempMins}:${tempSecs}`;
  } else if (format == "T") {
    formattedDate = `${tempHour}: ${tempMins}:${tempSecs}`;
  } else {
    formattedDate = `${tempDate}/${tempMonth}/${tempYear}`;
  }

  return formattedDate;
}

function getDisplayName(scripData: any) {
  let displayName = "";
  if (
    scripData &&
    (scripData.exchange == "NSEFO" || scripData.exchange == "BSEFO")
  ) {
    displayName =
      scripData && scripData.tradingSymbol
        ? scripData.tradingSymbol
        : scripData && scripData.formattedInsName
        ? scripData.formattedInsName
        : scripData && scripData.symbol
        ? scripData.symbol
        : "";
  } else {
    displayName =
      scripData && scripData.formattedInsName
        ? scripData.formattedInsName
        : scripData && scripData.tradingSymbol
        ? scripData.tradingSymbol
        : scripData && scripData.symbol
        ? scripData.symbol
        : "";
  }
  return displayName;
}

function userIdValidation(event: any) {
  const regex = /^[a-zA-Z0-9]+$/;

  if (!regex.test(event.key)) {
    event.preventDefault();
  }
}
function otpInputValidation(event: any) {
  const regex = /^[0-9]+$/;
  if (!regex.test(event.key)) {
    event.preventDefault();
  }
}
function commonSort(sortType: any) {
  let activeList = store.getters["watch/getActiveList"];
  if (activeList && activeList.length > 0) {
    switch (sortType) {
      case "az":
        activeList.sort((a: any, b: any) =>
          a.formattedInsName > b.formattedInsName
            ? 1
            : a.formattedInsName < b.formattedInsName
            ? -1
            : 0
        );
        break;
      case "za": // Button 2: Sort Z-A by `formattedInsName`
        activeList.sort((a: any, b: any) =>
          a.formattedInsName < b.formattedInsName
            ? 1
            : a.formattedInsName > b.formattedInsName
            ? -1
            : 0
        );
        break;
      case "perLow":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.pchg) > parseFloat(b.pchg)
            ? 1
            : parseFloat(a.pchg) < parseFloat(b.pchg)
            ? -1
            : 0
        );
        break;
      case "perHigh":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.pchg) < parseFloat(b.pchg)
            ? 1
            : parseFloat(a.pchg) > parseFloat(b.pchg)
            ? -1
            : 0
        );
        break;
      case "lpHigh":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.ltp) < parseFloat(b.ltp)
            ? 1
            : parseFloat(a.ltp) > parseFloat(b.ltp)
            ? -1
            : 0
        );
        break;
      case "lpLow":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.ltp) > parseFloat(b.ltp)
            ? 1
            : parseFloat(a.ltp) < parseFloat(b.ltp)
            ? -1
            : 0
        );
        break;
      case "volLow":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.volume) > parseFloat(b.volume)
            ? 1
            : parseFloat(a.volume) < parseFloat(b.volume)
            ? -1
            : 0
        );
        break;
      case "volHigh":
        activeList.sort((a: any, b: any) =>
          parseFloat(a.volume) < parseFloat(b.volume)
            ? 1
            : parseFloat(a.volume) > parseFloat(b.volume)
            ? -1
            : 0
        );
        break;
    }
  }
}
function panValidation(value: any) {
  var regex = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/;
  if (regex.test(value)) {
    return true;
  } else {
    return false;
  }
}
function openWindow(url: any) {
  window.open(url);
}
function redirectAPI(from: any) {
  let url: any = "";
  const pledgeUrl =
    "https://egateway.adityabirlamoney.com/CodifyPledge/pledge_capture.aspx?";
  const payoutUrl =
    "https://egateway.adityabirlamoney.com/Fundspayout/Frm_payout_req.aspx?";
  const profileUrl =
    "https://emodify.adityabirlamoney.com/ABMProfile/Profile.aspx?";
  const statementUrl =
    "https://reports.adityabirlamoney.com/elevatebackoffice/mobile/accountmob.aspx?";
  const edisUrl = "https://egateway.adityabirlamoney.com/CodifyEDIS/EDIS.aspx?";
  switch (from) {
    case "pledge":
      url = pledgeUrl;
      break;
    case "authorize":
      url = edisUrl;
      break;
    case "statement":
      url = statementUrl;
      break;
    case "profile":
      url = profileUrl;
      break;
    case "payout":
      url = payoutUrl;
      break;
  }
  return url;
}
function getRedirectApiQueryStructure(
  sessionToken: any,
  userId: any,
  from: any
) {
  let dataStr = "";
  switch (from) {
    case "pledge":
    case "authorize":
    case "payout":
      dataStr = `TokenId=${sessionToken}&AccountId=${userId}`;
      break;
    case "statement":
      dataStr = `SloginID=${userId}&SAccountID=${userId}&token=${sessionToken}`;
      break;
    case "profile":
      dataStr = `AccountId=${userId}&TokenId=${sessionToken}`;
      break;
  }
  return dataStr;
}
function callProfileRedirect() {
  store.dispatch("getRedirectSession", "profile");
}
function numDifferentiation(value: any) {
  value ? "" : (value = 0);

  const val = Math.abs(value);
  if(val > 1000){
  if (val >= 10000000) return `${(value / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `${(value / 100000).toFixed(2)} L`;
  if (val >= 10000) return `${(value / 10000).toFixed(2)} K`;
  if (val >= 1000) return `${(value / 1000).toFixed(2)} K`;
  }else{
    return value
  }
}
function getTextColor(key: any, defaultKey: any) {
  if (key) {
    if (Number(key) > 0) {
      return "positiveColor";
    } else if (Number(key) < 0) {
      return "negativeColor";
    } else {
      return defaultKey;
    }
  } else {
    return defaultKey;
  }
}
function getPcodeIndex(key: any) {
  return store.state.ow.pcodes.findIndex((el: any) => el.key == key);
}
function openSocialMedia(key: any) {
  const fbUrl = "https://www.facebook.com/abmoney/";
  const instaUrl =
    "https://www.instagram.com/abm.stocksandsecurities/?igsh=MXBmZ2E1MWx3NWphcQ%3D%3D";
  const youtubeUrl =
    "https://youtube.com/playlist?list=PLy1ZRfgY6aZfuqNKz7b2UpL90hfGDSdR3&si=jcaJr08zpIgueV43";
  const linkedinUrl = "https://in.linkedin.com/company/aditya-birla-money-ltd";

  const whatsappUrl =
    "https://api.whatsapp.com/send/?phone=918828800038&text=Hi&app_absent=0";
  let url: any = "";
  switch (key) {
    case "facebook":
      url = fbUrl;
      break;
    case "instagram":
      url = instaUrl;
      break;
    case "youtube":
      url = youtubeUrl;
      break;
    case "linkedin":
      url = linkedinUrl;
      break;
    case "whatsapp":
      url = whatsappUrl;
      break;
  }
  openWindow(url);
}
function returnString(key: any) {
  if (key) {
    return key;
  } else {
    return 0;
  }
}
function closePopout() {
  store.commit("analysis/setPopout", "");
}

const isLast = (index: any, data: Array<[]>) => {
  return index === data.length - 1;
};

function capitalize(data:any) {
  let str = data;
  let firstLetter = str?.charAt(0)?.toUpperCase();
  let restOfStr = str?.slice(1)?.toLowerCase();
  if (firstLetter && restOfStr) {
      let capitalizedStr = firstLetter + restOfStr;
      return capitalizedStr
  } else {
      return ''
  }
}

function getExpiryDate(dateString:any){
  var monthAbbreviations:any = {
      "JAN": "01",
      "FEB": "02",
      "MAR": "03",
      "APR": "04",
      "MAY": "05",
      "JUN": "06",
      "JUL": "07",
      "AUG": "08",
      "SEP": "09",
      "OCT": "10",
      "NOV": "11",
      "DEC": "12"
  };
  var day = dateString.substring(0, 2);
  var monthAbbr = dateString.substring(2, 5);    
  let currentyr = String(new Date().getFullYear())
  var year = `${currentyr.substring(0, 2) + dateString.slice(-2)}`
  var month = monthAbbreviations[monthAbbr];
  var formattedDate = day + "-" + month + "-" + year
  return formattedDate
  }

function getExch(exch:any){
  let ex
  switch (exch) {
    case "nse_fo":
      ex = "NFO";
      break;
    case "bse_fo":
      ex = "BFO";
      break;
    case "cde_fo":
      ex = "CDS";
      break;
    case "mcx_fo":
      ex = "MCX";
      break;
    case "bcs_fo":
      ex = "BCD";
      break;
    default:
      ex = "NFO";
      break;
  }
  return ex
}

function formateDateForOC(payload:any) {
  const date = new Date(payload);

  const day = date.getUTCDate().toString().padStart(2, "0"); // Get day and pad with 0 if needed
  const month = date
    .toLocaleString("en-US", { month: "short", timeZone: "UTC" })
    .toUpperCase(); // Get the month abbreviation in uppercase
  const year = date.getUTCFullYear().toString().slice(-2); // Get the last two digits of the year
  let formattedDate = `${day}${month}${year}`;
  return formattedDate.toUpperCase().toString();
}

const parseExchange = (exch:string, type:string) => {
  let parsedExch = ''
  if(exch == 'N' && type == 'C') {
    parsedExch = 'NSEEQ'
  } else if(exch == 'B' && type == 'C') {
    parsedExch = 'BSEEQ'
  } else if(exch == 'N' && type == 'D') {
    parsedExch = 'NSEFO'
  } else if(exch == 'B' && type == 'D') {
    parsedExch = 'BSEFO'
  } else if(exch == 'N' && type == 'Y') {
    parsedExch = 'NSECOMM'
  } else if(exch == 'B' && type == 'Y') {
    parsedExch = 'BSECOMM'
  } else if(exch == 'M' && type == 'D') {
    parsedExch = 'MCXCOMM'
  } else if(exch == 'N' && type == 'X') {
    parsedExch = 'NCDEXCOMM'
  } else if(exch == 'N' && type == 'U') {
    parsedExch = 'NSECURR'
  } else if(exch == 'B' && type == 'U'){
    parsedExch = 'BSECURR'
  }
  return parsedExch;
}

const formatExchange = (exch:any) => {
  let exchange:any;
  if(exch){
    if(exch.includes('NSE')){
      exchange = "NSE"
    }else if(exch.includes('BSE')){
      exchange = "BSE"
    }else if(exch.includes('MCX')){
      exchange = "MCX"
    }else if(exch.includes('CDS')){
      exchange = "CDS"
    }else if(exch.includes('BCD')){
      exchange = "BCD"
    }else if(exch.includes('NFO')){
      exchange = "NFO"
    } else if(exch.includes('NCDEXCOMM')){
      exchange = "NCDEX"
    } else{
      exchange = exch
    }
    return exchange
  }
}

const floatSafeRemainder = (val:any, step:any):number => {
      val = val?.toString();
      step = step?.toString();
      var valDecCount = val?.includes(".")
        ? val.split(".")[1].length != null
          ? val.split(".")[1].length
          : 0
        : val.length;
      var stepDecCount = step?.includes(".")
        ? step.split(".")[1].length != null
          ? step.split(".")[1].length
          : 0
        : step.length;
      var decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
      var valInt = parseFloat(
        parseFloat(val).toFixed(decCount).toString().replace(/\./g, "")
      );
      var stepInt = parseFloat(
        parseFloat(step).toFixed(decCount).toString().replace(/\./g, "")
      );
      return (valInt % stepInt) / Math.pow(10, decCount);
}


export {
  setDefaultValues,
  changeTab,
  closeDepth,
  enableOw,
  calculateChangePrc,
  calculatePrc,
  keyPressNumeric,
  ruppesFormat,
  removeComma,
  getProfileDP,
  setOrderPreference,
  getPriceTypeName,
  getPcodeName,
  getOrderTypeName,
  callChart,
  convertProduct,
  openAnalysis,
  setChangeType,
  openDepthDialog,
  formatedate,
  getDisplayName,
  userIdValidation,
  otpInputValidation,
  commonSort,
  panValidation,
  openWindow,
  redirectAPI,
  getRedirectApiQueryStructure,
  callProfileRedirect,
  numDifferentiation,
  getTextColor,
  getPcodeIndex,
  openSocialMedia,
  returnString,
  closePopout,
  isLast,
  capitalize,
  getExpiryDate,
  getExch, // not used
  formateDateForOC,
  parseExchange,
  formatExchange,
  floatSafeRemainder
};
