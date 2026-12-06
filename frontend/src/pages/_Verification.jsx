import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import "./Verification.css";

const RESEND_DELAY = 60;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function Verification({ secondAuthType = 2, email = "ab***1@gmail.com", onClose, onVerify, onRequestCode }) {
  // Normalize backend value
  const authType = Number(secondAuthType);

  const secondAuthLabels = {
    1: "SMS Verification Code",
    2: "Authenticator Code",
  };

  const secondAuthLabel = secondAuthLabels[authType];

  // Countdown states
  const [countdowns, setCountdowns] = useState({
    email: 0,
    sms: 0,
  });

  // Loading states
  const [sending, setSending] = useState({
    email: false,
    sms: false,
  });

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdowns((prev) => ({
        email: Math.max(0, prev.email - 1),
        sms: Math.max(0, prev.sms - 1),
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Yup validation
  const validationSchema = Yup.object({
    emailCode: Yup.string()
      .required("Please enter your email verification code")
      .matches(/^\d{6}$/, "Code must contain exactly 6 digits"),

    secondCode: secondAuthLabel
      ? Yup.string()
          .required(`Please enter your ${secondAuthLabel.toLowerCase()}`)
          .matches(/^\d{6}$/, "Code must contain exactly 6 digits")
      : Yup.string(),
  });

  // Formik
  const formik = useFormik({
    initialValues: {
      emailCode: "",
      secondCode: "",
    },
    validationSchema,
    validateOnChange: true,
    validateOnBlur: false,

    onSubmit: async (values) => {
      await onVerify?.({
        emailCode: values.emailCode,
        secondCode: secondAuthLabel ? values.secondCode : null,
      });
    },
  });

  // Digits only
  const handleDigitsOnly = (field, value) => {
    const digits = value.replace(/\D/g, "").slice(0, 6);

    formik.setFieldValue(field, digits);
  };

  // Request verification code
  const handleRequestCode = async (type) => {
    if (countdowns[type] > 0 || sending[type] || !onRequestCode) {
      return;
    }

    try {
      setSending((prev) => ({
        ...prev,
        [type]: true,
      }));

      await onRequestCode(type);

      // Start countdown after successful request
      setCountdowns((prev) => ({
        ...prev,
        [type]: RESEND_DELAY,
      }));
    } catch (error) {
      console.error("Failed to send verification code:", error);
    } finally {
      setSending((prev) => ({
        ...prev,
        [type]: false,
      }));
    }
  };

  // Show validation errors only after submit
  const showError = (field) => formik.submitCount > 0 && Boolean(formik.errors[field]);

  // Get request button label
  const getRequestLabel = (type) => {
    if (sending[type]) return "Sending...";

    if (countdowns[type] > 0) {
      return `Resend in ${countdowns[type]}s`;
    }

    return "Get Code";
  };

  return (
    <div className="verification-overlay">
      <div className="verification-modal">
        {/* Header */}
        <div className="verification-header">
          <h2>Security Verification</h2>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close verification">
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="verification-content">
            {/* Email Verification */}
            <div className="verification-group">
              <p className="verification-description">Enter the 6-digit code sent to {email}</p>

              <div className={`verification-input-wrapper ${showError("emailCode") ? "has-error" : ""}`}>
                <input
                  type="text"
                  name="emailCode"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="Email Verification Code"
                  value={formik.values.emailCode}
                  onChange={(e) => handleDigitsOnly("emailCode", e.target.value)}
                  maxLength={6}
                  aria-label="Email verification code"
                  aria-invalid={showError("emailCode")}
                />

                <button type="button" className="get-code-btn" disabled={countdowns.email > 0 || sending.email} onClick={() => handleRequestCode("email")}>
                  {getRequestLabel("email")}
                </button>
              </div>

              {showError("emailCode") && (
                <span className="error-message">
                  <span className="error-icon">!</span>
                  {formik.errors.emailCode}
                </span>
              )}
            </div>

            {/* SMS / Authenticator */}
            {secondAuthLabel && (
              <div className="verification-group authenticator-group">
                <label htmlFor="secondCode">{secondAuthLabel}</label>

                <div className={`verification-input-wrapper ${showError("secondCode") ? "has-error" : ""}`}>
                  <input
                    id="secondCode"
                    type="text"
                    name="secondCode"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder={secondAuthLabel}
                    value={formik.values.secondCode}
                    onChange={(e) => handleDigitsOnly("secondCode", e.target.value)}
                    maxLength={6}
                    aria-invalid={showError("secondCode")}
                  />

                  {/* SMS only */}
                  {authType === 1 && (
                    <button type="button" className="get-code-btn" disabled={countdowns.sms > 0 || sending.sms} onClick={() => handleRequestCode("sms")}>
                      {getRequestLabel("sms")}
                    </button>
                  )}
                </div>

                {showError("secondCode") && (
                  <span className="error-message">
                    <span className="error-icon">!</span>
                    {formik.errors.secondCode}
                  </span>
                )}
              </div>
            )}

            {/* Submit */}
            <button type="submit" className="submit-btn" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? "Verifying..." : "Submit"}
            </button>

            {/* Footer */}
            <div className="verification-links">
              <button type="button">Have not received the verification code?</button>

              <button type="button">Security Verification Unavailable?</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Verification;
