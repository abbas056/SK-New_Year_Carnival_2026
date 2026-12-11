import React, { useContext } from "react";
import {
  myRankTag,
  myRankBar,
  fourthFrame,
  unknownimg,
  beanIcon,
  gemsIcon,
  distanceIcon,
} from "../../../utils/images";
import { goTo } from "../../../js/helpers";
import { TabContext } from "../../../tabContext";
import { ApiContext } from "../../api/services";

const YouRankStripe = ({
  myRank,
  myRankIndex = -1,
  reward,
  level,
  levelUrl,
}) => {
  const { tab } = useContext(TabContext);
  const { isLive, userId } = useContext(ApiContext) || {};
  const targetUserId = myRank?.userId ?? userId;
  const listedRank = Number(myRank?.ranking);
  const place =
    listedRank > 0 ? listedRank : myRankIndex >= 0 ? myRankIndex + 1 : 0;
  const hasEstimate = reward === "beans" || reward === "gems";
  const kind = reward === "gems" ? "gems" : "beans";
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
      {tab === "sleigh" && (
        <>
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
          </div>{" "}
        </>
      )}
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
      <div className="absolute right-5 flex items-center justify-start gap-[0.3vw] leading-[1]">
        <span className="text-[2.2vw] font-bold f-sourceSerifPro">
          {hasEstimate
            ? Number(myRank?.userScore || 0).toLocaleString("en-US")
            : `${Number(myRank?.userScore || 0).toLocaleString("en-US")} m`}
        </span>
        {hasEstimate ? (
          <span
            className={
              kind === "gems"
                ? "inline-flex rounded-full bg-[#fdd6b7] p-0.5"
                : "inline-flex"
            }
          >
            <img
              src={kind === "gems" ? gemsIcon : beanIcon}
              alt=""
              className="h-auto w-[3.4vw] object-contain"
            />
          </span>
        ) : (
          <img
            src={distanceIcon}
            alt=""
            className="h-auto w-[3.4vw] object-contain"
          />
        )}
      </div>
    </div>
  );
};

export default YouRankStripe;
