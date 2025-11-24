interface ErrorCode {
    code: string;
    message: string;
}

const errorCodes: ErrorCode[] = [
    {
        "code": "EC001",
        "message": "Invalid parameter : 'UserIdentity' cannot be empty or null."
    },
    {
        "code": "EC002",
        "message": "Client does not exist."
    },
    {
        "code": "EC003",
        "message": "Something Went Wrong, Please Try After Sometime."
    },
    {
        "code": "EC004",
        "message": "User blocked."
    },
    {
        "code": "EC005",
        "message": "Invalid parameter : Request is null or empty."
    },
    {
        "code": "EC006",
        "message": "Invalid parameter : 'IsPANEntered' cannot be empty or null."
    },
    {
        "code": "EC007",
        "message": "Invalid parameter : 'IsPANEntered', IsPANEntered will consists only Y and N."
    },
    {
        "code": "EC008",
        "message": "Invalid parameter : 'UserId' cannot be empty or null."
    },
    {
        "code": "EC009",
        "message": "Invalid parameter : 'Password' cannot be empty or null."
    },
    {
        "code": "EC010",
        "message": "Invalid parameter : 'appName' cannot be empty or null."
    },
    {
        "code": "EC011",
        "message": "Multiple client IDs associated with the provided details. Please specify a client code to proceed further."
    },
    {
        "code": "EC012",
        "message": "Multiple client IDs associated with the provided details. Please specify a client code to proceed further."
    },
    {
        "code": "EC013",
        "message": "Multiple client IDs associated with the provided details. Please specify a client code to proceed further."
    },
    {
        "code": "EC014",
        "message": "Your account has been blocked by adminstrator. Please contact admin(Unblock accout option wont work)."
    },
    {
        "code": "EC015",
        "message": "Not able to send OTP for the registered mobile and email."
    },
    {
        "code": "EC016",
        "message": "Invalid userId or password."
    },
    {
        "code": "EC017",
        "message": "Invalid parameter : 'osName' cannot be empty or null."
    },
    {
        "code": "EC018",
        "message": "Your OTP has been initiated. Please try again after 60 seconds."
    },
    {
        "code": "EC019",
        "message": "You have exceeded the maximum limit for OTP requests. Please try again later."
    },
    {
        "code": "EC020",
        "message": "We are currently unable to send OTP. Please contact the administrator for assistance."
    },
    {
        "code": "EC021",
        "message": "Invalid parameter : 'ClientCode' cannot be empty or null."
    },
    {
        "code": "EC022",
        "message": "Invalid parameter : 'ReceivedOTP' cannot be empty or null."
    },
    {
        "code": "EC023",
        "message": "Invalid parameter : 'IsPANEntered' cannot be empty or null."
    },
    {
        "code": "EC024",
        "message": "Your OTP is expired."
    },
    {
        "code": "EC025",
        "message": "Invalid OTP."
    },
    {
        "code": "EC026",
        "message": "Invalid parameter : 'userId' cannot be empty or null."
    },
    {
        "code": "EC027",
        "message": "Invalid parameter : 'pan' cannot be empty or null."
    },
    {
        "code": "EC028",
        "message": "Invalid parameter : 'osName' cannot be empty or null."
    },
    {
        "code": "EC029",
        "message": "Invalid parameter : 'dob' cannot be empty or null."
    },
    {
        "code": "EC030",
        "message": "Invalid user."
    },
    {
        "code": "EC031",
        "message": "The PAN provided is invalid. Please check and enter a valid PAN."
    },
    {
        "code": "EC032",
        "message": "The PAN provided is invalid. Please check and enter a valid PAN."
    },
    {
        "code": "EC033",
        "message": "Invalid parameter : 'otp' cannot be empty or null."
    },
    {
        "code": "EC034",
        "message": "Invalid parameter : 'totp' cannot be empty or null."
    },
    {
        "code": "EC035",
        "message": "The T-OTP is already enabled for this account."
    },
    {
        "code": "EC036",
        "message": "Invalid T-OTP."
    },
    {
        "code": "EC037",
        "message": "Only MOB keys are accepted for this operation."
    },
    {
        "code": "EC038",
        "message": "Invalid parameter : 'token' cannot be empty or null."
    },
    {
        "code": "EC039",
        "message": "Invalid parameter : 'deviceId' cannot be empty or null."
    },
    {
        "code": "EC040",
        "message": "Invalid parameter : 'deviceType' cannot be empty or null."
    },
    {
        "code": "EC041",
        "message": "Invalid parameter : 'enable' cannot be empty or null."
    },
    {
        "code": "EC043",
        "message": "T-OTP Not enabled for this account"
    },
    {
        "code": "EC052",
        "message": "Error : You have reached the MAX OTP limit, Kindly try again after 15 minutes."
    },
    {
        "code": "EC912",
        "message": "Error : Error while placing order"
    },
    {
        "code": "EC920",
        "message": "Error : No Positions found for this user"
    },
    {
        "code": "EC926",
        "message": "Error : No Trade's are found for this user"
    },
    {
        "code": "EC916",
        "message": "Error : No order's found for this user"
    },
    {
        "code": "EC931",
        "message": "Error : Error while placing order"
    },
    {
        "code": "EC935",
        "message": "Error : Error while fetching the single order margin"
    },
    {
        "code": "EC901",
        "message": "Invalid parameter : 'exchange' Accepts only {'NSEEQ','NSEFO','BSEEQ','BSEFO','NSECURR','BSECURR','MCXCOMM','NCDEXCOMM','NSECOMM','BSECOMM'}"
    },
    {
        "code": "EC069",
        "message": "Error : Your password has expired. Please change your password to continue."
    },
    {
        "code": "EC074",
        "message": "Error: Invalid 'osName'."
    },
    {
        "code": "EC900",
        "message": "Invalid parameter : 'exchange' cannot be empty or null."
    },
    {
        "code": "EC902",
        "message": "Invalid parameter : 'tradingSymbol' cannot be empty or null."
    },
    {
        "code": "EC903",
        "message": "Invalid parameter : 'quantity' cannot be empty or null."
    },
    {
        "code": "EC904",
        "message": "Invalid parameter : 'quantity' must be a positive integer."
    },
    {
        "code": "EC905",
        "message": "Invalid parameter : 'retention' cannot be empty or null."
    },
    {
        "code": "EC906",
        "message": "Invalid parameter : 'product' cannot be empty or null."
    },
    {
        "code": "EC907",
        "message": "Invalid parameter : 'transactionType' cannot be empty or null."
    },
    {
        "code": "EC908",
        "message": "Invalid parameter : 'token' cannot be empty or null."
    },
    {
        "code": "EC909",
        "message": "Invalid parameter : 'disclosedQty' cannot be empty or null."
    },
    {
        "code": "EC910",
        "message": "Invalid parameter : 'price' cannot be empty or null."
    },
    {
        "code": "EC911",
        "message": "Invalid parameter : 'triggerPrice' cannot be empty or null."
    },
    {
        "code": "EC913",
        "message": "Error : Error while fetching user details."
    },
    {
        "code": "EC914",
        "message": "Invalid parameter : 'Request parameter' cannot be empty or null."
    },
    {
        "code": "EC915",
        "message": "Error : Error while fetching order book."
    },
    {
        "code": "EC917",
        "message": "Error : Error while fetching order history."
    },
    {
        "code": "EC918",
        "message": "Error : No order history found for given order id."
    },
    {
        "code": "EC919",
        "message": "Error : Error while fetching position book."
    },
    {
        "code": "EC921",
        "message": "Error : Error while fetching holdings."
    },
    {
        "code": "EC922",
        "message": "Error : No holdings found for this user."
    },
    {
        "code": "EC923",
        "message": "Error : Error while fetching profile details."
    },
    {
        "code": "EC924",
        "message": "Error : Error while fetching RMS limits."
    },
    {
        "code": "EC925",
        "message": "Invalid parameter : 'nestOrderNo' cannot be empty or null."
    },
    {
        "code": "EC927",
        "message": "Error : Error while fetching trade book."
    },
    {
        "code": "EC928",
        "message": "Invalid parameter : 'product' Accepts only {'NORMAL','INTRADAY','DELIVERY','BNPL'}."
    },
    {
        "code": "EC929",
        "message": "Invalid parameter : 'transactionType' Accepts only { 'BUY', 'SELL' }."
    },
    {
        "code": "EC930",
        "message": "Invalid parameter : 'orderType' Accepts only { 'LIMIT', 'MARKET', 'SL', 'SLM'}."
    },
    {
        "code": "EC932",
        "message": "Invalid parameter : 'validity' Accepts only { 'DAY', 'IOC' }."
    },
    {
        "code": "EC933",
        "message": "Invalid parameter : 'priceType' cannot be empty or null."
    },
    {
        "code": "EC934",
        "message": "Invalid parameter : 'orderType' cannot be empty or null."
    },
    {
        "code": "EC936",
        "message": "Invalid parameter : 'product' cannot be empty or null."
    },
    {
        "code": "EC937",
        "message": "Error : Error while canceling all order's."
    },
    {
        "code": "EC938",
        "message": "Error : Error No Open order's to cancel the order's from orderbook."
    },
    {
        "code": "EC939",
        "message": "Error : Error while fetching the span margin."
    },
    {
        "code": "EC940",
        "message": "Error : Error while logging out."
    },
    {
        "code": "EC941",
        "message": "Invalid parameter : 'instrumentId' cannot be empty or null."
    },
    {
        "code": "EC942",
        "message": "Invalid parameter : 'orderComplexity' cannot be empty or null."
    },
    {
        "code": "EC943",
        "message": "Invalid parameter : 'orderComplexity' Accepts only { 'REGULAR', 'AMO', 'BO' , 'CO' }."
    },
    {
        "code": "EC944",
        "message": "Invalid parameter : 'validity' cannot be empty or null."
    },
    {
        "code": "EC945",
        "message": "Invalid parameter : 'brokerOrderId' cannot be empty or null."
    },
    {
        "code": "EC946",
        "message": "Error : Invalid : 'instrumentId' must contain only numeric characters."
    },
    {
        "code": "EC947",
        "message": "Error : 'instrumentId' does not exist."
    },
    {
        "code": "EC948",
        "message": "Error : 'quantity' should not be more than 50000000."
    },
    {
        "code": "EC949",
        "message": "Error : 'quantity' must be a positive integer."
    },
    {
        "code": "EC950",
        "message": "Invalid parameter: 'price' is required and cannot be empty or null."
    },
    {
        "code": "EC951",
        "message": "Invalid parameter: 'slTriggerPrice' is required and cannot be empty or null."
    },
    {
        "code": "EC952",
        "message": "Invalid parameter: 'stoplossPrice' cannot be null or empty for BO/CO order ."
    },
    {
        "code": "EC953",
        "message": "Invalid parameter: 'targetPrice' is required and cannot be empty or null."
    },
    {
        "code": "EC954",
        "message": "Error : 'quantity' Should be multiple of lotsize."
    },
    {
        "code": "EC955",
        "message": "Error : 'product' only Intraday is allowed for BO/CO orders."
    },
    {
        "code": "EC956",
        "message": "Error : Orders for DELIVERY and BNPL are only allowed on NSEEQ and BSEEQ exchanges."
    },
    {
        "code": "EC957",
        "message": "Error : Invalid 'price'."
    },
    {
        "code": "EC958",
        "message": "Error : 'price' cannot be zero or negative."
    },
    {
        "code": "EC959",
        "message": "Error : Invalid 'slTriggerPrice'."
    },
    {
        "code": "EC960",
        "message": "Error : 'slTriggerPrice' cannot be zero or negative."
    },
    {
        "code": "EC961",
        "message": "Error : Invalid 'stopLossPrice'."
    },
    {
        "code": "EC962",
        "message": "Error : 'stopLossPrice' cannot be zero or negative."
    },
    {
        "code": "EC963",
        "message": "Error : Invalid 'targetPrice'."
    },
    {
        "code": "EC964",
        "message": "Error : 'targetPrice' cannot be zero or negative."
    },
    {
        "code": "EC965",
        "message": "Error : For BO orders, only LIMIT or SL 'orderType' is allowed."
    },
    {
        "code": "EC966",
        "message": "Error : 'trailingSlAmount' cannot be empty or null for OrderType SL."
    },
    {
        "code": "EC967",
        "message": "Error : 'trailingSlAmount' must be a positive number."
    },
    {
        "code": "EC968",
        "message": "Error : 'trailingSlAmount' cannot be zero or negative."
    },
    {
        "code": "EC969",
        "message": "Error : 'Product' only 'NORMAL' and 'INTRADAY' are allowed"
    },
    {
        "code": "EC970",
        "message": "Error : 'disclosedQuantity' allowed only for 'NSEEQ','BSEEQ','MCXCOMM','NSECURR','BSECURR'"
    },
    {
        "code": "EC971",
        "message": "Error : 'orderTag' characters should be less than or equal to 50 characters"
    },
    {
        "code": "EC972",
        "message": "Error : 'algoId' characters should be less than or equal to 12 characters"
    },
    {
        "code": "EC973",
        "message": "Error : Buy order 'slTriggerPrice' should be less than 'price'"
    },
    {
        "code": "EC974",
        "message": "Error : Sell order 'slTriggerPrice' should be greater than 'price'"
    },
    {
        "code": "EC975",
        "message": "Error : 'disclosedQuantity' cannot exceed the total order 'quantity'."
    },
    {
        "code": "EC976",
        "message": "Error : 'stopLossPrice' cannot be zero or null."
    },
    {
        "code": "EC977",
        "message": "Error : 'slTriggerPrice' should be used only in 'SL' or 'SLM' OrderType"
    },
    {
        "code": "EC978",
        "message": "Error : 'price' should be used only in 'LIMIT' or 'SL' OrderType"
    },
    {
        "code": "EC979",
        "message": "Invalid 'brokerOrderId'."
    },
    {
        "code": "EC980",
        "message": "Invalid 'instrumentId'."
    },
    {
        "code": "EC981",
        "message": "Error : Invalid 'disclosedQty'."
    },
    {
        "code": "EC982",
        "message": "Error : For 'AMO' 'disclosedQuantity' should be zero."
    },
    {
        "code": "EC983",
        "message": "Invalid 'algoId'"
    },
    {
        "code": "EC984",
        "message": "Invalid 'orderTag'"
    },
    {
        "code": "EC985",
        "message": "Invalid 'brokerOrderId'."
    },
    {
        "code": "EC986",
        "message": "Invalid parameter : SpanMargin not  allowed  for 'NSEEQ' and 'BSEEQ'"
    },
    {
        "code": "EC987",
        "message": "Invalid parameter : 'exchange' Accepts only {'NSEFO','BSEFO','NSECURR','BSECURR','MCXCOMM','NCDEXCOMM','NSECOMM','BSECOMM'}"
    },
    {
        "code": "EC988",
        "message": "Error : 'marketProtection' must be a positive number."
    },
    {
        "code": "EC989",
        "message": "Error : For CO orders, only LIMIT or MARKET 'orderType' is allowed."
    },
    {
        "code": "EC990",
        "message": "Error : 'quantity' Should be multiple of lotsize."
    },
    {
        "code": "EC991",
        "message": "Error : 'disclosedQuantity' Should be multiple of lotsize."
    },
    {
        "code": "EC992",
        "message": "Error : Not able modify the given order. 'brokerOrderId' is "
    },
    {
        "code": "EC993",
        "message": "Error : Provided 'brokerOrderId' not in valid state to modify the order. 'brokerOrderId' is "
    },
    {
        "code": "EC994",
        "message": "Error : Given 'brokerOrderId' is not in your ordebook."
    },
    {
        "code": "EC995",
        "message": "Error : There is no order to cancel."
    },
    {
        "code": "EC996",
        "message": "Error : 'validity' IOC is not allowed for AMO order."
    },
    {
        "code": "EC997",
        "message": "Error : The specified order is not available in the order book and cannot be canceled. Please verify the order details and try again."
    },
    {
        "code": "EC998",
        "message": "Error : The specified order is not available in the order book, and order history cannot be retrieved. Please verify the order ID and try again."
    },
    {
        "code": "EC999",
        "message": "Error : The specified order is not available in the order book and cannot be modified. Please verify the order details and try again."
    },
    {
        "code": "EC801",
        "message": "Error : Orders with Exchange 'BSEEQ/BSEFO/BSECURR', Cannot be modified to Order Type 'SL' (Stop Loss)."
    },
    {
        "code": "EC802",
        "message": "Error : Only price field can be modified in Sub leg Order's."
    },
    {
        "code": "EC803",
        "message": "Error : Your account is in a dormant state and trading is not permitted. Please contact support to reactivate your account."
    },
    {
        "code": "EC804",
        "message": "Error : Your account is in a frozen state. Trading and related activities are currently restricted. Please contact customer support to resolve this issue."
    },
    {
        "code": "EC805",
        "message": "Error : Your account is in a voluntary freeze state. Trading is restricted as per your request. Please contact customer support if you wish to lift this restriction."
    },
    {
        "code": "EC042",
        "message": "Error : "
    },
    {
        "code": "EC044",
        "message": "Error : Token is not valid."
    },
    {
        "code": "EC045",
        "message": "Token is valid."
    },
    {
        "code": "EC046",
        "message": "Invalid parameter : 'osName' cannot be empty or null."
    },
    {
        "code": "EC047",
        "message": "Invalid parameter : 'versionNo' cannot be empty or null."
    },
    {
        "code": "EC048",
        "message": "Invalid parameter : 'deviceId' cannot be empty or null."
    },
    {
        "code": "EC049",
        "message": "Invalid parameter : 'deviceName' cannot be empty or null."
    },
    {
        "code": "EC050",
        "message": "Invalid parameter : 'macAddress' cannot be empty or null."
    },
    {
        "code": "EC051",
        "message": "Error : Only mobile OS are allowed to call this method."
    },
    {
        "code": "EC053",
        "message": "Invalid parameter : 'appKey' cannot be empty or null."
    },
    {
        "code": "EC054",
        "message": "Error : Given appkey is InCorrect, Please enter the valid appkey"
    },
    {
        "code": "EC055",
        "message": "Error : Unauthorized access: Please authorize the application to obtain the auth code."
    },
    {
        "code": "EC056",
        "message": "Invalid parameter : 'ceData' cannot be empty or null."
    },
    {
        "code": "EC057",
        "message": "Invalid parameter : 'cEncData' cannot be empty or null."
    },
    {
        "code": "EC058",
        "message": "Error : Invalid 'deviceId'."
    },
    {
        "code": "EC059",
        "message": "Error : Invalid 'versionNo'."
    },
    {
        "code": "EC060",
        "message": "Error : Invalid 'appName'."
    },
    {
        "code": "EC061",
        "message": "Error : Invalid 'osName'."
    },
    {
        "code": "EC062",
        "message": "Error : Illegal or Expired Encryption key."
    },
    {
        "code": "EC063",
        "message": "Error : 'password' should not contain spaces."
    },
    {
        "code": "EC064",
        "message": "Multiple client IDs associated with the provided email. Please specify a client code to proceed further."
    },
    {
        "code": "EC065",
        "message": "Multiple client IDs associated with the provided mobile. Please specify a client code to proceed further."
    },
    {
        "code": "EC066",
        "message": "Multiple client IDs associated with the provided details. Please specify a client code to proceed further."
    },
    {
        "code": "EC067",
        "message": "Error : Provide pan is not mapped with any client Id."
    },
    {
        "code": "EC068",
        "message": "Error : Provide userId is not mapped with given pan."
    },
    {
        "code": "EC070",
        "message": "Invalid parameter : 'version' cannot be empty or null."
    },
    {
        "code": "EC071",
        "message": "Invalid parameter : 'os' cannot be empty or null."
    },
    {
        "code": "EC072",
        "message": "Mobile Number and email ID are invalid, please write to cs@iifl.com to update your  Mobile Number & email ID."
    },
    {
        "code": "EC073",
        "message": "Error: Please enter the date of birth (DOB) in MMDDYYYY format."
    },
    {
        "code": "EC075",
        "message": "Error: Unauthorized access."
    },
    {
        "code": "EC076",
        "message": "Error: This service is not available for your account type."
    },
    {
        "code": "EC077",
        "message": "Error : Provide PAN is not mapped with given user Id."
    },
    {
        "code": "EC078",
        "message": "Error : Provide PAN is not mapped with given user Id."
    },
    {
        "code": "EC079",
        "message": "Error: Password must have one allowed special character out of @ # $ % & * / \\\\"
    },
    {
        "code": "EC080",
        "message": "Error : Too many incorrect OTP attempts. Request a new OTP after 15 minutes."
    },
    {
        "code": "EC081",
        "message": "Error : Your account is in a voluntary freeze state, and login is not permitted. Please contact the administrator for assistance."
    },
    {
        "code": "ECMW003",
        "message": "Invalid parameter : 'exchange' Accepts only {'NSEEQ','NSEFO','BSEEQ','BSEFO','NSECURR','BSECURR','MCXCOMM','NCDEXCOMM','NSECOMM','BSECOMM'}"
    },
    {
        "code": "ECMW021",
        "message": "Market Watch deleted successfully"
    },
    {
        "code": "ECMW022",
        "message": "Scrip added successfully"
    },
    {
        "code": "ECMW023",
        "message": "Scrips sorted successfully"
    },
    {
        "code": "ECMW024",
        "message": "Scrip deleted Successfully"
    },
    {
        "code": "ECMW101",
        "message": "Invalid MarketWatch Id"
    },
    {
        "code": "ECMW102",
        "message": "MarketWatch Name should not be more than 40 characters"
    },
    {
        "code": "ECMW103",
        "message": "Invalid MarketWatch Name"
    },
    {
        "code": "ECMW104",
        "message": "Invalid Parameter"
    },
    {
        "code": "ECMW105",
        "message": "Failed"
    },
    {
        "code": "ECMW107",
        "message": "INVALID_TOKEN"
    },
    {
        "code": "ECMW108",
        "message": "Invalid sortingOrder"
    },
    {
        "code": "ECMW110",
        "message": "Script is not Available"
    },
    {
        "code": "ECMW111",
        "message": "No record found"
    },
    {
        "code": "ECMW112",
        "message": "Minimum 2 characters required"
    },
    {
        "code": "ECMW113",
        "message": "Scrip count does not match"
    },
    {
        "code": "ECMW114",
        "message": "Name already exists in the pre-marketwatch."
    },
    {
        "code": "ECMW115",
        "message": "Invalid parameter : 'mwName' cannot be empty or null."
    },
    {
        "code": "ECMW117",
        "message": "Invalid parameter : 'exchange' cannot be empty or null."
    },
    {
        "code": "ECMW118",
        "message": "Invalid parameter : 'token' cannot be empty or null."
    },
    {
        "code": "ECMW119",
        "message": "Script is not Available"
    },
    {
        "code": "ECMW120",
        "message": "Invalid parameter : 'searchText' cannot be empty or null."
    },
    {
        "code": "ECMW121",
        "message": "Invalid parameter : 'token' cannot be empty or null."
    },
    {
        "code": "EC083",
        "message": "User Details not found."
    }
]

const isError = (errorCode: string): boolean => {
    return errorCodes.some((el) => el.code === errorCode);
};

export default { errorCodes, isError };
