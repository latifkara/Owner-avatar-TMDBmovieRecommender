import React from "react";
import "./button.css";

function Button({
  icon,
  name,
  color = "#ffffffs",
  bgColor = "#ff3700",
  SignIn,
}) {
  return (
    <a
      onClick={SignIn}
      className="mainBtn"
      style={{ color: color, background: bgColor }}
    >
      {icon} {name}
    </a>
  );
}

export default Button;
