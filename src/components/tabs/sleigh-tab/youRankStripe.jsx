import React, { useContext } from "react";
import {
  myRankTag,
  myRankBar,
  fourthFrame,
  unknownimg,
} from "../../../utils/images";
import { talentRankRewards } from "../../../js/data";
import { dailyRankBeans, goTo } from "../../../js/helpers";
import EstAmount from "../../common/rankings/estAmount";
import { TabContext } from "../../../tabContext";
import { ApiContext } from "../../api/services";

const YouRankStripe = ({
  myRank,
  myRankIndex = -1,
  reward,
  pot,
  dailyBeansPot,
  level,
  levelUrl,
  estLabel = "Est. Reward",
}) => {
  const { tab } = useContext(TabContext);
  const { isLive, userId } = useContext(ApiContext) || {};
  const targetUserId = myRank?.userId ?? userId;
  const listedRank = Number(myRank?.ranking);
  const place =
    listedRank > 0 ? listedRank : myRankIndex >= 0 ? myRankIndex + 1 : 0;
  const hasEstimate =
    tab === "sleigh" || reward === "beans" || reward === "gems";
  const inPot = hasEstimate && place >= 1 && place <= 5;
  const kind = reward === "gems" ? "gems" : "beans";
  const amount = !inPot
    ? null
    : kind === "gems"
      ? (talentRankRewards[place - 1]?.gems ?? null)
      : dailyRankBeans(place, pot ?? dailyBeansPot);
  const inList = Boolean(myRank) || myRankIndex >= 0;
  if (!inList) return null;

  return (
    <div
      className="relative flex items-center justify-start pl-6 pr-5 text-[#f9d8b5]"
      style={{
        backgroundImage: `url("${myRankBar}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "16vw",
      }}
    >
      <img
        src={myRankTag}
        alt="myRankTag"
        className="w-[25vw] h-[7vw] absolute -top-1 left-0 right-0 m-auto"
      />

      <div
        onClick={() => {
          goTo(isLive, targetUserId, targetUserId);
        }}
        className="flex items-center justify-center ml-3"
        style={{
          backgroundImage: `url("${fourthFrame}")`,
          backgroundSize: "100% 100%",
          width: "13vw",
          height: "11.5vw",
        }}
      >
        <img
          src={myRank?.portrait || unknownimg}
          alt="ranking.name"
          className="w-[9vw] h-[9vw] rounded-full"
        />
      </div>
      <div
        className={`flex items-start justify-start text-left text-[3.5vw] font-bold f-sourceSerifPro leading-none ml-1 mt-1 gap-0.5`}
      >
        <span className="">#{place > 0 ? place : ""} . You</span>
        <img
          className={`w-[10vw] h-[3.5vw]`}
          src={levelUrl + level + ".png"}
          alt=""
        />
      </div>
      {(!hasEstimate || inPot) && (
        <div className="absolute right-5 flex flex-col items-start justify-start leading-[1]">
          <span className="text-[2vw] font-normal f-tangosansitalic">
            {estLabel}
          </span>
          <span className="text-[2.2vw] font-bold f-sourceSerifPro">
            {hasEstimate ? (
              <EstAmount amount={amount} showBeanIcon={tab === "sleigh"} />
            ) : (
              `${myRank?.userScore ?? ""} m`
            )}
          </span>
        </div>
      )}
    </div>
  );
};

export default YouRankStripe;
