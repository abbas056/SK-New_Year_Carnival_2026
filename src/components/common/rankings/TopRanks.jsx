import React, { useContext } from "react";
import {
  firstFrame,
  firstDetail,
  secondFrame,
  secondDetail,
  thirdFrame,
  thirdDetail,
  unknownimg,
  distanceIcon,
} from "../../../utils/images";
import { dailyRankBeans, goTo, userLevelUrl } from "../../../js/helpers";
import { ApiContext } from "../../api/services";
import EstAmount from "./estAmount";
const TopRanks = ({
  topRanksData,
  dailyBeansPot,
  estLabel = "Est. Reward",
}) => {
  const { isLive } = useContext(ApiContext);
  const topRanks = topRanksData?.list?.slice(0, 3);
  const ranksData = topRanks?.map((rank, index) => ({
    index: index + 1,
    userId: rank.userId,
    name: rank.nickname,
    userScore: rank.userScore,
    profilePicture: rank.portrait,
    actorLevel: rank.actorLevel,
    userLevel: rank.userLevel,
  }));

  const RanksBox = ({ ranksData, myScore, dailyBeansPot, estLabel }) => {
    return (
      <div
        className={`relative flex flex-col items-center justify-center f-sourceSerifPro ${ranksData.index === 1 ? "w-[28vw]" : "w-[25vw]"} h-auto f-tangosans text-[#b70e0d] ${ranksData.index === 1 ? "order-2" : ranksData.index === 2 ? "order-1" : "order-3"}`}
      >
        <div className="relative z-[1] h-0 w-full">
          <img
            className="absolute -top-[6vw] left-1 right-0 m-auto w-[11vw] h-auto rounded-full"
            src={ranksData.profilePicture || unknownimg}
            alt="profilePicture"
          />
          <img
            onClick={() => {
              goTo(isLive, ranksData.userId, ranksData.userId);
            }}
            className="absolute -top-[10vw] left-1 right-0 m-auto w-[15vw] h-[15vw]"
            src={
              ranksData.index === 1
                ? firstFrame
                : ranksData.index === 2
                  ? secondFrame
                  : thirdFrame
            }
            alt="frame"
          />
        </div>
        <div
          className="relative z-10 text-center text-[2.5vw] font-bold f-sansSerifPro flex flex-col items-center justify-center pt-12 leading-[1.4]"
          style={{
            backgroundImage: `url("${ranksData.index === 1 ? firstDetail : ranksData.index === 2 ? secondDetail : thirdDetail}")`,
            width: "100%",
            height: ranksData.index === 1 ? "37vw" : "35vw",
            backgroundSize: "100% 100%",
          }}
        >
          <span className="">{ranksData.name?.slice(0, 8)}..</span>
          <img
            className="w-[10vw] h-[3vw]"
            src={userLevelUrl + ranksData.userLevel + ".png"}
            alt=""
          />

          <span className="inline-flex items-center justify-center gap-[0.3vw]">
            {Number(myScore || 0).toLocaleString("en-US")} m
            <img
              src={distanceIcon}
              alt=""
              className="h-auto w-[3.4vw] object-contain"
            />
          </span>
          <div className="flex flex-col items-center justify-center leading-[1]">
            <span className="f-tangosansitalic font-normal text-[1.8vw]">
              {estLabel}:{" "}
            </span>
            <span className="text-[2.4vw]">
              <EstAmount
                amount={dailyRankBeans(ranksData.index, dailyBeansPot)}
                kind="beans"
              />
            </span>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="flex flex-row items-end justify-center w-[100%] h-auto mt-[6vw]">
      {ranksData?.map((rank) => (
        <RanksBox
          key={rank.index}
          ranksData={rank}
          myScore={rank?.userScore}
          dailyBeansPot={dailyBeansPot}
          estLabel={estLabel}
        />
      ))}
    </div>
  );
};
export default TopRanks;
