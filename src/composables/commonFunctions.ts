import { NullUndefined,sumOfValue,totDayPnlChg,totNetPnlChg } from "./formula";
import store from "../store/index.ts";
import { computed, ref } from "vue";
import router from "../router/index.ts";

import FingerprintJS from "@fingerprintjs/fingerprintjs";
const fpPromise = FingerprintJS.load();

const currentExch = computed(() => store.getters["ow/getCurrentExch"]);
const windowSize  = computed(() => store.getters["getWindowSize"])

const isLast = (index: Number, data: Array<[]>) => {
  return index === data.length - 1;
};
const setDefaultValues = (el: any, page: any) => {
  el.chg = "0.00";
  el.pchg = "0.00";
  el.lp = "0.00";
  el.formattedInsName = page == "gtt" ? el.formattedInsName : page == "positions" ? el.displayName : page == "holdings" ? el["symbol"][0]["tradingSymbol"] : page == "oc" ? el.forInsName : "";

  let zeroVal = "0.00";
  el.volume = zeroVal;
  el.openinterest = zeroVal;
  el.weekLow = zeroVal;
  el.weekHigh = zeroVal;
  el.ltq = zeroVal;
  el.lc = zeroVal;
  el.weightedavg = zeroVal;
  el.ltt = zeroVal;
  el.uc = zeroVal;
  el.o = zeroVal;
  el.h = zeroVal;
  el.l = zeroVal;
  el.c = zeroVal;
  el.BPrice1 = zeroVal;
  el.BOrders1 = zeroVal;
  el.BQty1 = zeroVal;
  el.BPrice2 = zeroVal;
  el.BOrders2 = zeroVal;
  el.BQty2 = zeroVal;
  el.BPrice3 = zeroVal;
  el.BOrders3 = zeroVal;
  el.BQty3 = zeroVal;
  el.BPrice4 = zeroVal;
  el.BOrders4 = zeroVal;
  el.BQty4 = zeroVal;
  el.BPrice5 = zeroVal;
  el.BOrders5 = zeroVal;
  el.BQty5 = zeroVal;
  el.totalbuyqty = zeroVal;
  el.SPrice1 = zeroVal;
  el.SOrders1 = zeroVal;
  el.SQty1 = zeroVal;
  el.SPrice2 = zeroVal;
  el.SOrders2 = zeroVal;
  el.SQty2 = zeroVal;
  el.SPrice3 = zeroVal;
  el.SOrders3 = zeroVal;
  el.SQty3 = zeroVal;
  el.SPrice4 = zeroVal;
  el.SOrders4 = zeroVal;
  el.SQty4 = zeroVal;
  el.SPrice5 = zeroVal;
  el.SOrders5 = zeroVal;
  el.SQty5 = zeroVal;
  el.totalsellqty = zeroVal;
  el.exchIndex = el.exchange;
  return el;
};

