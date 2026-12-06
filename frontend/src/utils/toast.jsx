import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Custom inline SVG for the Red Error Icon (Matches your image exactly)
const ErrorIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#FF4B4B" />
    <path d="M15.5355 8.46447L8.46447 15.5355M8.46447 8.46447L15.5355 15.5355" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Custom inline SVG for the Blue Success Icon
const SuccessIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="12" fill="#3B82F6" />
    <path d="M7 12L10.5 15.5L17 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 1. Error Toast matching your image
const error = (message = "Google verification code error") => {
  toast.error(message, {
    icon: <ErrorIcon />,
    style: {
      backgroundColor: "#23272F", // Dark gray/blue background
      color: "#FFFFFF", // White text
      borderRadius: "6px", // Slightly rounded corners
      border: "1px solid #3A3F4B", // Subtle border
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", // Soft shadow
      padding: "12px 16px",
      fontWeight: "600", // Bold text
      fontSize: "14px",
    },
  });
};

// 2. Success Toast with Blue Check
const success = (message = "Success!") => {
  toast.success(message, {
    icon: <SuccessIcon />,
    style: {
      backgroundColor: "#23272F",
      color: "#FFFFFF",
      borderRadius: "6px",
      border: "1px solid #3A3F4B",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      padding: "12px 16px",
      fontWeight: "600",
      fontSize: "14px",
    },
  });
};

export default { error, success };
