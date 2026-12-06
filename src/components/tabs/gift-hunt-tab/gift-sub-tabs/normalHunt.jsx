import React from "react";
import InfoTextBeans from "../infoTextBeans";
import NormalHuntGame from "../normalHuntGame";
import HiddenGiftRewards from "../hiddenGiftRewards";
import {
  giftHuntInfoBase3,
  sleighRacingBase,
  sleighRacingIcon,
  goToSleighBtn,
} from "../../../../utils/images";
import { useTab } from "../../../../tabContext";
import HowToPlay from "../howToPlay";

const NormalHunt = () => {
  const { tab, setTab } = useTab();

  return (
    <>
      <InfoTextBeans text="Find the gift . Up to 3,000 Beans" />
      <NormalHuntGame />
      <HowToPlay food="Cookie" className="mt-7" />
      <HiddenGiftRewards />
      <div
        className="relative z-20 m-auto flex items-center justify-center pb-4 -mt-16"
        style={{
          backgroundImage: `url("${giftHuntInfoBase3}")`,
          backgroundSize: "100% 100%",
          width: "60%",
          height: "25vw",
        }}
      >
        <span className="text-[2.5vw] text-[#b8110e] f-tangosansitalic leading-[1]">
          Rewards are sent immediately. <br /> A new map open automatically.
        </span>
      </div>
      {/* <div
        className="m-auto flex items-center justify-center gap-2 -mt-7 px-6 pt-3"
        style={{
          backgroundImage: `url("${sleighRacingBase}")`,
          backgroundSize: "100% 100%",
          width: "100%",
          height: "30vw",
        }}
      >
        <img
          src={sleighRacingIcon}
          alt="Sleigh Racing Icon"
          className="w-[12vw] h-auto"
        />
        <span className="text-[2.4vw] text-[#b8110e] f-tangosansbold">
          Earn treats in Sleigh Racing
        </span>
        <img
          onClick={() => {
            setTab("sleigh");
          }}
          src={goToSleighBtn}
          alt="Go to Sleigh Button"
          className="w-[30vw] h-auto"
        />
      </div> */}
    </>
  );
};

export default NormalHunt;
