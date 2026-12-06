import React from "react";

const Footer = () => {
  const isIos = !window.UA?.android;

  return (
    <div className="text-[3vw] f-sourceSerifPro font-semibold text-center pb-4 pt-2">
      <p>All Rights Reserved</p>
      {isIos ? <p>Unrelated to Apple Inc.</p> : null}{" "}
    </div>
  );
};

export default Footer;
