import "./TopBar.css";
import React from "react";

import BrandLogo from "../assets/brand.svg";

function TopBar() {
  return (
    <div className="top-bar">
      <img src={BrandLogo} className="brand-logo" />
    </div>
  );
}

export default TopBar;
