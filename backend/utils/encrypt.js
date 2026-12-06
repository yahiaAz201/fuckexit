import crypto from "crypto";

const md5 = (s) => crypto.createHash("md5").update(String(s), "utf8").digest("hex");

function getKey(keyStr) {
  let t = keyStr;
  const n = t.length;
  if (n > 32) t = t.slice(0, 32);
  else if (n > 24 && n < 32) t = t.slice(0, 24);
  else if (n > 16 && n < 24) t = t.slice(0, 16);
  else if (n < 16) t = t + "0".repeat(16 - n);
  return Buffer.from(t, "utf8");
}

function encrypt(plaintext, keyStr, ivBuf) {
  const key = getKey(keyStr);
  const iv = ivBuf || crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(`aes-${key.length * 8}-gcm`, key, iv, { authTagLength: 16 });
  const ct = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, ct, tag]).toString("base64");
}

function decrypt(b64, keyStr) {
  const key = getKey(keyStr);
  const buf = Buffer.from(b64, "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(buf.length - 16);
  const ct = buf.subarray(12, buf.length - 16);
  const decipher = crypto.createDecipheriv(`aes-${key.length * 8}-gcm`, key, iv, { authTagLength: 16 });
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString("utf8");
}

function password(password, account) {
  const plaintext = `${md5(password)}|${Date.now()}`;
  const keyStr = md5(account).substring(8, 24);
  return encrypt(plaintext, keyStr);
}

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

export default {
  md5,
  getKey,
  encrypt,
  decrypt,
  password,
  captchaToken,
};
