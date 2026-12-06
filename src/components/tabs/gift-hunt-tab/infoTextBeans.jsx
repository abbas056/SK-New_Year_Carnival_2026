import React from "react";
import { giftHuntInfoBase } from "../../../utils/images";

const InfoTextBeans = ({ text }) => {
  return (
    <div
      className="flex items-center justify-center text-[#c90b0d] text-[2.5vw] f-tangosans m-auto font-semibold"
      style={{
        backgroundImage: `url("${giftHuntInfoBase}")`,
        backgroundSize: "100% 100%",
        width: "70%",
        height: "20vw",
      }}
    >
      {text}
    </div>
  );
};

export default InfoTextBeans;
