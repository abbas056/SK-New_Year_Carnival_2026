import { useEffect } from "react";
import {
  captureImageError,
  estRewards,
  overFlowAuto,
  overFlowHidden,
} from "../../../js/helpers";
import {
  leaderboardBg,
  leaderboardTitle,
  continueBtn,
  rankTopTextBase,
} from "../../../utils/images";
import CrossButton from "../crossButton";
import RestRankings from "./RestRankings";
import ContinueBtn from "../continueBtn";
import NoDataFound from "./../noDataFound";

const formatScore = (n) => Number(n || 0).toLocaleString("en-US");

const FullRankingPopup = ({
  onClose,
  sleightRankingsData,
  tab,
  reward,
  pot,
  dailyBeansPot,
  isUserRankingTab,
}) => {
  const list = sleightRankingsData?.list || [];
  console.log("list", list);
  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay flex items-center justify-center animate-[fadeIn_0.25s_ease-in-out] ">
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
          src={leaderboardTitle}
          alt="leaderboard-title"
          className="w-[60%] h-auto absolute -top-[7vw]"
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
          <span>User</span>
          <span>
            {reward === "gems"
              ? "Gems"
              : tab === "sleigh"
                ? "Distance"
                : "Beans"}
          </span>
          <span>Est. reward </span>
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
            />
          </div>
        )}
        <CrossButton
          onClick={onClose}
          buttonclasses="absolute -top-[5vw] right-[5vw]"
          imgClasses="w-[10vw] h-auto"
        />
        <ContinueBtn onClick={onClose} />
      </div>
    </div>
  );
};

export default FullRankingPopup;
