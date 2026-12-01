import React, { useContext } from "react";
import {
  fourthFrame,
  fourthDetail,
  unknownimg,
  beanIcon,
  gemsIcon,
} from "../../../utils/images";
import { talentRankRewards } from "../../../js/data";
import {
  captureImageError,
  dailyRankBeans,
  estRewards,
  goTo,
  userLevelUrl,
  talentLevelUrl,
} from "../../../js/helpers";
import { ApiContext } from "../../api/services";
import EstAmount from "./estAmount";
import { GiftSubTabContext, TabContext } from "../../../tabContext";

const RestRankings = ({
  restRankingsData,
  reward,
  pot,
  dailyBeansPot,
  startRank = 1,
  isUserRankingTab,
  tab,
}) => {
  const { isLive } = useContext(ApiContext);
  const { subTab } = useContext(GiftSubTabContext);
  const levelUrl =
    isUserRankingTab || tab === "sleigh" ? userLevelUrl : talentLevelUrl;
  return (
    <div
      className={`flex flex-col items-center justify-start w-[100%] max-h-[130vw] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
    >
      {restRankingsData?.map((ranking, index) => {
        const level =
          tab === "wishes" && subTab === "button1"
            ? ranking.userLevel
            : ranking.actorLevel;
        const listedRank = Number(ranking?.ranking);
        const place = listedRank > 0 ? listedRank : startRank + index;
        const kind = reward === "gems" ? "gems" : "beans";
        const hasEstimate =
          tab === "sleigh" || reward === "beans" || reward === "gems";
        const inPot = hasEstimate && place >= 1 && place <= 5;
        const amount =
          !hasEstimate || !inPot
            ? null
            : kind === "gems"
              ? (talentRankRewards[place - 1]?.gems ?? null)
              : dailyRankBeans(place, pot ?? dailyBeansPot);
        return (
          <div
            className="relative shrink-0 flex items-center justify-start pl-3 pr-5 text-[#b70e0d]"
            style={{
              backgroundImage: `url("${fourthDetail}")`,
              backgroundSize: "100% 100%",
              width: "100%",
              height: "16vw",
            }}
            key={index}
          >
            <span className="w-[6vw] text-[3vw] font-bold f-sourceSerifPro">
              {ranking?.ranking}
            </span>

            <div
              onClick={() => {
                goTo(isLive, ranking.userId, ranking.userId);
              }}
              className="flex items-center justify-center"
              style={{
                backgroundImage: `url("${fourthFrame}")`,
                backgroundSize: "100% 100%",
                width: "12vw",
                height: "10vw",
              }}
            >
              <img
                onError={captureImageError}
                src={ranking?.portrait || unknownimg}
                alt="ranking.name"
                className="w-[8vw] h-[8vw] rounded-full"
              />
            </div>
            <div
              className={`w-[15vw] flex flex-col items-start justify-start text-left text-[2.2vw] font-bold f-sourceSerifPro leading-none ml-1 gap-0.5`}
            >
              <span className="">{ranking?.nickname?.slice(0, 8)}..</span>
              <img
                className={`${isUserRankingTab || tab === "sleigh" ? "w-[11vw] h-auto" : "w-[7vw] h-auto"}`}
                src={levelUrl + level + ".png"}
                alt=""
              />
              {/* {tab === "sleigh" && (
                <span className="">
                  {Number(ranking?.userScore || 0).toLocaleString("en-US")} m
                </span>
              )} */}
            </div>
            {tab !== "sleigh" && (
              <div className="w-[20vw] text-[2vw] text-center font-bold f-sourceSerifPro flex items-center justify-start gap-1">
                {Number(ranking?.userScore || 0).toLocaleString("en-US")}
                <img
                  src={isUserRankingTab ? beanIcon : gemsIcon}
                  alt=""
                  className="h-[3.4vw] w-[3.4vw] object-contain bg-[#ba6f36] rounded-full"
                />
              </div>
            )}
            {tab === "sleigh" && (
              <span className="mt-1 text-[2.5vw] text-center font-bold f-sourceSerifPro">
                {Number(ranking?.userScore || 0).toLocaleString("en-US")} m
              </span>
            )}
            {(!hasEstimate || inPot) && (
              <>
                <div className="absolute right-[5vw] top-[7vw] flex flex-col items-start justify-start leading-[0.7]">
                  {tab === "sleigh" && (
                    <span className="text-[1.6vw] font-normal f-tangosansitalic">
                      Est. Reward
                    </span>
                  )}
                  <span className="text-[2.4vw] font-bold f-sourceSerifPro">
                    {hasEstimate ? (
                      <EstAmount kind={kind} amount={amount} tab={tab} />
                    ) : (
                      `${estRewards(index + 1, 1000)} m`
                    )}
                  </span>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RestRankings;
