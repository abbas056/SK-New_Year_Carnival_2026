import React, { useContext, useState } from "react";
import {
  rankLeaderboardBase,
  userLeaderboardTitle,
  titleTalentRankLeaderboard,
  rankTopTextBase,
  infoTextBase,
  seeMoreButton,
} from "../../../utils/images";
import RestRankings from "../../common/rankings/RestRankings";
import NoDataFound from "../../common/noDataFound";
import YouRankStripe from "../sleigh-tab/youRankStripe";
import { ApiContext } from "../../api/services";
import FullRankingPopup from "../../common/rankings/FullRankingPopup";
import { talentLevelUrl, userLevelUrl } from "../../../js/helpers";

const RankingsLeaderboard = ({
  rankingsData,
  reward = "beans",
  overallPot = 0,
  isUserRankingTab,
}) => {
  const isTalent = reward === "gems";
  const { userInfo } = useContext(ApiContext);
  const myUserId = userInfo?.userId;
  const [showMoreBtn, setShowMoreBtn] = useState(false);
  const myRank = rankingsData?.list?.find(
    (ranking) => Number(myUserId) === Number(ranking.userId),
  );
  const myRankIndex = rankingsData?.list?.findIndex(
    (ranking) => Number(myUserId) === Number(ranking.userId),
  );
  return (
    <div className="flex flex-col items-center justify-center">
      <img
        src={
          isUserRankingTab ? userLeaderboardTitle : titleTalentRankLeaderboard
        }
        alt={
          isUserRankingTab
            ? "user leaderboard title"
            : "talent leaderboard title"
        }
        className="w-[90%] h-[35vw] m-auto  relative z-10"
      />
      <div
        className="flex items-center justify-start -mt-[7vw] relative flex-col pt-10 pb-[18vw]"
        style={{
          backgroundImage: `url("${rankLeaderboardBase}")`,
          backgroundSize: "100% 100%",
          width: "100%",
          height: "auto",
        }}
      >
        <div
          className="flex items-center justify-around text-[2vw] f-sourceSerifPro text-[#b70e0d] pt-1"
          style={{
            backgroundImage: `url("${rankTopTextBase}")`,
            backgroundSize: "100% 100%",
            width: "80%",
            height: "5vw",
          }}
        >
          <span>#</span>
          <span>{isUserRankingTab ? "User" : "Talent"}</span>
          <span>{isTalent ? "Gems" : "Beans"}</span>
          <span>Est. reward </span>
        </div>
        {rankingsData?.count === 0 ? (
          <NoDataFound
            className="w-[100%] h-[20vw] text-center text-[4vw] font-bold f-sourceSerifPro text-[#b70e0d]"
            text="No data found"
          />
        ) : (
          <>
            <div className="w-[80%] flex flex-col items-start justify-start h-auto overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <RestRankings
                restRankingsData={rankingsData?.list?.slice(0, 5)}
                reward={reward}
                pot={overallPot}
                isUserRankingTab={isUserRankingTab}
              />
              {myRank && (
                <YouRankStripe
                  myRank={myRank}
                  myRankIndex={myRankIndex}
                  reward={reward}
                  pot={overallPot}
                  level={
                    isUserRankingTab
                      ? rankingsData?.list[myRankIndex]?.userLevel
                      : rankingsData?.list[myRankIndex]?.actorLevel
                  }
                  levelUrl={isUserRankingTab ? userLevelUrl : talentLevelUrl}
                />
              )}
            </div>
          </>
        )}
        {(rankingsData?.count ?? 0) > 5 && (
          <button
            type="button"
            onClick={() => setShowMoreBtn(true)}
            className="h-[8vw] w-[22vw]"
          >
            <img
              src={seeMoreButton}
              alt="see more button"
              className="h-full w-full"
            />
          </button>
        )}

        <div
          style={{
            backgroundImage: `url("${infoTextBase}")`,
            backgroundSize: "100% 100%",
            width: "50%",
            height: "14vw",
          }}
          className="flex items-center justify-center text-[2.4vw] f-tangosansitalic font-normal text-[#b70e0d] pt-1 -mt-1"
        >
          {isTalent
            ? "Ranked by event gift Gems received"
            : "Ranked by event gift Beans sent"}
        </div>
      </div>
      {showMoreBtn && (
        <FullRankingPopup
          myUserId={myUserId}
          onClose={() => setShowMoreBtn(false)}
          sleightRankingsData={rankingsData}
          reward={reward}
          pot={overallPot}
          isUserRankingTab={isUserRankingTab}
        />
      )}
    </div>
  );
};

export default RankingsLeaderboard;
