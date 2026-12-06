import { useCallback, useEffect, useRef, useState } from "react";

let sharedInstance = null;
let sharedCaptchaId = null;

function getBindMountEl() {
  let el = document.getElementById("geetest-bind-mount");
  if (!el) {
    el = document.createElement("div");
    el.id = "geetest-bind-mount";
    el.style.display = "none";
    document.body.appendChild(el);
  }
  return el;
}

function getOrCreateInstance(captchaId) {
  if (!window.initGeetest4) {
    return Promise.reject(new Error("GeeTest gt4.js is not loaded yet"));
  }

  if (sharedInstance && sharedCaptchaId === captchaId) {
    return Promise.resolve(sharedInstance);
  }

  sharedInstance?.destroy?.();
  sharedInstance = null;
  sharedCaptchaId = captchaId;

  const mountEl = getBindMountEl();

  return new Promise((resolve) => {
    window.initGeetest4(
      {
        captchaId,
        product: "bind",
      },
      (obj) => {
        sharedInstance = obj;
        obj.appendTo(mountEl);
        resolve(obj);
      },
    );
  });
}

export default function useCaptcha() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const settledRef = useRef(null);

  useEffect(() => {
    return () => {
      sharedInstance?.destroy?.();
      sharedInstance = null;
      sharedCaptchaId = null;
    };
  }, []);

  const showCaptcha = useCallback(async (captchaId = import.meta.env.VITE_GEETEST_CAPTCHA_ID, { throwError = true } = {}) => {
    if (!captchaId) {
      const err = new Error("Missing GeeTest captchaId");
      setError(err);
      throw err;
    }

    setLoading(true);
    setError(null);

    try {
      const obj = await getOrCreateInstance(captchaId);

      const result = await new Promise((resolve, reject) => {
        let done = false;

        const resolveOnce = (val) => {
          if (done) return;
          done = true;
          settledRef.current = null;
          resolve(val);
        };

        const rejectOnce = (err) => {
          if (done) return;
          done = true;
          settledRef.current = null;
          reject(err);
        };

        settledRef.current = rejectOnce;

        obj.onSuccess(() => {
          resolveOnce(obj.getValidate());
        });

        obj.onClose?.(() => {
          rejectOnce(new Error("CAPTCHA closed by user"));
        });

        obj.onError((err) => {
          rejectOnce(err || new Error("CAPTCHA failed"));
        });

        obj.showCaptcha();
      });

      return result;
    } catch (err) {
      setError(err);
      if (throwError) throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { showCaptcha, loading, error };
}
