import React from "react";
import { rewardImageError, rewardImages } from "../../../js/helpers";
import {
  hiddenGiftRewardsBase,
  hiddenGiftRewardsTitle,
  howToPlayBox,
  wishdistanceBase,
  giftHuntPlus,
  giftHuntInfoBase3,
  beanBag,
  rewardPodium,
} from "../../../utils/images";

const BEAN_LABEL = "500/1000/3000 Beans";

const BELL_REWARD = {
  image: "Christmas Bell Room skin",
  name: "Christmas Bell Room skin (New)",
  pill: "3 Days",
};

const rewardSrc = (name) => (name === "Beans" ? beanBag : rewardImages(name));

const rewardDetail = (reward) => {
  const days = String(reward?.pill || "").trim();
  if (!days) return "";
  return /^x\s*/i.test(days) ? days : `x ${days.replace(/^x\s*/i, "")}`;
};

const RewardRow = ({ icon, title, detail, subtitle, className = "w-full" }) => (
  <div
    className={`relative my-0 flex items-center gap-[1vw] px-[3vw] ${className}`}
    style={{
      backgroundImage: `url("${howToPlayBox}")`,
      backgroundSize: "100% 100%",
      height: "22vw",
    }}
  >
    <div className="relative flex h-[20vw] w-[40%] shrink-0 items-end justify-center">
      <img
        className="absolute bottom-0 h-auto w-full object-contain"
        src={rewardPodium}
        alt=""
      />
      <img
        className="relative z-[1] mb-[5vw] h-auto w-[13vw] object-contain"
        src={icon}
        alt=""
        onError={rewardImageError}
      />
    </div>
    <div className="flex w-[60%] flex-1 flex-col items-center justify-center">
      <div
        className="flex items-center justify-center px-[4vw] text-center text-[2.6vw] font-bold leading-[1.05] text-[#b8110e] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${wishdistanceBase}")`,
          backgroundSize: "100% 100%",
          width: "100%",
          height: "12vw",
        }}
      >
        {title}
      </div>
      <span className="-mt-2 h-[3vw] text-[2.3vw] text-[#b8110e] f-tangosansitalic">
        {detail || subtitle || ""}
      </span>
    </div>
  </div>
);

const HiddenGiftRewards = () => (
  <div
    className="relative z-10 m-auto flex flex-col items-center pt-[20vw] pb-[15vw] mt-5"
    style={{
      backgroundImage: `url("${hiddenGiftRewardsBase}")`,
      backgroundSize: "100% 100%",
      width: "100%",
      height: "85vw",
    }}
  >
    <img
      className="absolute -top-[5vw] left-0 right-0 m-auto h-auto w-[80%]"
      src={hiddenGiftRewardsTitle}
      alt="Hidden Gift Rewards"
    />

    <p className="text-center text-[2.8vw] text-white f-tangosansitalic">
      Find the hidden gift to receive:
    </p>

    <RewardRow
      className="m-auto w-[73%]"
      icon={beanBag}
      title={BEAN_LABEL}
      subtitle="One random Beans reward"
    />

    <img
      src={giftHuntPlus}
      alt="PLUS"
      className="absolute top-1/2 left-0 right-0 m-auto h-auto w-[16vw] z-10"
    />

    <RewardRow
      className="m-auto w-[73%]"
      icon={rewardSrc(BELL_REWARD.image)}
      title={BELL_REWARD.name}
      detail={rewardDetail(BELL_REWARD)}
    />

    <div
      className="absolute -bottom-2 left-0 right-0 m-auto flex w-[60%] items-center justify-center pb-[2vw]"
      style={{
        backgroundImage: `url("${giftHuntInfoBase3}")`,
        backgroundSize: "100% 100%",
        height: "20vw",
      }}
    >
      <span className="text-center text-[2.4vw] leading-[1] text-[#b8110e] f-tangosansitalic">
        Rewards are sent immediately.
        <br />A new map opens automatically.
      </span>
    </div>
  </div>
);

export default HiddenGiftRewards;
