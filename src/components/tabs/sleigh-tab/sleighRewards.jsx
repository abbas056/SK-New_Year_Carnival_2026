import { useEffect } from "react";
import sleighRewardPopup from "../../../js/sleighRewards.json";
import {
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import ContinueBtn from "../../common/continueBtn";
import CrossButton from "../../common/crossButton";
import {
  rewardBaseBig,
  checkinBottomBoxBase,
  titleReward,
  redPillBase,
  smallRedPillBase,
  rewardHeadingBase,
  innerBoxMedium,
  beanBag,
  rewardCaptionBase,
} from "../../../utils/images";

const rewardSrc = (name) => (name === "Beans" ? beanBag : rewardImages(name));

const RewardImg = ({ name, className }) => (
  <img
    src={rewardSrc(name)}
    alt=""
    className={className}
    onError={rewardImageError}
  />
);

const RewardCard = ({ reward, centered }) => (
  <div
    className={`relative ${centered ? "col-span-2 justify-self-center" : ""}`}
    style={{ width: "30vw", aspectRatio: "171 / 130" }}
  >
    <div
      className="absolute inset-0 flex flex-col items-center justify-end px-[1vw] pb-[3vw] pt-[3vw]"
      style={{
        backgroundImage: `url("${checkinBottomBoxBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "26vw",
      }}
    >
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <RewardImg
          name={reward.image}
          className="h-[12vw] w-auto object-contain"
        />
      </div>
      <div
        className="flex h-[11vw] w-[95%] shrink-0 items-center justify-center px-[4vw] py-[0.4vw] text-center text-[2vw] leading-[1] text-[#f7e1be] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${smallRedPillBase}")`,
          backgroundSize: "100% 100%",
        }}
      >
        {reward.name || reward.pill}
      </div>
      {reward.name ? (
        <div className="flex shrink-0 items-center justify-center px-[1vw] text-center text-[2vw] leading-none text-[#9a1a12] f-tangosansitalic">
          {reward.pill}
        </div>
      ) : null}
    </div>
  </div>
);

const SectionHeading = ({ title, className = "" }) => (
  <div
    className={`flex items-center justify-center px-[3vw] pb-[0.4vw] pt-[1.6vw] text-center text-[3.3vw] leading-[1.05] text-[#b70e0d] f-sourceSerifPro ${className}`}
    style={{
      backgroundImage: `url("${rewardHeadingBase}")`,
      backgroundSize: "100% 100%",
      width: "70%",
      height: "12vw",
    }}
  >
    {title}
  </div>
);

const RedPill = ({ children, className = "" }) => (
  <div
    className={`flex items-center justify-center px-[2vw] text-center leading-none text-[#f7e1be] f-sourceSerifPro text-[2.8vw] -mb-2 ${className}`}
    style={{
      backgroundImage: `url("${redPillBase}")`,
      backgroundSize: "100% 100%",
      width: "70%",
      height: "15vw",
    }}
  >
    {children}
  </div>
);

const RewardSection = ({ section }) => (
  <div className="mt-[3vw] flex w-full flex-col items-center justify-center">
    <div className="relative mt-[5vw] w-[86%] flex items-center justify-center">
      <SectionHeading
        title={section.title}
        className="absolute left-1/2 top-0 z-[1] w-[94%] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        className="flex flex-col items-center pb-[1vw] pt-[4vw]"
        style={{
          backgroundImage: `url("${innerBoxMedium}")`,
          backgroundSize: "100% 100%",
          width: "90%",
          height: "26vw",
        }}
      >
        <RedPill className="h-[6.6vw] w-[82%] text-[2.2vw]">
          {section.pill}
        </RedPill>
        {section.caption ? (
          <p
            className="text-center text-[2vw] leading-[1] text-[#b70e0d] f-tangosansitalic flex items-center justify-center pt-2 pb-2 pl-4 pr-4"
            style={{
              backgroundImage: `url("${rewardCaptionBase}")`,
              backgroundSize: "100% 100%",
              width: "60%",
              height: "10vw",
            }}
          >
            {section.caption}
          </p>
        ) : null}
      </div>
    </div>
    <div className="mt-[1.6vw] grid w-[60vw] grid-cols-2 justify-items-center gap-x-[5vw] gap-y-[3.6vw] pb-[1.6vw]">
      {section.rewards.map((reward, index) => (
        <RewardCard
          key={reward.id}
          reward={reward}
          centered={
            section.rewards.length % 2 === 1 &&
            index === section.rewards.length - 1
          }
        />
      ))}
    </div>
  </div>
);

const SleighRewards = ({ onClose }) => {
  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay z-50 flex items-start justify-center overflow-y-auto py-[12vw]">
      <div
        className="relative flex w-full flex-col items-center px-[8%] pb-[18vw] pt-[18vw]"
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
        {sleighRewardPopup.sections.map((section) => (
          <RewardSection key={section.id} section={section} />
        ))}
        <div className="mt-[2vw]">
          <ContinueBtn onClick={onClose} />
        </div>
      </div>
    </div>
  );
};

export default SleighRewards;
