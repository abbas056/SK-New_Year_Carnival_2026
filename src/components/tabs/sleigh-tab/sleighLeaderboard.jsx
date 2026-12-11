import React, { useContext, useState } from "react";
import {
  leaderboardBase,
  todaysLeadersBase,
  dateBase,
  infoTextBase,
  sleighleaderboardTitle,
  seeMoreButton,
} from "../../../utils/images";
import { CurvedText, getDailyPot, userLevelUrl } from "../../../js/helpers";
import SubTabs from "./subTabs";
import TopRanks from "../../common/rankings/TopRanks";
import RestRankings from "../../common/rankings/RestRankings";
import FullRankingPopup from "../../common/rankings/FullRankingPopup";
import { ApiContext } from "../../api/services";
import NoDataFound from "../../common/noDataFound";
import YouRankStripe from "./youRankStripe";

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const formatUtcDateLabel = (date) => {
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${MONTHS[date.getUTCMonth()]} ${day} · UTC`;
};

const SleighLeaderboard = () => {
  const [selectedDay, setSelectedDay] = useState("button1");
  const [showFullRanking, setShowFullRanking] = useState(false);
  const { userId, userInfo } = useContext(ApiContext) || {};
  const { sleighTodayRanking, sleighPreviousDayRanking } =
    useContext(ApiContext);
  const myUserId = userInfo?.userId;
  const handleSelectDay = (day) => {
    setSelectedDay(day);
  };
  const sleightRankingsData =
    selectedDay === "button1" ? sleighTodayRanking : sleighPreviousDayRanking;
  const labelDate = new Date();
  if (selectedDay !== "button1") {
    labelDate.setUTCDate(labelDate.getUTCDate() - 1);
  }
  const dateLabel = formatUtcDateLabel(labelDate);
  const dailyBeansPot = getDailyPot(userInfo?.dailyPots, labelDate);
  const isPreviousDay = selectedDay !== "button1";
  const estLabel = isPreviousDay ? "Beans won" : "Est. Reward";

  const myRank = sleightRankingsData?.list?.find(
    (ranking) => Number(myUserId) === Number(ranking.userId),
  );
  const myRankIndex = sleightRankingsData?.list?.findIndex(
    (ranking) => Number(myUserId) === Number(ranking.userId),
  );
  return (
    <div
      className="relative flex flex-col items-center justify-start"
      style={{
        backgroundImage: `url("${leaderboardBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "225vw",
      }}
    >
      <img
        src={sleighleaderboardTitle}
        className=" w-[100%] h-auto"
        alt="leaderboard-title"
      />
      <div
        className="relative -mt-8 flex flex-col items-center justify-center pt-[2vw] f-sourceSerifPro"
        style={{
          backgroundImage: `url("${todaysLeadersBase}")`,
          width: "70%",
          height: "25vw",
          backgroundSize: "100% 100%",
        }}
      >
        <CurvedText
          id="curve-sleigh-racing"
          text="SLEIGH RACING"
          color="#3247b5"
          fontSize="16"
          curve={24}
          className="absolute top-0 w-[52%]"
        />
        <CurvedText
          id="curve-todays-leaders"
          text="TODAY'S LEADERS"
          color="#b70e0d"
          fontSize="20"
          curve={26}
          className="absolute top-[8vw] w-[90%]"
        />
        <div
          className="absolute bottom-0 left-0 right-0 m-auto flex items-center justify-center uppercase text-[#b70e0d] text-[3vw]"
          style={{
            backgroundImage: `url("${dateBase}")`,
            width: "40%",
            height: "8vw",
            backgroundSize: "100% 100%",
          }}
        >
          <CurvedText
            id="curve-date"
            text={dateLabel}
            color="#b70e0d"
            fontSize="30"
            curve={25}
            className="w-[100%] text-center absolute top-2"
          />
        </div>
      </div>
      <SubTabs
        selectedDay={selectedDay}
        handleSelectDay={handleSelectDay}
        button1="Today"
        button2="Previous Day"
      />
      <div className="bg-red/500 w-[80%] h-[85vw]">
        {sleightRankingsData?.count === 0 ? (
          <NoDataFound
            className="w-[100%] h-[20vw] text-center text-[4vw] font-bold f-sourceSerifPro text-[#b70e0d]"
            text="No data found"
          />
        ) : (
          <>
            <TopRanks
              topRanksData={sleightRankingsData}
              dailyBeansPot={dailyBeansPot}
              estLabel={estLabel}
            />
            <RestRankings
              restRankingsData={sleightRankingsData?.list?.slice(3, 5)}
              myUserId={myUserId}
              tab="sleigh"
              dailyBeansPot={dailyBeansPot}
              startRank={4}
              estLabel={estLabel}
            />
            {myRank && (
              <YouRankStripe
                myRank={myRank}
                myRankIndex={myRankIndex}
                tab="sleigh"
                dailyBeansPot={dailyBeansPot}
                level={sleightRankingsData?.list[myRankIndex]?.userLevel}
                levelUrl={userLevelUrl}
              />
            )}
          </>
        )}
      </div>
      {(sleightRankingsData?.count ?? 0) > 5 && (
        <button
          className="mt-[5vw]"
          type="button"
          onClick={() => setShowFullRanking(true)}
        >
          <img
            src={seeMoreButton}
            alt="view full ranking"
            className="h-[12vw] w-[35vw]"
          />
        </button>
      )}
      <div
        className={`flex items-center justify-center f-tangosansitalic text-[2.5vw] font-normal leading-none text-[#b70e0d] pt-3 absolute left-0 right-0 m-auto ${
          (sleightRankingsData?.count ?? 0) > 5
            ? "bottom-[32vw]"
            : "bottom-[37vw]"
        }`}
        style={{
          backgroundImage: `url("${infoTextBase}")`,
          backgroundSize: "100% 100%",
          width: "64%",
          height: "15vw",
        }}
      >
        Equal distance: first to reach it ranks higher. <br />
        Daily settlement . 00:00 UTC.
      </div>
      {showFullRanking && (
        <FullRankingPopup
          myUserId={userId}
          onClose={() => setShowFullRanking(false)}
          sleightRankingsData={sleightRankingsData}
          tab="sleigh"
          dailyBeansPot={dailyBeansPot}
          estLabel={estLabel}
        />
      )}
    </div>
  );
};

export default SleighLeaderboard;
