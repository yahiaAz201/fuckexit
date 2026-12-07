import axios from "axios";

const PROXY_PROTOCOL = "http";
const PROXY_HOST = "us.xoproxy.com";
const PROXY_PORT = "6066";
const PROXY_USERNAME = "user5558614";
const PROXY_PASSWORD = "l3NgEj3n";

const proxy = {
  protocol: PROXY_PROTOCOL,
  host: PROXY_HOST,
  port: PROXY_PORT,
  auth: {
    username: PROXY_USERNAME,
    password: PROXY_PASSWORD,
  },
};

const api = axios.create({
  baseURL: "https://www.mexc.com/ucenter/api/",
  proxy,
});

const getConfig = async (params) => {
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
  };

  const response = await api.get("/captcha/config", { params, headers });

  return response.data;
};

const judge = (email, captchaToken) => {
  const payload = {
    account: email,
    email: email,
    locale: "en-US",
    type: "EMAIL",
  };

  const headers = {
    "content-type": "application/x-www-form-urlencoded",
    Referer: "https://www.mexc.com/login",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
    "captcha-token": `geetest ${captchaToken}`,
  };

  return api.post("/login/judge_v3", new URLSearchParams(payload), { headers: headers });
};

const check = (judgeToken, password) => {
  const payload = {
    judgeToken: judgeToken,
    password: password,
  };

  const headers = {
    origin: "https://www.mexc.com",
    "content-type": "application/x-www-form-urlencoded",
    Referer: "https://www.mexc.com/login",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
  };

  return api.post("/mix_login_check", new URLSearchParams(payload).toString(), { headers });
};

const login = async ({ code, secondAuthType, secondAuthToken }) => {
  const params = new URLSearchParams({
    code: code,
    secondAuthType: secondAuthType,
    secondAuthToken: secondAuthToken,
  });

  return api.post("/login/second_auth", params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
    },
  });
};

const getUser = async (uc_token) => {
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
    "ucenter-token": uc_token,
    uc_token: uc_token,
  };
  return api.get("/user_info", { headers });
};

const sendMailCode = async (type, headers) => {
  const payload = new URLSearchParams({ type: type });

  return api.post("/code/send_mail_code", payload, {
    headers: {
      ...headers,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
    },
  });
};

const sendSmsCode = async (type, data = {}, _headers = {}) => {
  data = {
    type: type,
    country: data.mobileCountry,
    email: data.originEmail,
    mobile: data.mobile,
    secondAuthToken: data.secondAuthToken,
  };

  const payload = new URLSearchParams(data);

  const headers = {
    ..._headers,
    "Content-Type": "application/x-www-form-urlencoded",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
  };

  return api.post("/code/send_sms_code", payload, { headers });
};

const createApiKeys = ({ emailCode, smsCode, authCode, kycStatus }, uc_token) => {
  const permissions = {
    SPOT_ACCOUNT_R: 1,
    SPOT_ACCOUNT_W: 1,
    SPOT_WITHDRAW_R: 1,
    SPOT_WITHDRAW_W: 1,
    SPOT_TRANSFER_W: 1,
    SPOT_TRANSFER_R: 1,
    P2P_ACCOUNT_R: 1,
    P2P_DEAL_ORDER: 1,
    P2P_DEAL_AD: 1,
  };

  if (kycStatus > 0) {
    permissions["CONTRACT_ACCOUNT_R"] = 1;
    permissions["CONTRACT_DEAL_W"] = 1;
    permissions["CONTRACT_DEAL_R"] = 1;
  }

  const payload = {
    apiKeyType: "SPOT",
    emailCode: emailCode,
    smsCode: smsCode,
    google_auth_code: authCode,
    ipWhiteList: "",
    memo: "fully auto",
    permission: JSON.stringify(permissions),
    sceneType: "OPEN_API",
  };

  const bodyData = new URLSearchParams(payload);

  return api.post("/api_key/add", bodyData, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      uc_token: uc_token,
      "ucenter-token": uc_token,
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
    },
  });
};

export default { getConfig, judge, check, login, getUser, sendMailCode, sendSmsCode, createApiKeys };
