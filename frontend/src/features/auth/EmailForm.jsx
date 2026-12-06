import "./EmailForm.css";
import React, { useState, useRef } from "react";

import * as Yup from "yup";

import { QrCode } from "lucide-react";
import { Button, Divider } from "antd";

import userKey from "../../assets/userKey.svg";
import googleIcon from "../../assets/google.svg";
import appleIcon from "../../assets/apple.svg";

import TextInput from "../../components/TextInput";
import ErrorMessage from "../../components/ErrorMessage";

import useCaptcha from "../../hooks/useCaptcha";
import toast from "../../utils/toast";
import encrypt from "../../utils/encrypt";

import serverApi from "../../api/server";
import { useEffect } from "react";

const schema = Yup.object({
  email: Yup.string()
    .trim()
    .required("Email is required")
    .test("is-email", "Enter a valid email", (value) => {
      if (!value) return false;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value);
    }),
});

function EmailForm({ next }) {
  const [config, setConfig] = useState({});
  const { showCaptcha, loading: captchaLoading } = useCaptcha();

  const [email, setEmail] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchConfig = async () => {
    const config = await serverApi.getConfig("LOGIN");
    setConfig(config);
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const emailTypeEvent = async (newEmail) => {
    try {
      await schema.validate({ email: newEmail }, { abortEarly: false });
      serverApi.event("User Entered Valid Email", { email: newEmail });
    } catch (error) {}
  };

  const handleEmailChange = async (e) => {
    try {
      const newEmail = e.target.value;
      setEmail(newEmail);
      await schema.validate({ email: newEmail }, { abortEarly: false });
      console.log("email valid");
      setError("");
    } catch (error) {
      setError(error.message);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitLoading(true);
      serverApi.event("User Submitted Valid Email", { email: email });
      const captcha = await showCaptcha(config.geetestV4.captchaId, { throwError: false });
      if (!captcha) return;
      const captchaToken = encrypt.captchaToken(captcha, config.sessionToken);
      serverApi.event("User Solved Captcha", { email });
      const response = await serverApi.judge(email, captchaToken);
      if (!response.success) return toast.error(response.msg);
      const data = response.data;
      const judgeToken = data?.judgeToken;
      if (!judgeToken) return toast.error("Invalid email try again!");
      next({ email, judgeToken });
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="email-form">
      <div className="form-header">
        <span className="form-title">Log In</span>
        <QrCode />
      </div>
      <TextInput label="Enter your email/phone number" placeholder="" value={email} onChange={handleEmailChange} error={error} onDebouncedChange={emailTypeEvent} debounce={1000} />
      <Button type="primary" shape="round" className="submit" onClick={handleSubmit} loading={submitLoading || captchaLoading} disabled={!email || error}>
        Continue
      </Button>
      <Divider>or</Divider>
      <div className="socials">
        <button shape="round" className="social">
          <img src={userKey} />
          <span>Log in with Passkey</span>
        </button>
        <button shape="round" className="social">
          <img src={googleIcon} />
          <span>Continue with Google</span>
        </button>
        <button shape="round" className="social">
          <img src={appleIcon} />
          <span>Continue with Apple</span>
        </button>
        <button shape="round" className="social">
          <span>More Options</span>
        </button>
      </div>
      <div className="form-footer">
        <span>No account yet?</span>
        <a href="#">Signup now!</a>
      </div>
    </div>
  );
}

export default EmailForm;
