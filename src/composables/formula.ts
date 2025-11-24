const realisedProfitLoss = (data: any) => {
  var realise = 0;
  var closedQty: any = "";
  var tempQty = 0;

  if (parseFloat(data["buyQuantity"]) > 0 && parseFloat(data["sellQuantity"]) > 0) {
    if (parseFloat(data["buyQuantity"]) > parseFloat(data["sellQuantity"])) {
      closedQty = parseFloat(data["sellQuantity"]);
    } else {
      closedQty = parseFloat(data["buyQuantity"]);
    }
    closedQty = NullUndefined(closedQty) ? closedQty : 0;
    tempQty =
      data.exchange == "NSEFO" ||
      data.exchange == "BSEFO" ||
      data.exchange == "NSEEQ" ||
      data.exchange == "BSEEQ"
        ? closedQty : data.exchange == "MCXCOMM" || data.exchange == "NCDEXCOMM" || data.exchange == "NSECOMM" || data.exchange == "BSECOMM" ?  closedQty * parseFloat(data["multiplier"]) * parseFloat(data.lotsize)
        : closedQty * parseFloat(data["multiplier"]);
    realise =
      tempQty * (parseFloat(data["sellPrice"]) - parseFloat(data["buyPrice"]));
    return realise;
  } else {
    return realise;
  }
};

const getLotSize = (lot: any, qty: any, exch: any) => {
  lot = lot == "NA" || !lot ? 1 : lot;
  qty = !qty ? "0" : exch == "MCXCOMM" ? qty / lot : qty;
  return qty;
};

const unRealisedProfitLoss = (data: any) => {
  var unRealise = 0;
  let netQty = Number(data["netQuantity"]);
  if (parseFloat(netQty.toString()) != 0) {
    let AvgPrice = data.showPrice || 0
    var tempAvgPrc =
      parseFloat(netQty.toString()) > 0
        ? parseFloat(data["ltp"]) - parseFloat(AvgPrice)
        : parseFloat(AvgPrice) - parseFloat(data["ltp"]);
    var tempQtyMul =
      data.exchange == "NSEFO" ||
      data.exchange == "BSEFO" ||
      data.exchange == "NSEEQ" ||
      data.exchange == "BSEEQ"
        ? parseFloat(netQty.toString())
        : data.exchange == "MCXCOMM" || data.exchange == "NCDEXCOMM" || data.exchange == "NSECOMM" || data.exchange == "BSECOMM" ?  parseFloat(netQty.toString()) * parseFloat(data["multiplier"]) * parseFloat(data.lotsize) :  parseFloat(netQty.toString()) * parseFloat(data["multiplier"]);
        
    if (tempQtyMul < 0) {
      tempQtyMul = tempQtyMul * -1;
    }
    unRealise = tempQtyMul * tempAvgPrc;
    return unRealise;
  } else {
    return unRealise;
  }
};

const NullUndefined = (data: any) => {
  if (
    data == null ||
    data == undefined ||
    data == "null" ||
    data == "N/A" ||
    data == "n/a" ||
    data == "NaN" ||
    data == "NA"
  ) {
    return (data = "");
  } else {
    return data;
  }
};

// valid Formula
const netPnlCalc = (data: any) => {
  // previous Version
  // let uploadedPrc = parseFloat(data["averageTradedPrice"]);
  // //
  // let tradedQty = data["tradedQty"] ? parseFloat(data["tradedQty"]) : 0
  // let sellAmount = data["sellAmount"] ? parseFloat(data["sellAmount"]) : 0;
  // let ltp = parseFloat(data["ltp"]);
  // let netQty = parseFloat(data["totalQuantity"]);
  // let netPnl: any = 0;

  // let realizedPnl = sellAmount - uploadedPrc * tradedQty;
  // let unrealizedPnl = (netQty - tradedQty) * (ltp - uploadedPrc);
  // netPnl = realizedPnl + unrealizedPnl;
  // data.realizedPnl = realizedPnl;
  // data.unrealizedPnl = unrealizedPnl;
  let netPnl: any = 0;
  netPnl = data.currentVal -  data.buyValue
  return netPnl ? netPnl : 0
};
// valid formula 
const netChgCalc = (data: any) => {
  let netChg: any = 0;
  // previous Formula
  // netChg =
  //   ((parseFloat(data["ltp"]) - parseFloat(data["averageTradedPrice"])) /
  //     parseFloat(data["averageTradedPrice"])) *
  //   100;
  netChg =
    parseFloat(data["netPnl"]) /
      parseFloat(data["buyValue"]) *
    100;
  netChg.toString().toLowerCase() == "infinity" ? (netChg = 0) : "";
  netChg = parseFloat(netChg).toFixed(2);
  return netChg;
};

