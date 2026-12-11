import React, { useContext, useState } from "react";
import {
  rankRewardsBase,
  rankRewardBase,
  dailyRewardsTitle,
  dailyPotIcon,
  rankInnerBox,
  wishesCountBg,
  beanBag,
  beanIcon,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
import {
  CurvedText,
  formatDaysLabel,
  getDailyPot,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import RankButtons from "../rankings-tab/rankButtons";

const FRAME = "New Year Champion frame";

const REWARDS = [
  { rank: "1st", share: 50, days: 5 },
  { rank: "2nd", share: 25, days: 4 },
  { rank: "3rd", share: 15, days: 3 },
  { rank: "4th", share: 7, days: 2 },
  { rank: "5th", share: 3, days: 1 },
];

const formatBeans = (value) =>
  Math.floor(Number(value) || 0).toLocaleString("en-US");

const RewardCard = ({ icon, label, detail, onError }) => (
  <div
    className="flex items-center justify-center px-[2vw]"
    style={{
      backgroundImage: `url("${rankInnerBox}")`,
      backgroundSize: "100% 100%",
      width: "48%",
      height: "20vw",
    }}
  >
    <img src={icon} alt="" className="h-auto w-[11vw]" onError={onError} />
    <div className="flex flex-col items-center justify-center leading-[0.5]">
      <div
        className="flex items-center justify-center px-2 text-center text-[1.8vw] leading-[1] text-[#f7e2bf] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${wishesCountBg}")`,
          backgroundSize: "100% 100%",
          width: "22vw",
          height: "12vw",
        }}
      >
        {label}
      </div>
      {detail ? (
        <span className="text-center text-[2vw] text-[#b70e0d] f-tangosansbold">
          {detail}
        </span>
      ) : null}
    </div>
  </div>
);

const DailyRewardsSleigh = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const dailyBeansPot = getDailyPot(userInfo?.dailyPots);
  const [selectedRank, setSelectedRank] = useState("1st");
  const reward = REWARDS.find((item) => item.rank === selectedRank);
  const rankNumber =
    REWARDS.findIndex((item) => item.rank === selectedRank) + 1;
  const rankLabel = `Rank ${rankNumber} reward`;

  return (
    <div
      className="relative m-auto -mt-2 flex flex-col items-center justify-center f-sourceSerifPro "
      style={{
        backgroundImage: `url("${rankRewardsBase}")`,
        width: "100%",
        height: "80vw",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={dailyRewardsTitle}
        alt="Daily Rewards Title"
        className="absolute -top-3 m-auto h-auto w-[60%]"
      />
      <img
        src={beanBag}
        alt=""
        className="absolute left-[20vw] top-[17vw] h-auto w-[13vw] object-contain"
      />
      <div className="absolute right-[21vw] top-[22vw] flex flex-col items-center justify-center leading-[1] text-[#b70e0d] f-sourceSerifPro">
        <span className="text-[3.5vw]">Current Daily Beans Pot</span>
        <span className="text-[4vw] flex items-center justify-center gap-[0.5vw]">
          {formatBeans(dailyBeansPot)}{" "}
          <img src={beanIcon} alt="" className="w-[6vw] h-auto" />
        </span>
      </div>
      <RankButtons
        selectedRank={selectedRank}
        handleSelectRank={setSelectedRank}
      />
      {reward ? (
        <>
          <div className="absolute bottom-[6vw] left-0 right-0 top-[42vw] m-auto flex h-[28vw] w-[74%] items-center justify-center gap-[1vw]">
            <div
              className="absolute -top-[3vw] left-1/2 right-1/2 -translate-x-1/2 z-10 flex h-[10vw] w-[40%] items-center justify-center pb-[1vw]"
              style={{
                backgroundImage: `url("${rankRewardBase}")`,
                backgroundSize: "100% 100%",
              }}
            >
              <CurvedText
                id={`curve-rank-reward-${rankNumber}`}
                text={rankLabel}
                color="#fae6c2"
                fontSize="28"
                curve={18}
                className="h-auto w-[90%]"
              />
            </div>
            <RewardCard
              icon={beanBag}
              label={`${reward.share}% of Beans Pot`}
            />
            <RewardCard
              icon={rewardImages(FRAME)}
              label={FRAME}
              detail={formatDaysLabel(reward.days)}
              onError={rewardImageError}
            />
          </div>
        </>
      ) : null}
    </div>
  );
};

export default DailyRewardsSleigh;
