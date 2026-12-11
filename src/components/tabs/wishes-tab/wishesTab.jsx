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
          height: "22vw",
          backgroundSize: "100% 100%",
        }}
        className="flex items-center justify-center m-auto f-tangosansitalic font-semibold pb-3 text-[#b70e0d] text-[2.3vw] leading-[1.1] -mt-[12vw] relative z-10 pt-1"
      >
        Beans bags are for your live room <br />
        viewers. Follow the Talent.
      </div>
    </div>
  );
};

export default WishesTab;
