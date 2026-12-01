import React, { useContext } from "react";
import { useTab } from "../../../tabContext";
import {
  giftHuntStripBase,
  giftHuntChip,
  cookiesIcon,
  jalebiIcon,
  nextArrow,
  giftHuntBase,
  getTreatsBtn,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

const GiftHuntStripe = ({ giftSubTab }) => {
  const { userInfo } = useContext(ApiContext) || {};

  const { tab, setTab } = useTab();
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
      className={`flex items-center justify-center text-[#a80e0f] gap-6 pt-4 m-auto ${giftSubTab === "gift" ? "-mt-3" : "-mt-5"}`}
      style={{
        backgroundImage: `url("${giftSubTab === "gift" ? giftHuntBase : giftHuntStripBase}")`,
        width: giftSubTab === "gift" ? "70%" : "90%",
        height: giftSubTab === "gift" ? "26vw" : "30vw",
        backgroundSize: "100% 100%",
      }}
    >
      {giftHuntDetails(cookiesIcon, "Cookies", userInfo?.cookieCount ?? 0)}
      {giftHuntDetails(jalebiIcon, "Jalebi", userInfo?.jalebiCount ?? 0)}
      {giftSubTab !== "gift" && (
        <button
          type="button"
          onClick={() => setTab("gift")}
          className="flex items-center justify-center cursor-pointer f-sourceSerifPro pr-2 px-2 text-[#a80e0f] text-[3.5vw] ml-3"
          style={{
            backgroundImage: `url("${giftHuntChip}")`,
            width: "25vw",
            height: "10vw",
            backgroundSize: "100% 100%",
          }}
        >
          {giftSubTab === "grand" ? "Get Treat" : "Gift Hunt"}
          <img className="w-[3vw] h-auto" src={nextArrow} alt="Next Arrow" />
        </button>
      )}
    </div>
  );
};

export default GiftHuntStripe;