const getChg = (ltp: any, pdc: any, exchange: string) => {
  let chg: any = Number(ltp) - Number(pdc);

  chg ? "" : (chg = 0);
  return setPrice(chg, exchange);
};
const getPerChg = (chg: any, pdc: any, exchange: string) => {
  if(exchange){}
  if(pdc == 0) return setPrice(pdc,"NSEEQ");
  let differ: any = Number(chg) / Number(pdc);
let perChg:any = differ && !isNaN(differ) ? differ *100 : 0
  return perChg.toFixed(2)
};
const totalGroup = (group: any, type: any) => {
  let total: any = [];
  if (group) {
    if (type == "realized") {
      total = [];
      group.forEach((val: any) => {
        total.push(val.realizedPnl);
      });
    } else if (type == "unrealized") {
      total = [];
      group.forEach((val: any) => {
        total.push(val.unRealizedPnl);
      });
    } else if (type == "netPnl") {
      total = [];
      group.forEach((val: any) => {
        total.push(val.netPnl);
      });
    } else if (type == "pnl") {
      total = [];
      group.forEach((val: any) => {
        total.push(val.realizedPnl);
        total.push(val.unRealizedPnl);
      });
    } else if (type == "mtm") {
      total = [];
      group.forEach((val: any) => {
        total.push(removeComma(val.mtm));
      });
    } else if (type == "totBuySellValue") {
      total = [];
      group.forEach((val: any) => {
        let price = val.quantity * val.price
        total.push(price);
      });
    }
    else if (type == "totBuySellValue") {
      total = [];
      group.forEach((val: any) => {
        let price = val.quantity * val.price
        total.push(price);
      });
    } else if(type == "daysPnl") {
      total = [];
      group.forEach((val: any) => {
        total.push(val.realizedPnl);
        total.push(val.daysUnRealizedPnl);
      });
    }

    var value = total.reduce(function (total: any, num: any) {
      return parseFloat(total) + parseFloat(num);
    }, 0);

    return NullUndefined(value) ? parseFloat(value).toFixed(2) : "0.00";
  }
};
const downloadTable = (fileName: any, page: any, value: any) => {
  const modifyData = [];
  if (page == "holdings") {
    for (let item of value) {
      var tableHead: any = {
        UserId: store.state.auth.clientCode,
        Instrument: item.tradingSymbol,
        Qty: parseInt(item.t1Quantity) == 0 ? item.totalQuantity : `${item.totalQuantity} (T1: ${item.t1Quantity})`,
        "Avg Price": `"${rupeesFormat(setPrice(item.averageTradedPrice, item.exchange))}"`,
        LTP: `"${rupeesFormat(setPrice(item.ltp, item.exchange))}"`,
        "Invested Value" : `"${rupeesFormat(setPrice(item.buyValue, item.exchange))}"`,
        "Current Value": `"${rupeesFormat(setPrice(item.currentVal, item.exchange))}"`,
        "Day's P&L": `"${rupeesFormat(setPrice(item.daysPnl, item.exchange))} "` ,
        "Day's Chg%": `"${rupeesFormat(setPrice(item.dayChg, item.exchange))} %"` ,
        "Net P&L": `"${rupeesFormat(setPrice(item.netPnl, item.exchange))}"`,
        "Net chg%": `"${rupeesFormat(setPrice(item.netChg, item.exchange))} %"`
      };
      modifyData.push(tableHead);
    }
    tableHead = {
      UserId: "",
      Instrument: "",
      Qty: "",
      "Avg Price":"",
      LTP: "",
      "Invested Value" : "",
      "Current Value" : "",
      "Day's P&L": "",
      "Day's Chg%": "",
      "Net P&L": "",
      "Net chg%": "",
    };
    modifyData.push(tableHead);

    tableHead = {
      UserId: "",
      Instrument: "Invested Value",
      Qty: "",
      "Avg Price":"Current Value",
      LTP: "",
      "Invested Value" : "",
      "Current Value" :  "Total P&L",
      "Day's P&L": "",
      "Day's Chg%": "Today's P&L",
      "Net P&L": "",
      "Net chg%": "",
    };
    modifyData.push(tableHead);
    tableHead = {
      UserId: "",
      Instrument: `"${rupeesFormat(sumOfValue(value,"buyValue"))}"`,
      Qty: "",
      "Avg Price": `"${rupeesFormat(sumOfValue(value,"currentVal"))}"`,
      LTP: "",
      "Invested Value" : "",
      "Current Value" : `"${rupeesFormat(sumOfValue(value,"netPnl"))} (${rupeesFormat(totNetPnlChg(value))} %)"`,
      "Day's P&L": "",
      "Day's Chg%": `"${rupeesFormat(sumOfValue(value,"daysPnl"))} (${rupeesFormat(totDayPnlChg(value))} %)"`,
      "Net P&L": "",
      "Net chg%": "",
    };
    modifyData.push(tableHead);
  }

  // get keys as array
  const keys = Object?.keys(modifyData[0]);

  const commaSeparatedString = [keys.join(","), modifyData.map((row) => keys.map((key) => row[key]).join(",")).join("\n")].join("\n");

  const csvBlob = new Blob([commaSeparatedString]);

  const link = document.createElement("a");
  const url = URL.createObjectURL(csvBlob);
  link.setAttribute("href", url);
  var tempFileName = page == "orders" && fileName != "Trade Book" ? fileName + "-orders.csv" : fileName + ".csv";
  link.setAttribute("download", tempFileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const rupeesFormat = (num: any) => {
  if (num) {
    num = num?.toString();
    var n1, n2;
    num ? "" : (num = 0);
    n1 = num.split(".");
    n2 = n1[1] || null;
    n1 = n1[0].replace(/(\d)(?=(\d\d)+\d$)/g, "$1,");
    num = n2 ? n1 + "." + n2 : n1;
    return num;
  }
};

const getTotalPdc = (payload: any) => {
  let totalPdc: any = 0;
  if (payload && payload.length > 0) {
    payload.forEach((data: any) => {
      if (data["pdc"] || (data["previousDayClose"] && data["totalQuantity"])) {
        totalPdc += Number(data["pdc"] || data["previousDayClose"]) * Number(data["totalQuantity"]);
      }
    });
  }
  totalPdc = parseFloat(totalPdc).toFixed(2);
  return totalPdc;
};
const keyPressNumeric = (event: any) => {
  var inp = String.fromCharCode(event.keyCode);
  if (event.keyCode != 13) {
    if (/[0-9]/.test(inp)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
};

const calculatePrc = (ltp: number, percentage: number, tickSize: number) => {
  let rawValue = ltp + (ltp * percentage) / 100;
  let roundedValue = Math.round(rawValue / tickSize) * tickSize;
  return roundedValue ? setPrice(roundedValue, currentExch.value) : roundedValue;
};

const calculatePrcPercentage = (ltp:number, trigPrc:number) => {
  let percentage:number;
  percentage = ((trigPrc- ltp) / ltp) * 100
  percentage = Number(percentage.toFixed(2))
  return percentage;
}

const setPrice = (ltp: any, exch: any) => {
  
  let validLtp = ltp ? ltp : 0;
  let validEx = exch ? exch : "";
  if (validEx == "NSECURR" || validEx == "BSECURR" || validEx == "greek") {
    return parseFloat(validLtp).toFixed(4);
  } else {
    return parseFloat(validLtp).toFixed(2);
  }
};

const calculateChangePrc = (ltp: any, pdc: any) => {
  const chg = pdc - ltp;
  return setPrice(chg, currentExch.value);
};
const clearAction = ref();
function timer(remaining: number) {
  var time;
  var m: any = Math.floor(remaining / 60);
  var s: any = remaining % 60;
  s = s < 10 ? "0" + s : s;
  time = m + ":" + s;
  remaining -= 1;

  if (remaining >= 0) {
    clearAction.value = setTimeout(() => {
      timer(remaining);
      localStorage.setItem("pageTimer", remaining as any);
    }, 1000);
  } else {
    store.commit("auth/setResendCount", "reset");

    store.commit("setLoginStage", "forgotPassword");
  }
  store.commit("auth/setTimerValue", time);
  //timerVal.value = time;
}

const parseProduct = (pcode: String, exch: String) => {
  let parsedPcode;
  switch (pcode) {
    case "NRML":
      parsedPcode = "NORMAL";
      break;
    case "BO":
    case "CO":
    case "INTRADAY":
      parsedPcode = "INTRADAY";
      break;
    case "DELIVERY":
      parsedPcode = exch == "NSEEQ" || exch == "BSEEQ" ? "DELIVERY" : "NORMAL";
      break;
    case "BNPL":
      parsedPcode = "BNPL";
      break;
    default:
      parsedPcode = pcode;
  }
  return parsedPcode;
};

const parsePriceType = (priceType: String) => {
  let parsedPriceType;
  switch (priceType) {
    case "L":
      parsedPriceType = "LIMIT";
      break;
    case "MKT":
      parsedPriceType = "MARKET";
      break;
    case "SL":
      parsedPriceType = "SL";
      break;
    case "SLM":
      parsedPriceType = "SLM";
      break;
    default:
      parsedPriceType = priceType;
  }
  return parsedPriceType;
};

const createAlert = () => {
  store.commit("alert/setAlertType", "Create");
  store.commit("alert/setIsAlertDialog", true);
};

const createBasket = () => {
  store.commit("basket/setIsCreateBasketDialog", true);
  store.commit("basket/setBasketType", "Create");
};
const createGtt = () => {
  store.commit("ow/setIsGttCreate", true);
};
const parseStatusClass = (s: any) => {
  let n = "";
  switch (s) {
    case "PARTLY EXECUTED":
    case "MODIFY AFTER MARKET ORDER REQ RECEIVED":
    case "MODIFY AMO REQ RECEIVED":
    case "AFTER MARKET ORDER REQ RECEIVED":
    case "AMO REQ RECEIVED":
    case "TRIGGER PENDING":
    case "OPEN PENDING":
    case "MODIFY PENDING":
    case "OPEN":
    case "TRIGGERED":
      n = "text-[#1B91FF]";
      break;
    case "CANCELLED AFTER MARKET ORDER":
    case "CANCELLED AMO":
    case "CANCELLED":
      n = "text-[#818181]";
      break;
    case "REJECTED":
      n = "text-[#EB1414]";
      break;
    case "COMPLETE":
    case "ACTIVE":
      n = "text-[#1F921B]";
      break;
    default:
      n = "secondaryColor";
      break;
  }
  return n;
};

const removeComma = (data: any) => {
  return Number(String(data).replace(/,/g, ""));
};

const formatValue = (value: any) => {
  const absValue = Math.abs(value);
  if (absValue >= 10000000) {
    // 1 crore and above
    return (value / 10000000).toFixed(2) + " Cr";
  } else if (absValue >= 100000) {
    // 1 lakh and above
    return (value / 100000).toFixed(2) + " L";
  } else if (absValue >= 1000) {
    // 1 thousand and above
    return (value / 1000).toFixed(2) + " K";
  } else {
    return value.toString(); // less than 1 thousand, return as is
  }
};

const getFormatedDate = (date: any) => {
  let splitedDate = date?.split("T");
  return formatDate(splitedDate[0]);
};

const formatDate = (date: any) => {
  if (!date) return null;
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};

const getDeviceId = async () => {
  await fpPromise
    .then((fp: { get: () => any }) => fp.get())
    .then((result: { visitorId: any }) => {
      (window as any).deviceId = result.visitorId;
      store.commit("auth/setDeviceId", (window as any).deviceId);
    });
};

const getFormattedStatus = (status: string) => {
  const statusMap: Record<string, string> = {
    "put order req received": "Put req received",
    "exercise/del req received": "Exercise/del req received",
    "modify order req received": "Modify req received",
    "exercise/del modify req received": "Exercise/del modify req received",
    "cancel order req received": "Cancel req received",
    "exercise/del cancel req received": "Exercise/del cancel req received",
    modified: "Modified",
    cancelled: "Cancelled",
    rejected: "Rejected",
    "not modified": "Not modified",
    "not cancelled": "Not cancelled",
    open: "Open",
    complete: "Complete",
    "open pending": "Open pending",
    "modify pending": "Modify pending",
    "cancel pending": "Cancel pending",
    "trigger pending": "Trigger pending",
    "order received by exchange gateway": "Order received by exch",
    "modify order received by exchange gateway": "Modification received by exch",
    "validation pending": "Validation pending",
    "modify validation pending": "Modify validation pending",
    "ex/del open pending": "Ex/del open pending",
    "ex/del modify pending": "Ex/del modify pending",
    "ex/del cancel pending": "Ex/del cancel pending",
    "after market order req received": "AMO req received",
    "modify after market order req received": "Modify AMO req received",
    "cancel order received by exchange gateway": "Cancellation received by exch",
    "order frozen": "Order frozen",
    "cancelled after market order": "Cancelled AMO",
    "amo validation pending": "AMO validation pending",
    "amo modify validation pending": "AMO modify validation pending",
    lapsed: "Lapsed",
    busted: "Busted",
  };
  return statusMap[status.toLowerCase()]?.toUpperCase() || status.toUpperCase();
};

const getStatusAttributes = (status: string) => {
  const statusMap: Record<string, { isModify: boolean; isCancel: boolean; isDetails: boolean; isRepeat: boolean }> = {
    "put order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del modify req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del cancel req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    modified: { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    cancelled: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    rejected: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "not modified": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "not cancelled": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    open: { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    complete: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "open pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "trigger pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del open pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del modify pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del cancel pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "after market order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify after market order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "order frozen": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "done for day": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "cancelled after market order": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "amo validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "amo modify validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    lapsed: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    busted: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
  };
  const normalizedStatus = status.trim().toLowerCase();
  return statusMap[normalizedStatus] || { isModify: false, isCancel: false, isDetails: true, isRepeat: true };
};

const getModifiableStatuses = (): string[] => {
  const statusMap: Record<string, { isModify: boolean; isCancel: boolean; isDetails: boolean; isRepeat: boolean }> = {
    "partly executed": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "put order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del modify req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "exercise/del cancel req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    modified: { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    cancelled: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    rejected: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "not modified": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "not cancelled": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    open: { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    complete: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "open pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "trigger pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "cancel order received by exchange gateway": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del open pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del modify pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "ex/del cancel pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "after market order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "modify after market order req received": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "order frozen": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "done for day": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "cancelled after market order": { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    "amo validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    "amo modify validation pending": { isModify: true, isCancel: true, isDetails: true, isRepeat: false },
    lapsed: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
    busted: { isModify: false, isCancel: false, isDetails: true, isRepeat: true },
  };
  return Object.keys(statusMap).filter((key) => statusMap[key].isModify);
};

const removeSpace = (str:string) => {
  return str.replace(/\s/g, '')
}

const getClass = (val:any) => {
  let value = val ? val : 0
  return value == 0 || value == '--' ? 'text-active' : value < 0 ? 'negativeColor' : 'positiveColor'
}

const exchangeMapping = new Map([
  ["NSEEQ", { type: "C", code: "N" }],
  ["BSEEQ", { type: "C", code: "B" }],
  ["NSECURR", { type: "U", code: "N" }],
  ["BSECURR", { type: "U", code: "B" }],
  ["MCXCOMM", { type: "D", code: "M" }],
  ["NCDEXCOMM", { type: "X", code: "N" }],
  ["NSEFO", { type: "D", code: "N" }],
  ["BSEFO", { type: "D", code: "B" }],
  ["NSECOMM", { type: "Y", code: "N" }],
  ["BSECOMM", { type: "Y", code: "B" }],
]);

const parseDMYToDate = (dmyStr:string) => {
  const [day, month, year] = dmyStr.split('-');
  return new Date(`${year}-${month}-${day}`); // YYYY-MM-DD
}

const getExchangeShort: Record<string, string> = {
  NSEEQ: 'N',
  BSEEQ: 'B',
  NSEFO: 'N',
  BSEFO: 'B',
  NSECURR: 'N',
  BSECURR: 'B',
  MCXCOMM: 'Mx',
  NSECOMM: 'N',
  BSECOMM: 'B',
  NCDEXCOMM: 'Nx'
};


const parseMicrosoftDate = (msDateStr:any, isNeedTime:boolean) => {
  const match = /\/Date\((\d+)([+-]\d{4})?\)\//.exec(msDateStr);
  if (!match) return null;

  const timestamp = parseInt(match[1], 10);
  const date = new Date(timestamp); // Already adjusted to local time

  // Format: dd-mm-yy HH-MM-SS
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yy = String(date.getFullYear()).slice(-4);
  const HH = String(date.getHours()).padStart(2, '0');
  const MM = String(date.getMinutes()).padStart(2, '0');
  const SS = String(date.getSeconds()).padStart(2, '0');
  if(isNeedTime) {
    return `${dd}-${mm}-${yy} ${HH}:${MM}:${SS}`;
  } else {
    return `${dd}-${mm}-${yy}`;
  }
}

function parseMicrosoftDateForSort(msDateStr: string): Date | null {
  const match = /\/Date\((\d+)([+-]\d{4})?\)\//.exec(msDateStr);
  if (!match) return null;

  const timestamp = parseInt(match[1], 10);
  const offset = match[2];

  let date = new Date(timestamp);

  // Adjust with timezone offset if needed
  if (offset) {
    const sign = offset.startsWith('-') ? -1 : 1;
    const hours = parseInt(offset.slice(1, 3), 10);
    const minutes = parseInt(offset.slice(3, 5), 10);
    const totalMinutes = sign * (hours * 60 + minutes);
    date = new Date(date.getTime() + totalMinutes * 60000);
  }

  return date;
}

const getUnixTimeStamp = (date:any) => {
  const tdate = new Date(date);
  const timestamp = Math.floor(tdate.getTime() / 1000);
  return timestamp
}

const parseAboveCrore = (num:any) => {
  const crore = 10000000;
  if (num >= crore) {
    return (num / crore).toFixed(2) + 'Cr';
  } else {
    return num;
  }
}

const formateOcExpiry = (input: any) => {
  const date = new Date(input);
  if (!isNaN(date.getTime())) {
    const day = String(date.getDate()).padStart(2, '0');
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formatted = `${day} ${monthNames[date.getMonth()]}`;
    return formatted
  } else {
    return ""
  }
}

function formatToYMD(dateString:any) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return ''; // Handle invalid date

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const splitArray = (arr: any, chunkSize = 1000) => {
    return Array.from({ length: Math.ceil(arr.length / chunkSize) }, (_, i) =>
        arr.slice(i * chunkSize, i * chunkSize + chunkSize)
    );
}

const gotoCenterSectionOfOc = () => {
    let attempts = 0;
    const maxAttempts = 50;

    const tryScroll = () => {
        const el = document.getElementById('spotPrice');
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
        } else if (attempts++ < maxAttempts) {
            setTimeout(() => {
              requestAnimationFrame(tryScroll);
            }, 10);
        }
    };
    tryScroll();
}

const gvalCalcset = () => {
  let sco = 0, bco = 0, spo = 0, bpo = 0;

  store.state.oc.ocData?.forEach((el: any) => {
    const ceOI = Number(el?.ce?.OpenInterest) || 0;
    const peOI = Number(el?.pe?.OpenInterest) || 0;

    sco += ceOI;
    if (bco < ceOI) bco = ceOI;

    spo += peOI;
    if (bpo < peOI) bpo = peOI;

    // Temporarily store for next loop
    el._ceOI = ceOI;
    el._peOI = peOI;
  });

  // Save the totals back
  store.state.oc.sco = sco;
  store.state.oc.bco = bco;
  store.state.oc.spo = spo;
  store.state.oc.bpo = bpo;

  const maxPercentage = 100; // Assuming a constant max percentage for calculation
  const ceMF = bco > 0 && sco > 0 ? maxPercentage / (bco / sco) : 0;
  const peMF = bpo > 0 && spo > 0 ? maxPercentage / (bpo / spo) : 0;

  store.state.oc.ocData?.forEach((el: any) => {
    el.ce.ceGval = (el._ceOI / sco) * ceMF;
    el.pe.peGval = (el._peOI / spo) * peMF;

    // Optionally remove temp keys
    delete el._ceOI;
    delete el._peOI;
  });
};

const getWatchlistDropdown = (data:any) => {
  let defaultList = [];
  if(windowSize.value.width > 1199) {
    defaultList.push("Stick")
  }
  let nonIndexList = ["Info"];
  // let eqList = ["Create GTT", "Alert", "Fundamentals", "Technicals"];
  // let eqList = ["Fundamentals", "Technicals"];
  let eqList = ["Company Details"];
  let optionList = ["Option Chain"];
  let isNotIndex = data?.hasOwnProperty('scripIndex') && !data.scripIndex
  if (isNotIndex) {
    defaultList = [...defaultList, ...nonIndexList];
  }
  if (isNotIndex && (data.exchange == "NSEEQ" || data.exchange == "BSEEQ")) {
    defaultList = [...defaultList, ...eqList];
  }
  if (isNotIndex) {
    // defaultList = [...defaultList, ...optionList];
    defaultList = [...defaultList];
  }
  if(data.isFnOAvailable && data.exchange != 'NCDEXCOMM') {
    defaultList = [...defaultList, ...optionList]
  }
  if(router.currentRoute.value.path != '/fullwl') {
    defaultList.push("Trading On Charts")
  }
  return defaultList;
}

const getOrdersDropdownList = (data: any) => {
  let defaultList = ["Info", "Chart"];
  const pendingStatusList = store.state.orders.pendingStatusList;
  const orderStatus = data.orderStatus
  const isGtd = data.validity == "GTD"
  const isPending = pendingStatusList.includes(orderStatus.toString().toLowerCase());
  const isSubLeg = (data.orderComplexity == "BO" || data.orderComplexity == "CO") && data.mainLegOrderId != "";
  const gtdCancelValidSegments = store.getters["orders/getGtdCancelValidSegments"]
  const isGtdCancel = isGtd && gtdCancelValidSegments.includes(data.exchange)
  const gtdCancelValidStatus = store.getters["orders/getGtdCancelValidStatus"];
  if (!isSubLeg && isPending && !isGtdCancel) {
    defaultList.push("Cancel");
  }
  else if (!isSubLeg && isGtdCancel && (isPending || gtdCancelValidStatus.includes(data.orderStatus))) {
    defaultList.push("Cancel GTD");
  }
  return defaultList;
};

const formatToLacs = (value:any) => {
  if (value === null || value === undefined) return '0.00';
  let num = typeof value === 'string' ? value.replace(/,/g, '') : value;
  num = parseFloat(num);
  if (isNaN(num)) return '0.00';
  return (num / 100000).toFixed(2);
}
const mfFormSubmit = () => {
    const token = store.state.auth.accessToken
    const clientCode = store.state.auth.clientCode
    const appName = store.getters["auth/getAppName"]
    var f = document.createElement('form');
    f.action = import.meta.env.VITE_MF_REDIRECTION_URL

    ///result.PostURL;
    f.method = 'POST';
    f.target = '_blank';

    var i = document.createElement('input');
    i.type = 'hidden';
    i.name = 'data';
    i.value = `{"token":"${token}","clientcode":"${clientCode}","page_identifier":"0","appsource": "${appName}"}`;
    f.appendChild(i);

    document.body.appendChild(f);
    f.submit();
}

export {
  isLast,
  getChg,
  rupeesFormat,
  getTotalPdc,
  setDefaultValues,
  totalGroup,
  downloadTable,
  keyPressNumeric,
  calculatePrc,
  setPrice,
  calculateChangePrc,
  timer,
  parseProduct,
  parsePriceType,
  createAlert,
  createBasket,
  parseStatusClass,
  removeComma,
  formatValue,
  getFormatedDate,
  createGtt,
  getDeviceId,
  getFormattedStatus,
  getStatusAttributes,
  getModifiableStatuses,
  removeSpace,
  getClass,
  exchangeMapping,
  getPerChg,
  getUnixTimeStamp,
  parseDMYToDate,
  parseMicrosoftDate,
  calculatePrcPercentage,
  parseMicrosoftDateForSort,
  parseAboveCrore,
  getExchangeShort,
  formateOcExpiry,
  formatToYMD,
  splitArray,
  gotoCenterSectionOfOc,
  gvalCalcset,
  getWatchlistDropdown,
  getOrdersDropdownList,
  mfFormSubmit,
  formatToLacs
};