const dayChgCalc = (data: any) => {
  // let dayChg: any = 0;
  // let pdc = data["pdc"];
  // dayChg = ((parseFloat(data["ltp"]) - parseFloat(pdc)) / pdc) * 100;
  // dayChg.toString().toLowerCase() == "infinity" ? (dayChg = 0) : "";
  // dayChg = parseFloat(dayChg).toFixed(2);
  let newDayChg: any = 0;
  let pdc = data["pdc"];
  newDayChg = ((parseFloat(data["ltp"]) / parseFloat(pdc)) - 1) * 100;
  newDayChg = parseFloat(newDayChg).toFixed(2);
  
  return newDayChg;
};
// valid Formula
const daysPnlCalc = (data: any) => {
  // previous Formula
  // let pdc = parseFloat(data["previousDayClose"]);
  // let tradedQty = data["tradedQty"] ? parseFloat(data["tradedQty"]) : 0
  // let sellAmount = data["sellAmount"] ? parseFloat(data["sellAmount"]) : 0;
  // let ltp = parseFloat(data["ltp"]);
  // let netQty = parseFloat(data["totalQuantity"]);
  // let daysPnl:any = 0;

  // let realizedPnl = sellAmount - pdc * tradedQty;
  // let unrealizedPnl = (netQty - tradedQty) * (ltp - pdc);
  // daysPnl = realizedPnl + unrealizedPnl;
  let daysPnl:any = 0;
  
  daysPnl = data.currentVal - data.previousDayBuyValue
  return daysPnl ? daysPnl : 0;
};
// valid Formula
const currentVal = (data: any) => {
  let current: any = 0;
  if (data) {
    let ltp = data["ltp"] ? parseFloat(data["ltp"]) : 0;
    let qty = data["totalQuantity"] ? parseFloat(data["totalQuantity"]) : 0
    current =  ltp * qty;

  }
  return current ? current : 0;
};
// valid Formula 
const calcDayAndNetBuyValue = (data:any, key:string) =>{
  let value:any = 0
  let qty = data.totalQuantity ? parseFloat(data.totalQuantity) : 0
  let avgPrice = data[key] ? parseFloat(data[key]) : 0
  value = qty * avgPrice

  return value ? value : 0
}



const sumOfValue = (group: any, key: any) => {
  let total: any = [];
  if (group) {
    group.forEach((val: any) => {
      if(val && val && val[key])
      total.push(String(val[key]).replace(/,/g, ""));
    });
    let sumValue: any = parseFloat(
      total.reduce(function (total: any, num: any) {
        return parseFloat(total) + parseFloat(num);
      }, 0)
    ).toFixed(2);
    sumValue = sumValue ? sumValue : 0;
    return sumValue;
  }
}

const totNetPnlChg = (list:any) => {
  let totNetPnl = sumOfValue(list, "netPnl")
  let totInvested = sumOfValue(list,"buyValue")

  totNetPnl = totNetPnl ? totNetPnl : 0
  totInvested = totInvested ? totInvested : 0

  let totNetChg :any = (totNetPnl / totInvested) * 100;

  return (totNetChg && totNetChg == "Infinity") || isNaN(totNetChg) ? '--' : parseFloat(totNetChg).toFixed(2)
}

const totDayPnlChg = (list:any) => {
  let totDaysPnl = sumOfValue(list, "daysPnl")
  let totPdc = sumOfValue(list, "previousDayBuyValue")

  totDaysPnl = totDaysPnl ? totDaysPnl : 0
  totPdc = totPdc ? totPdc : 0
  
  let totDaysChg:any = (totDaysPnl / totPdc) * 100;
  
  return (totDaysChg && totDaysChg == "Infinity") || isNaN(totDaysChg) ? '--' : parseFloat(totDaysChg).toFixed(2)
}

const getDaysPnl = (data:any) => {
  const pdc = data["pdc"] ? Number(data["pdc"]) : 0
  const ltp = data["ltp"] ? Number(data["ltp"]) : 0;
  const qty = data["netQuantity"] ? Number(data["netQuantity"]) : 0;

  let daysPnl = 0
  const isCarryForward = data["overnightQuantity"] && Number(data["overnightQuantity"]) > 0
  if(isCarryForward) {
    daysPnl = ((ltp - pdc) * qty);
  } else {
    const tradePrice = data["showPrice"] ? Number(data["showPrice"]) : 0
    daysPnl = ((ltp - tradePrice) * qty);
  }
  return daysPnl ? daysPnl : 0
}
export {
  // holdings formulas
  netPnlCalc,
  netChgCalc,
  dayChgCalc,
  daysPnlCalc,
  currentVal,
  // position formulas
  realisedProfitLoss,
  getLotSize,
  unRealisedProfitLoss,
  NullUndefined,
  sumOfValue,
  calcDayAndNetBuyValue,
  totNetPnlChg,
  totDayPnlChg,
  getDaysPnl
};