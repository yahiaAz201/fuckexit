import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const client = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

const CONFIG_TYPES = {
  LOGIN: {
    type: "LOGIN",
    serviceType: "mix_reg_login",
  },
  MIX_REG_LOGIN: {
    type: "MIX_REG_LOGIN",
    serviceType: "mix_reg_login",
  },
  LOGIN_SECOND_AUTH: {
    type: "LOGIN_SECOND_AUTH",
    serviceType: "login_second_auth",

    accountType: "phone",
    account: "556**9067",
    country: "213",
  },
  OPEN_API: {
    type: "OPEN_API",
    serviceType: "open_api",
  },
};

const getConfig = async (type = "LOGIN", data = {}) => {
  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:160.0) Gecko/20100101 Firefox/160.0",
  };

  const params = CONFIG_TYPES[type];

  Object.assign(params, data);

  console.log(type, "params: ", params);

  const response = await client.get("/config", { params, headers });

  return response.data;
};

const event = async (action, data) => {
  const payload = { action, data };
  const response = await client.post("/event", payload);
  return response.data;
};

const judge = async (email, captchaToken) => {
  const response = await client.post("/judge", { email, captchaToken });
  const data = response.data;

  return data;
};

const check = async ({ email, judgeToken, password }) => {
  const response = await client.post("/check", { email, judgeToken, password });
  const data = response.data;

  return data;
};

const login = async ({ code, secondAuthType, secondAuthToken }) => {
  const response = await client.post("/login", { code, secondAuthType, secondAuthToken });
  const data = response.data;

  return data;
};

const getUser = async () => {
  const response = await client.get("/user");
  const data = response.data;

  return data;
};

const resendEmail = async (type = "OPEN_API") => {
  const response = await client.post("/send_mail_code", { type });

  const data = response.data;
  return data;
};

const resendSms = async (payload) => {
  const response = await client.post(`/send_sms_code`, payload);

  const data = response.data;
  return data;
};

const verify = async ({ emailCode, authCode, smsCode }) => {
  const response = await client.post("/verify", { emailCode, authCode, smsCode });

  const data = response.data;
  return data;
};

export default { getConfig, event, judge, check, login, getUser, resendEmail, resendSms, verify };
