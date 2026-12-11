import React from "react";
import InfoTextBeans from "../infoTextBeans";
import GrandHuntGame from "../grandHuntGame";
import {
  giftHuntInfoBase3,
  giftHuntInfoTextBase,
  giftHuntPlus,
} from "../../../../utils/images";
import HowToPlay from "../howToPlay";
import GrandHuntRewards from "../grandHuntRewards";

const GreatHunt = () => {
  return (
    <div>
      <InfoTextBeans text="Up to 30,000 Beans Hidden Gift Reward" />
      <GrandHuntGame />
      <div
        className="relative z-20 m-auto -mt-3 flex items-center justify-center pb-3"
        style={{
          backgroundImage: `url("${giftHuntInfoBase3}")`,
          backgroundSize: "100% 100%",
          width: "60%",
          height: "20vw",
        }}
      >
        <span className="text-[2.4vw] leading-[1] text-[#b8110e] f-tangosansitalic">
          Auto Exploration continues <br /> until jalebi runs out.
        </span>
      </div>
      <HowToPlay food="Jalebi" className="mt-7" />
      <GrandHuntRewards />
      <div
        className="relative z-10 m-auto -mt-[12vw] flex items-center justify-center pt-2 text-[2.3vw] font-semibold text-[#b8110e] f-tangosansitalic"
        style={{
          backgroundImage: `url("${giftHuntInfoTextBase}")`,
          backgroundSize: "100% 100%",
          width: "55%",
          height: "13vw",
        }}
      >
        <img
          src={giftHuntPlus}
          alt=""
          className="absolute top-0 h-auto w-[12vw]"
        />
        Snowy Sleigh Room Skin · 7 Days
      </div>
    </div>
  );
};

export default GreatHunt;
