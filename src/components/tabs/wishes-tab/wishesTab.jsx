import React from "react";
import FestivalCoinBase from "../sleigh-tab/festivalCoinBase";
import { wishesChanceBase, wishChancesIcon } from "../../../utils/images";
import LevelButtons from "./levelButtons";
import ProgressBar from "./progressBar";
import WishGame from "./wishGame";
import BeanBagUnlocks from "./beanBagUnlocks";
import { giftHuntInfoBase3 } from "../../../utils/images";

const WishesTab = () => {
  return (
    <div>
      <FestivalCoinBase
        bgImage={wishesChanceBase}
        iconImage={wishChancesIcon}
        text1="Available Wish Chances:"
        text2="Receive 100,000 Beans for 1 Wish Chance"
        tab="wishes"
      />
      <LevelButtons />
      <ProgressBar />
      <WishGame />
      <BeanBagUnlocks />
      <div
        style={{
          backgroundImage: `url("${giftHuntInfoBase3}")`,
          width: "60%",
          height: "20vw",
          backgroundSize: "100% 100%",
        }}
        className="flex items-center justify-center m-auto f-tangosansitalic font-semibold pb-3 text-[#b70e0d] text-[2.2vw] leading-[1.1] -mt-[12vw] relative z-10"
      >
        Beans bags are for your live room viewers. <br />
        Follow the Talent . Up to 3 claims per day
      </div>
    </div>
  );
};

export default WishesTab;
