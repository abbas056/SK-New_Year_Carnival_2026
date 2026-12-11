import { useEffect } from "react";
import giftHuntRewards from "../../../js/giftHuntRewards.json";
import grandHuntRewards from "../../../js/grandHuntRewards.json";
import {
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import CrossButton from "../../common/crossButton";
import {
  rewardBaseBig,
  checkinBottomBoxBase,
  titleReward,
  redPillBase,
  smallRedPillBase,
  innerBoxMedium,
  beanBag,
  rewardHeadingBase,
} from "../../../utils/images";

const REWARDS = {
  gift: giftHuntRewards,
  grand: grandHuntRewards,
};

const rewardSrc = (name) => (name === "Beans" ? beanBag : rewardImages(name));

const RewardImg = ({ name, className }) => (
  <img
    src={rewardSrc(name)}
    alt=""
    className={className}
    onError={rewardImageError}
  />
);

const RewardCard = ({ reward, className = "" }) => (
  <div className={`relative ${className}`} style={{ width: "30vw" }}>
    <div
      className="flex flex-col items-center justify-end px-[1.2vw] pb-[3vw] pt-[1.6vw]"
      style={{
        backgroundImage: `url("${checkinBottomBoxBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "28vw",
      }}
    >
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <RewardImg
          name={reward.image}
          className="h-[11vw] w-auto max-w-[18vw] object-contain"
        />
      </div>
      <div
        className="flex h-[10vw] w-[100%] shrink-0 items-center justify-center px-[2vw] text-center text-[2vw] leading-[1.05] text-[#f7e1be] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${smallRedPillBase}")`,
          backgroundSize: "100% 100%",
        }}
      >
        {reward.name || reward.pill}
      </div>
      {reward.name && reward.pill ? (
        <div className="flex shrink-0 items-center justify-center text-center text-[2.1vw] leading-none text-[#9a1a12] f-tangosansitalic">
          {reward.pill}
        </div>
      ) : null}
    </div>
  </div>
);

const SectionHeading = ({ title }) => (
  <div
    className="flex items-center justify-center px-[2vw] text-center pt-2 text-[3.5vw] leading-none text-[#b7100d] f-sourceSerifPro"
    style={{
      backgroundImage: `url("${rewardHeadingBase}")`,
      backgroundSize: "100% 100%",
      width: "78%",
      height: "12vw",
    }}
  >
    {title}
  </div>
);

const RequirementPill = ({ children }) => (
  <div
    className="flex items-center justify-center px-[2vw] text-center text-[2.45vw] leading-none text-[#f7e1be] f-sourceSerifPro"
    style={{
      backgroundImage: `url("${redPillBase}")`,
      backgroundSize: "100% 100%",
      width: "80%",
      height: "10vw",
    }}
  >
    {children}
  </div>
);

const RewardSection = ({ section, first }) => (
  <div
    className={`flex w-full flex-col items-center ${first ? "mt-[5vw]" : "mt-[8vw]"}`}
  >
    <div className="relative flex w-[88%] items-center justify-center">
      <div
        className="flex w-[85%] flex-col items-center pb-[1vw] pt-[5vw]"
        style={{
          backgroundImage: `url("${innerBoxMedium}")`,
          backgroundSize: "100% 100%",
          minHeight: section.caption ? "24vw" : "18vw",
        }}
      >
        <RequirementPill>{section.pill}</RequirementPill>
        {section.caption ? (
          <p className="mt-[1.2vw] px-[4vw] text-center text-[2.15vw] leading-[1.15] text-[#b70e0d] f-tangosansitalic">
            {section.caption}
          </p>
        ) : null}
      </div>
      <div className="absolute left-1/2 top-0 z-[1] flex w-[85%] -translate-x-1/2 -translate-y-1/2 justify-center">
        <SectionHeading title={section.title} />
      </div>
    </div>
    <div className="mt-[2vw] grid w-[60vw] grid-cols-2 justify-items-center gap-x-[1vw]">
      {(section.id === "hidden"
        ? section.rewards.filter((reward) => reward.image === "Beans")
        : section.rewards
      ).map((reward, index, list) => {
        const aloneOnRow = list.length % 2 === 1 && index === list.length - 1;
        return (
          <RewardCard
            key={reward.id}
            reward={reward}
            className={aloneOnRow ? "col-span-2 justify-self-center" : ""}
          />
        );
      })}
    </div>
  </div>
);

const GiftHuntRewards = ({ pool = "gift", onClose }) => {
  const rewards = REWARDS[pool] || giftHuntRewards;

  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay z-50">
      <div className="overlay-center">
        <div
          className="relative flex w-full flex-col items-center px-[6%] pb-[8vw] pt-[16vw]"
          style={{
            backgroundImage: `url("${rewardBaseBig}")`,
            backgroundSize: "100% 100%",
          }}
        >
          <img
            src={titleReward}
            alt="Reward"
            className="absolute -top-[8vw] h-auto w-[68%]"
          />
          <CrossButton
            onClick={onClose}
            buttonclasses="absolute -top-[4vw] right-[4vw] z-10"
            imgClasses="w-[10vw] h-auto"
          />
          {rewards.sections.map((section, index) => (
            <RewardSection
              key={section.id}
              section={section}
              first={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GiftHuntRewards;
