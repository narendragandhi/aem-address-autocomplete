/*
 * <license header>
 */

import React from "react";

export default ({ size = "S" }) => {
  return (
    <div className="spinner" data-testid="loading">
      <svg
        width={size === "S" ? "16" : "32"}
        height={size === "S" ? "16" : "32"}
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid"
      >
        <circle
          cx="50"
          cy="50"
          r="0"
          fill="none"
          stroke="#667eea"
          strokeWidth="0"
        >
          <animate
            attributeName="r"
            repeatCount="indefinite"
            dur="1s"
            values="0;40"
            keyTimes="0;1"
          />
          <animate
            attributeName="opacity"
            repeatCount="indefinite"
            dur="1s"
            values="0;1;0"
            keyTimes="0;0.5;1"
          />
        </circle>
        <circle
          cx="50"
          cy="50"
          r="0"
          fill="none"
          stroke="#764ba2"
          strokeWidth="0"
        >
          <animate
            attributeName="r"
            repeatCount="indefinite"
            dur="1s"
            values="0;40"
            keyTimes="0;1"
          />
          <animate
            attributeName="opacity"
            repeatCount="indefinite"
            dur="1s"
            values="0;1;0"
            keyTimes="0;0.5;1"
          />
        </circle>
      </svg>
    </div>
  );
};
