import React, { useState } from "react";
import giftHuntRewards from "../../../js/giftHuntRewards.json";
import grandHuntRewards from "../../../js/grandHuntRewards.json";
import { rewardImageError, rewardImages } from "../../../js/helpers";
import {
  hiddenGiftRewardsBase,
  hiddenGiftRewardsTitle,
  grandHuntRewardsTitle,
  giftHuntButtonsBase,
  giftHuntBtnSelected,
  giftHuntBtnUnselected,
  giftHuntInnerBoxBig,
  giftHuntBeansBase,
  beanBag,
} from "../../../utils/images";

const POOLS = {
  gift: giftHuntRewards,
  grand: grandHuntRewards,
};

const rewardSrc = (name) => (name === "Beans" ? beanBag : rewardImages(name));

const beanLabel = (pill) =>
  String(pill || "")
    .replace(/^Beans\s*/i, "")
    .trim() + " Beans";

const RewardCard = ({ reward }) => {
  const isBeans = reward.image === "Beans";
  const title = isBeans ? beanLabel(reward.pill) : reward.name;
  const detail = isBeans ? "" : reward.pill;

  return (
    <div
      className="flex flex-col items-center justify-end pb-[1vw] -mt-2"
      style={{
        backgroundImage: `url("${giftHuntInnerBoxBig}")`,
        backgroundSize: "100% 100%",
        width: "17vw",
        height: "18vw",
      }}
    >
      <img
        className="h-auto w-[6vw] object-contain"
        src={rewardSrc(reward.image)}
        alt={title}
        onError={rewardImageError}
      />
      <div
        className="flex items-center justify-center px-[2vw] text-center text-[1.4vw] leading-[1] text-[#fdeac6] f-sourceSerifPro pt-[1.5vw] pb-[1.5vw]"
        style={{
          backgroundImage: `url("${giftHuntBeansBase}")`,
          backgroundSize: "100% 100%",
          width: "95%",
          height: "9vw",
        }}
      >
        {title}
        {detail && <> x{detail}</>}
      </div>
    </div>
  );
};

const HiddenGiftRewards = ({ pool = "gift" }) => {
  const [activeTab, setActiveTab] = useState("hidden-gift");
  const data = POOLS[pool] || giftHuntRewards;
  const title =
    pool === "grand" ? grandHuntRewardsTitle : hiddenGiftRewardsTitle;
  const hidden = (
    data.sections.find((section) => section.id === "hidden")?.rewards || []
  ).filter((reward) => reward.image === "Beans");
  const ordinary =
    data.sections.find((section) => section.id === "ordinary")?.rewards || [];
  const rewards = activeTab === "hidden-gift" ? hidden : ordinary;

  return (
    <div
      className="relative z-10 m-auto flex flex-col items-center justify-start pt-[16vw]"
      style={{
        backgroundImage: `url("${hiddenGiftRewardsBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "60vw",
      }}
    >
      <img
        className="absolute -top-[3vw] m-auto h-auto w-[70%]"
        src={title}
        alt={pool === "grand" ? "Grand Hunt Rewards" : "Hidden Gift Rewards"}
      />
      <div
        className="flex items-center justify-center pb-[3vw] pt-[1vw] text-[2.5vw] leading-[1] text-[#b8110e] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${giftHuntButtonsBase}")`,
          backgroundSize: "100% 100%",
          width: "60%",
          height: "15vw",
        }}
      >
        <button
          type="button"
          style={{
            backgroundImage: `url("${activeTab === "hidden-gift" ? giftHuntBtnSelected : giftHuntBtnUnselected}")`,
            backgroundSize: "100% 100%",
            width: "22vw",
            height: "7vw",
          }}
          onClick={() => setActiveTab("hidden-gift")}
        >
          Hidden Gift
        </button>
        <button
          type="button"
          style={{
            backgroundImage: `url("${activeTab === "other-tiles" ? giftHuntBtnSelected : giftHuntBtnUnselected}")`,
            backgroundSize: "100% 100%",
            width: "22vw",
            height: "7vw",
          }}
          onClick={() => setActiveTab("other-tiles")}
        >
          Other Tiles
        </button>
      </div>
      <div className="flex w-[76%] flex-nowrap items-start justify-center gap-[0vw]">
        {rewards.map((reward) => (
          <RewardCard key={reward.id} reward={reward} />
        ))}
      </div>
    </div>
  );
};

export default HiddenGiftRewards;
