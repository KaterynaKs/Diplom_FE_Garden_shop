import React from "react";

function HeartIcon({ isFavorite = false, className = "", onClick, ...props }) {
  const activeColor = "rgba(146, 161, 52, 1)";
  const inactiveColor = "gray";

  return (
    <svg
      onClick={onClick}
      width="48"
      height="41"
      viewBox="0 0 48 41"
      fill={isFavorite ? activeColor : "none"}
      // stroke={isFavorite ? activeColor : inactiveColor}
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      style={{ cursor: "pointer", transition: "0.3s" }}
      className={className}
      {...props}
    >
      <path d="M39.4 25.2222C42.678 22.14 46 18.4456 46 13.6111C46 10.5317 44.7252 7.57832 42.456 5.40802C40.1868 3.23771 37.0736 2 33.8333 2C30.5931 2 27.4799 3.23771 25.2107 5.40802L24 6.56633L22.7893 5.40802C20.5201 3.23771 17.4069 2 14.1667 2C10.9264 2 7.81324 3.23771 5.54401 5.40802C3.27478 7.57832 2 10.5317 2 13.6111C2 18.4456 5.32204 22.14 8.6 25.2222C12.6816 29.0325 17.0266 32.4955 21.6 35.5888C22.388 36.1284 23.1864 36.6552 23.9947 37.169C24.0016 37.1736 24.0084 37.1782 24.0153 37.1827C24.0233 37.1879 24.0311 37.1931 24.0389 37.1982L24 37.2222L24.0389 37.1982C24.4289 36.9435 24.8118 36.6812 25.1878 36.4114C25.3915 36.2691 25.5934 36.1256 25.7935 35.9809C30.3734 32.8798 34.7226 29.4181 38.8 25.6111Z" />
    </svg>
  );
}

export default HeartIcon;
