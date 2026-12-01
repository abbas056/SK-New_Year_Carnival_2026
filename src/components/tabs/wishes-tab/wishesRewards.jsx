import { useEffect, useState } from "react";
import wishesRewardPopup from "../../../js/wishesRewards.json";
import {
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import ContinueBtn from "../../common/continueBtn";
import CrossButton from "../../common/crossButton";
import LevelButtons from "./levelButtons";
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
  tableBase,
  rewardCloudsBase,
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

const RewardCard = ({ reward, placement = "" }) => (
  <div
    className={`relative col-span-2 ${placement}`}
    style={{ width: "23vw", aspectRatio: "130 / 130" }}
  >
    <div
      className="absolute inset-0 flex flex-col items-center justify-center px-[1vw] pb-[2vw] pt-[3vw]"
      style={{
        backgroundImage: `url("${checkinBottomBoxBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "24vw",
      }}
    >
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <RewardImg
          name={reward.image}
          className="h-[10vw] w-auto object-contain"
        />
      </div>
      <div
        className="flex h-[9vw] w-[100%] shrink-0 items-center justify-center px-[3vw] py-[1vw] text-center text-[1.5vw] leading-[1] text-[#f7e1be] f-sourceSerifPro -mb-0.5"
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
    className={`flex items-center justify-center px-[3vw] pb-[1vw] pt-[1vw] text-center text-[3.3vw] leading-[1.05] text-[#fdeac6] f-sourceSerifPro ${className}`}
    style={{
      backgroundImage: `url("${redPillBase}")`,
      backgroundSize: "100% 100%",
      width: "70%",
      height: "14vw",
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
  <div className="flex w-full flex-col items-center justify-center">
    <div className="relative mt-[2vw] flex flex-col w-[86%] items-center justify-center">
      <div
        className="flex flex-col items-center pt-[2vw] pb-[2vw]"
        style={{
          backgroundImage: `url("${innerBoxMedium}")`,
          backgroundSize: "100% 100%",
          width: "90%",
          height: "18vw",
        }}
      >
        <SectionHeading title={section.title} className="w-[94%]" />
        <span className="text-[2.8vw] text-[#ae201f] f-tangosansitalic">
          {section.pill} {section.caption}
        </span>

        {/* {section.caption ? (
          <p className="flex items-center justify-center pb-2 pl-4 pr-4 pt-2 text-center text-[2vw] leading-[1] text-[#b70e0d] f-tangosansitalic">
            {section.caption}
          </p>
        ) : null} */}
      </div>
    </div>
    <div className="mt-[1.6vw] grid w-[70vw] grid-cols-6 justify-items-center gap-y-[2.6vw] pb-[1.6vw]">
      {section.rewards.map((reward, index) => {
        const count = section.rewards.length;
        const remainder = count % 3;
        const placement =
          remainder === 1 && index === count - 1
            ? "col-start-3"
            : remainder === 2 && index === count - 2
              ? "col-start-2"
              : "";
        return (
          <RewardCard key={reward.id} reward={reward} placement={placement} />
        );
      })}
    </div>
  </div>
);

const BeanBagSection = ({ table }) => (
  <div className="mt-[1vw] flex w-full flex-col items-center">
    <div
      className="flex items-center justify-center px-[3vw] pb-[1vw] pt-[1vw] text-center text-[2.2vw] leading-[1] text-[#b70e0d] f-tangosansitalic"
      style={{
        backgroundImage: `url("${rewardCaptionBase}")`,
        backgroundSize: "100% 100%",
        width: "40%",
        height: "8vw",
      }}
    >
      {table.title}
    </div>
    <div
      className="mt-[2vw] grid w-[82%] grid-cols-3 text-center text-[2.3vw] leading-[1.05] text-white f-sourceSerifPro"
      style={{
        backgroundImage: `url("${tableBase}")`,
        backgroundSize: "100% 100%",
        height: "48vw",
        gridTemplateRows: "repeat(5, minmax(0, 1fr))",
      }}
    >
      {table.columns.map((column) => (
        <div
          key={column}
          className="flex items-center justify-center px-[1.2vw]"
        >
          {column}
        </div>
      ))}
      {table.rows.flatMap((row) => [
        <div
          key={`${row.wishes}-wishes`}
          className="flex items-center justify-center"
        >
          {row.wishes}
        </div>,
        <div
          key={`${row.wishes}-beans`}
          className="flex items-center justify-center"
        >
          {row.beans}
        </div>,
        <div
          key={`${row.wishes}-shares`}
          className="flex items-center justify-center"
        >
          {row.shares}
        </div>,
      ])}
    </div>
    <p
      className="mt-[1vw] flex items-center justify-center px-[6vw] py-[1.6vw] pt-[3vw] text-center text-[2vw] leading-[1] text-[#b70e0d] f-tangosansitalic"
      style={{
        backgroundImage: `url("${rewardCloudsBase}")`,
        backgroundSize: "100% 100%",
        width: "70%",
        minHeight: "13vw",
      }}
    >
      {table.caption}
    </p>
  </div>
);

const WishesRewards = ({ onClose }) => {
  const [levelId, setLevelId] = useState(wishesRewardPopup.levels[0].id);
  const section =
    wishesRewardPopup.levels.find((level) => level.id === levelId) ||
    wishesRewardPopup.levels[0];

  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay z-50 flex items-start justify-center overflow-y-auto py-[12vw]">
      <div
        className="relative flex w-full flex-col items-center px-[8%] pb-[10vw] pt-[15vw]"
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
        <LevelButtons
          activeLevel={levelId}
          onSelect={setLevelId}
          width={80}
          className="relative z-10 m-auto flex items-center justify-center px-[4vw] pt-[2vw]"
        />
        <RewardSection section={section} />
        <BeanBagSection table={wishesRewardPopup.beanBags} />
        <ContinueBtn onClick={onClose} />
      </div>
    </div>
  );
};

export default WishesRewards;
