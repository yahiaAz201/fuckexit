import "./Loading.css";
import React, { useEffect, useState } from "react";

function Loading() {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  return (
    <main className="security-page">
      <section className="loading-content">
        <div className="loader-wrapper">
          <div className="brand-spinner" />
        </div>

        <h1>Loading Terminal Security Setup...</h1>

        <p className="loading-description">Please wait while we prepare your secure verification session.</p>

        <div className="security-status">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

          <span>Secure connection established</span>
        </div>
      </section>
    </main>
  );
}

export default Loading;
