import { useState } from "react";
import {
  userRankRewardsTitle,
  rankRewardsBase,
  rankInnerBox,
  wishesCountBg,
  gemsIcon,
  infoTextBase,
  beanBag,
  titleTalentRankRewards,
  talentRankRewardsBase,
  beanIcon,
} from "../../../utils/images";
import {
  talentRankItems,
  talentRankRewards,
  userRankItems,
  userRankRewards,
} from "../../../js/data";
import {
  formatDaysLabel,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import RankButtons from "./rankButtons";

const RankingRewards = ({ board = "user", overallPot = 0 }) => {
  const isTalent = board === "talent";
  const [selectedRank, setSelectedRank] = useState("1st");
  const rewards = isTalent ? talentRankRewards : userRankRewards;
  const items = isTalent ? talentRankItems : userRankItems;
  const rankReward = rewards.find((reward) => reward.rank === selectedRank);
  const currencyIcon = isTalent ? gemsIcon : beanBag;
  const currencyText = isTalent
    ? `${Number(rankReward?.gems || 0).toLocaleString("en-US")}`
    : `${rankReward?.share}% of Beans Pot`;

  return (
    <div
      className="flex flex-col items-center justify-center m-auto relative"
      style={{
        backgroundImage: `url("${isTalent ? talentRankRewardsBase : rankRewardsBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: `${isTalent ? "75vw" : "85vw"}`,
      }}
    >
      <img
        src={isTalent ? titleTalentRankRewards : userRankRewardsTitle}
        alt="userRankRewardsTitle"
        className={`${isTalent ? "w-[70%]" : "w-[60%]"} h-auto absolute -top-3 m-auto`}
      />
      {!isTalent ? (
        <>
          <img
            src={beanBag}
            alt=""
            className="absolute top-[17vw] left-[19vw] w-[15vw] h-auto object-contain"
          />
          <div className="flex flex-col items-center justify-center absolute top-[24vw] right-[19vw] text-[#b70e0d] f-sourceSerifPro leading-[1]">
            <span className="text-[3.5vw]">Current Overall Beans Pot</span>
            <span className="text-[4vw] flex items-center justify-center gap-[0.5vw]">
              {Number(overallPot || 0).toLocaleString("en-US")}{" "}
              <img src={beanIcon} alt="" className="w-[6vw] h-auto" />
            </span>
          </div>
        </>
      ) : null}
      <RankButtons
        selectedRank={selectedRank}
        handleSelectRank={setSelectedRank}
        isTalent={isTalent}
      />
      {rankReward ? (
        <div
          className={`flex flex-col items-center justify-center absolute top-[25vw] w-[70%] h-[32vw] m-auto left-0 right-0 ${isTalent ? "bottom-[2vw]" : "bottom-[-12vw]"}`}
        >
          <div
            className="flex items-center justify-center pt-2 -mt-2 gap-[0.5vw]"
            style={{
              backgroundImage: `url("${infoTextBase}")`,
              backgroundSize: "100% 100%",
              width: "85%",
              height: "16vw",
            }}
          >
            <span className="text-[4vw] f-sourceSerifPro text-[#b70e0d]">
              {currencyText}
            </span>
            <img src={currencyIcon} alt="" className="w-[10vw] h-auto" />
          </div>
          <div className="flex items-center justify-center">
            {items.map((name) => (
              <div
                className="flex items-center justify-center px-[2vw]"
                key={name}
                style={{
                  backgroundImage: `url("${rankInnerBox}")`,
                  backgroundSize: "100% 100%",
                  width: "32vw",
                  height: "16vw",
                }}
              >
                <img
                  src={rewardImages(name)}
                  alt={name}
                  className="w-[10vw] h-auto"
                  onError={rewardImageError}
                />
                <div className="flex flex-col items-center justify-center leading-[0.5]">
                  <div
                    style={{
                      backgroundImage: `url("${wishesCountBg}")`,
                      backgroundSize: "100% 100%",
                      width: "22vw",
                      height: "11vw",
                    }}
                    className="px-2 text-[1.7vw] f-sourceSerifPro text-center text-[#f7e2bf] leading-[1] flex items-center justify-center"
                  >
                    {name}
                  </div>
                  <span className="text-[2vw] f-tangosansbold text-center text-[#b70e0d]">
                    {formatDaysLabel(rankReward.days)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default RankingRewards;
