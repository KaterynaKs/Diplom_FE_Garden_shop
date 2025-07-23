import React from "react";

const CounterBadge = ({ count }) => {
  if (!count || count < 1) return null;

  return (
    <span
      style={{
        position: "absolute",
        bottom: "16px",
        left: "0",
        zIndex: 1,
        fontSize: "11px",
        lineHeight: "1",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "24px",
        height: "24px",
        textDecoration: "none",
        borderRadius: "50%",
        overflow: "hidden",
        backgroundColor: "rgba(146, 161, 52, 1)",
        fontWeight: "500",
      }} 
    >
      {count}
    </span>
  );
};

export default CounterBadge;
