import React, { useContext, useState } from "react";
import {
  dailyRewardsBase,
  dailyRewardsTitle,
  dailyPotIcon,
  prizeTabSelected,
  prizeTabIdle,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
import { rewardImageError, rewardImages } from "../../../js/helpers";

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

const DailyRewardsSleigh = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const dailyBeansPot = Number(userInfo?.todaySignBeans) || 0;
  const [rank, setRank] = useState(0);
  const reward = REWARDS[rank];

  return (
    <div
      className="relative flex items-center justify-center -mt-2 text-[#a80e0f] f-sourceSerifPro"
      style={{
        backgroundImage: `url("${dailyRewardsBase}")`,
        width: "100%",
        height: "75vw",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={dailyRewardsTitle}
        alt="Daily Rewards Title m-auto"
        className="absolute top-0 w-[60%] h-auto"
      />
      <img
        src={dailyPotIcon}
        alt="Daily Pot Icon"
        className="absolute top-[21vw] left-[19vw] w-[13vw] h-auto"
      />
      <div className="absolute top-[25vw] right-[20vw] text-[3.5vw] font-semibold leading-tight">
        Current Daily Beans Pot <br />{" "}
        <span className="text-[5vw] font-bold">
          {formatBeans(dailyBeansPot)}
        </span>{" "}
        Beans
      </div>
      <div className="absolute top-[40vw] flex w-[75%] items-center justify-between">
        {REWARDS.map((item, index) => (
          <button
            key={item.rank}
            type="button"
            onClick={() => setRank(index)}
            className={`flex items-center justify-center text-[3.5vw] font-bold transition-colors duration-300 ${index === rank ? "text-[#a80e0f]" : "text-[#363535]"}`}
            style={{
              backgroundImage: `url("${index === rank ? prizeTabSelected : prizeTabIdle}")`,
              width: "14vw",
              height: "7vw",
              backgroundSize: "100% 100%",
            }}
          >
            {item.rank}
          </button>
        ))}
      </div>
      <div
        key={rank}
        className="absolute top-[52vw] left-[15vw] flex w-[70%] animate-[fadeIn_0.25s_ease-in-out] items-center justify-center gap-[6vw]"
      >
        <img
          src={rewardImages(FRAME)}
          alt={FRAME}
          className="h-auto w-[16vw]"
          onError={rewardImageError}
        />
        <div className="text-left leading-[1]">
          <p className="text-[2.6vw] font-bold">RANK {rank + 1} REWARD</p>
          <p className="text-[4.6vw] font-bold">
            {reward.share}% <span className="text-[3vw]">of Beans Pot</span>
          </p>
          <p className="text-[2.6vw] f-tangosansitalic">
            {FRAME} x{reward.days}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DailyRewardsSleigh;
