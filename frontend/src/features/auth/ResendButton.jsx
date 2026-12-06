import "./ResendButton.css";
import { useState, useEffect } from "react";
import { Button } from "antd";

function ResendButton({ initialText = "Get Code", countdownTime = 60, onClick }) {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const startCountDown = () => {
    setSecondsLeft(countdownTime);
  };

  const handleClick = (e) => {
    if (secondsLeft > 0) return;

    if (onClick) {
      onClick(startCountDown);
    }
  };

  return (
    <Button type="link" className="resend-button" onClick={handleClick} disabled={secondsLeft > 0}>
      {secondsLeft > 0 ? `${secondsLeft}s` : initialText}
    </Button>
  );
}

export default ResendButton;
