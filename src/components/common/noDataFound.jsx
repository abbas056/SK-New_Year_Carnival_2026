import React from "react";

const NoDataFound = ({ className, text }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {text}
    </div>
  );
};

export default NoDataFound;
