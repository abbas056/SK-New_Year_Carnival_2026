import React from "react";
import InfoTextBeans from "../infoTextBeans";
import NormalHuntGame from "../normalHuntGame";
import HiddenGiftRewards from "../hiddenGiftRewards";
import HowToPlay from "../howToPlay";

const NormalHunt = () => {
  return (
    <>
      <InfoTextBeans text="Find the gift . Up to 3,000 Beans" />
      <NormalHuntGame />
      <HowToPlay food="Cookie" className="mt-7" />
      <HiddenGiftRewards />
    </>
  );
};

export default NormalHunt;
