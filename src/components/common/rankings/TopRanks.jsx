import React, { useContext } from "react";
import {
  firstFrame,
  firstDetail,
  secondFrame,
  secondDetail,
  thirdFrame,
  thirdDetail,
  unknownimg,
} from "../../../utils/images";
import { dailyRankBeans, goTo, userLevelUrl } from "../../../js/helpers";
import { ApiContext } from "../../api/services";
import EstAmount from "./estAmount";
const TopRanks = ({ topRanksData, dailyBeansPot }) => {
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

  const RanksBox = ({ ranksData, myScore, dailyBeansPot }) => {
    return (
      <div
        className={`relative flex flex-col items-center justify-center f-sourceSerifPro ${ranksData.index === 1 ? "w-[28vw]" : "w-[25vw]"} h-auto f-tangosans text-[#b70e0d] ${ranksData.index === 1 ? "order-2" : ranksData.index === 2 ? "order-1" : "order-3"}`}
      >
        <div>
          <img
            onClick={() => {
              goTo(isLive, ranksData.userId, ranksData.userId);
            }}
            className=" w-[15vw] h-[15vw] -mb-6"
            src={
              ranksData.index === 1
                ? firstFrame
                : ranksData.index === 2
                  ? secondFrame
                  : thirdFrame
            }
            alt="frame"
          />
          <img
            className="w-[8vw] h-[8vw] z-10 absolute top-[5.5vw] left-0 right-0 m-auto rounded-full"
            src={ranksData.profilePicture || unknownimg}
            alt="profilePicture"
          />
        </div>
        <div
          className="text-center text-[2.5vw] font-bold f-sansSerifPro flex flex-col items-center justify-center pt-12 leading-[1.4]"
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

          <span className="">{myScore} m</span>
          <div className="flex flex-col items-center justify-center leading-[1]">
            <span className="f-tangosansitalic font-normal text-[1.8vw]">
              Est. Reward:{" "}
            </span>
            <span className="text-[2.4vw]">
              <EstAmount
                amount={dailyRankBeans(ranksData.index, dailyBeansPot)}
                showBeanIcon
                showbgColor
              />
            </span>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="flex flex-row items-end justify-center w-[100%] h-auto -mt-3">
      {ranksData?.map((rank) => (
        <RanksBox
          key={rank.index}
          ranksData={rank}
          myScore={rank?.userScore}
          dailyBeansPot={dailyBeansPot}
        />
      ))}
    </div>
  );
};
export default TopRanks;
