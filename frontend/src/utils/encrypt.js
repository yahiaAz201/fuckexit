function captchaToken(captcha, sessionToken) {
  const captchaPayload = {};

  captchaPayload["lotNumber"] = captcha.lot_number;
  captchaPayload["captchaOutput"] = captcha.captcha_output;
  captchaPayload["passToken"] = captcha.pass_token;
  captchaPayload["genTime"] = captcha.gen_time;
  captchaPayload["sessionToken"] = sessionToken;

  const captchaToken = btoa(unescape(encodeURIComponent(JSON.stringify(captchaPayload))));

  return captchaToken;
}

export default { captchaToken };
