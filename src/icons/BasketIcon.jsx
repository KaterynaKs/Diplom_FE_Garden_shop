import React from "react";
import './basketIcon.scss';

function BasketIcon({ className = "", ...props }) {
  return (
    <svg
      width="48px"
      height="48px"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M10 15H38L41 43H7L10 15Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <path
        d="M17 15V17.8C17 8 18.7909 6 21 6H27C29.2091 6 31 8 31 17.8V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default BasketIcon;
