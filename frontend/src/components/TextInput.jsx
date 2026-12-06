import { Input } from "antd";
import { useState, useEffect, useRef, useCallback } from "react";
import "./TextInput.css";

function useDebouncedCallback(callback, delay) {
  const timeoutRef = useRef(null);
  const callbackRef = useRef(callback);

  // Keep the latest callback without resetting the timer
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return useCallback(
    (...args) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay],
  );
}

function createFloatingInput(Component) {
  return function FloatingField({ label, value, onChange, onFocus, onBlur, onDebouncedChange, debounce = 0, ...props }) {
    const [focused, setFocused] = useState(false);

    const floating = focused || Boolean(value);

    const debouncedChange = useDebouncedCallback((val, e) => onDebouncedChange?.(val, e), debounce);

    const handleChange = (e) => {
      // 1. Fire onChange immediately (controlled input stays snappy)
      onChange?.(e);

      // 2. Schedule debounced callback
      if (debounce > 0 && onDebouncedChange) {
        const val = e?.target?.value ?? e;
        debouncedChange(val, e);
      }
    };

    return (
      <div className={`text-input ${floating ? "floating" : ""} ${focused ? "focused" : ""}`}>
        {label && <label>{label}</label>}

        <Component
          {...props}
          value={value}
          onChange={handleChange}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
        />
      </div>
    );
  };
}

const TextInput = createFloatingInput(Input);
TextInput.Password = createFloatingInput(Input.Password);
TextInput.TextArea = createFloatingInput(Input.TextArea);
TextInput.OTP = createFloatingInput(Input.OTP);

export default TextInput;
