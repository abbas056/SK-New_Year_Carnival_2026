import React, { useContext } from "react";
import { useTab } from "../../../tabContext";
import {
  giftHuntStripBase,
  giftHuntChip,
  cookiesIcon,
  jalebiIcon,
  nextArrow,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

const GiftHuntStripe = ({ giftSubTab }) => {
  const { userInfo, disable } = useContext(ApiContext) || {};
  const { setTab } = useTab();
  const giftHuntDetails = (icon, text, value) => {
    return (
      <div className="flex items-center justify-center text-[#a80e0f] text-[5vw]">
        <img className="w-[8vw] h-auto" src={icon} alt="Gift Hunt Chip" />
        <div className="flex flex-col items-center justify-center leading-none">
          <span className="text-[2.5vw] f-tangosansitalic font-semibold">
            {text}
          </span>
          <span className="f-sourceSerifPro font-bold">{value}</span>
        </div>
      </div>
    );
  };
  return (
    <div
      className="flex items-center justify-center text-[#a80e0f] gap-6 pt-4 m-auto -mt-4"
      style={{
        backgroundImage: `url("${giftHuntStripBase}")`,
        width: "90%",
        height: "28vw",
        backgroundSize: "100% 100%",
      }}
    >
      {giftHuntDetails(cookiesIcon, "Cookies", userInfo?.cookieCount ?? 0)}
      {giftHuntDetails(jalebiIcon, "Jalebi", userInfo?.jalebiCount ?? 0)}

      <button
        type="button"
        disabled={disable}
        onClick={() =>
          setTab(
            giftSubTab === "grand" || giftSubTab === "gift" ? "sleigh" : "gift",
          )
        }
        className={`flex items-center justify-center f-sourceSerifPro pr-2 px-2 text-[#a80e0f] text-[3.2vw] ml-3 ${disable ? "pointer-events-none" : "cursor-pointer"}`}
        style={{
          backgroundImage: `url("${giftHuntChip}")`,
          width: "23vw",
          height: "9vw",
          backgroundSize: "100% 100%",
        }}
      >
        {giftSubTab === "grand" || giftSubTab === "gift"
          ? "Get Treat"
          : "Gift Hunt"}
        <img className="w-[3vw] h-auto" src={nextArrow} alt="Next Arrow" />
      </button>
    </div>
  );
};

export default GiftHuntStripe;
