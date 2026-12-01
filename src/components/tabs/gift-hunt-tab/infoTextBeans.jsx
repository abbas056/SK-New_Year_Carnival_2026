import React from "react";
import { giftHuntInfoBase } from "../../../utils/images";

const InfoTextBeans = ({ text }) => {
  return (
    <div
      className="flex items-center justify-center text-[#c90b0d] text-[2.2vw] f-tangosansbold m-auto"
      style={{
        backgroundImage: `url("${giftHuntInfoBase}")`,
        backgroundSize: "100% 100%",
        width: "65%",
        height: "16vw",
      }}
    >
      {text}
    </div>
  );
};

export default InfoTextBeans;
