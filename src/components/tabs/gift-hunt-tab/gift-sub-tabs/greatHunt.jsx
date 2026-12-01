import React from "react";
import InfoTextBeans from "../infoTextBeans";
import GrandHuntGame from "../grandHuntGame";
import { giftHuntInfoBase3, giftHuntPlus } from "../../../../utils/images";
import HowToPlay from "../howToPlay";
import GrandHuntRewards from "../grandHuntRewards";
import { giftHuntInfoTextBase } from "../../../../utils/images";

const GreatHunt = () => {
  return (
    <div>
      <InfoTextBeans text="Up to 30,000 Beans Hidden Gift Reward" />
      <GrandHuntGame />
      <div
        className="relative z-20 m-auto flex items-center justify-center pb-3 -mt-3"
        style={{
          backgroundImage: `url("${giftHuntInfoBase3}")`,
          backgroundSize: "100% 100%",
          width: "60%",
          height: "20vw",
        }}
      >
        <span className="text-[2.4vw] text-[#b8110e] f-tangosansitalic leading-[1]">
          Auto Exploration continues <br /> until jalebi runs out.
        </span>
      </div>
      <HowToPlay food="Jalebi" className="mt-7" />
      <GrandHuntRewards />
      <div
        className=" relative z-10 m-auto flex items-center justify-center text-[#b8110e] text-[2.2vw] f-tangosansitalic pt-2 -mt-12"
        style={{
          backgroundImage: `url("${giftHuntInfoTextBase}")`,
          backgroundSize: "100% 100%",
          width: "55%",
          height: "13vw",
        }}
      >
        <img
          src={giftHuntPlus}
          alt="New Year Gift Entrance Effect"
          className="w-[12vw] h-auto absolute top-0"
        />
        New Year Gift Entrance Effect . 7 Days
      </div>
    </div>
  );
};

export default GreatHunt;
