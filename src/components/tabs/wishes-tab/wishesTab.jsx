import React from "react";
import FestivalCoinBase from "../sleigh-tab/festivalCoinBase";
import { wishesChanceBase, wishChancesIcon } from "../../../utils/images";
import LevelButtons from "./levelButtons";
import ProgressBar from "./progressBar";
import WishGame from "./wishGame";
import BeanBagUnlocks from "./beanBagUnlocks";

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
    </div>
  );
};

export default WishesTab;
