import { useEffect } from "react";
import { overFlowAuto, overFlowHidden } from "../../../js/helpers";
import {
  leaderboardBg,
  leaderboardTitle,
  userLeaderboardTitle,
  titleTalentRankLeaderboard,
  rankTopTextBase,
} from "../../../utils/images";
import CrossButton from "../crossButton";
import RestRankings from "./RestRankings";
import NoDataFound from "./../noDataFound";

const FullRankingPopup = ({
  onClose,
  sleightRankingsData,
  tab,
  reward,
  pot,
  dailyBeansPot,
  isUserRankingTab,
  estLabel = "Est. Reward",
}) => {
  const list = sleightRankingsData?.list || [];
  const titleSrc =
    tab === "sleigh"
      ? leaderboardTitle
      : isUserRankingTab
        ? userLeaderboardTitle
        : titleTalentRankLeaderboard;
  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay z-50 animate-[fadeIn_0.25s_ease-in-out]">
      <div className="overlay-center">
        <div
          className="relative flex items-center justify-start flex-col pt-[14vw] pb-[10vw]"
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundImage: `url("${leaderboardBg}")`,
            backgroundSize: "100% 100%",
            width: "100%",
            height: "auto",
          }}
        >
          <img
            src={titleSrc}
            alt="leaderboard-title"
            className="w-[70%] h-auto absolute -top-[15vw]"
          />
          <div
            className="flex items-center justify-around text-[2vw] f-sourceSerifPro text-[#b70e0d] pt-1"
            style={{
              backgroundImage: `url("${rankTopTextBase}")`,
              backgroundSize: "100% 100%",
              width: "70%",
              height: "5vw",
            }}
          >
            <span>#</span>
            <span>
              {tab === "sleigh" ? "User" : isUserRankingTab ? "User" : "Talent"}
            </span>
            <span>
              {reward === "gems"
                ? "Gems"
                : tab === "sleigh"
                  ? "Distance"
                  : "Beans"}
            </span>
            <span>{estLabel}</span>
          </div>
          {sleightRankingsData?.count === 0 ? (
            <>
              <NoDataFound
                className="w-[100%] h-[20vw] text-center text-[4vw] font-bold f-sourceSerifPro text-[#b70e0d]"
                text="No data found"
              />
            </>
          ) : (
            <div className="w-[72%] flex justify-center ">
              <RestRankings
                restRankingsData={list}
                tab={tab}
                reward={reward}
                pot={pot}
                dailyBeansPot={dailyBeansPot}
                isUserRankingTab={isUserRankingTab}
                estLabel={estLabel}
              />
            </div>
          )}
          <CrossButton
            onClick={onClose}
            buttonclasses="absolute -top-[5vw] right-[5vw]"
            imgClasses="w-[10vw] h-auto"
          />
          {/* <ContinueBtn onClick={onClose} /> */}
        </div>
      </div>
    </div>
  );
};

export default FullRankingPopup;
