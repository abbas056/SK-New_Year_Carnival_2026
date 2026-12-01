import React, { useContext, useState } from "react";
import SubTabs from "../sleigh-tab/subTabs";
import { userRankingIcon, talentRankingIcon } from "../../../utils/images";
import RankingRewards from "./rankingRewards";
import RankingsLeaderboard from "./rankingsLeaderboard";
import { ApiContext } from "../../api/services";

const RankingsTab = () => {
  const { userSendOverall, talentGetOverall, userInfo } =
    useContext(ApiContext);
  const [selectedDay, setSelectedDay] = useState("button1");
  const handleSelectDay = (day) => {
    setSelectedDay(day);
  };
  const rankingsData =
    selectedDay === "button1" ? userSendOverall : talentGetOverall;
  const todaySignBeans = Number(userInfo?.todaySignBeans) || 0;
  const isUserRankingTab = selectedDay === "button1";
  return (
    <div className="flex flex-col items-center justify-center">
      <SubTabs
        selectedDay={selectedDay}
        handleSelectDay={handleSelectDay}
        button1="User Ranking"
        button2="Talent Ranking"
        icon1={userRankingIcon}
        icon2={talentRankingIcon}
      />
      <RankingRewards
        board={selectedDay === "button1" ? "user" : "talent"}
        todaySignBeans={todaySignBeans}
      />
      <RankingsLeaderboard
        rankingsData={rankingsData}
        reward={selectedDay === "button1" ? "beans" : "gems"}
        todaySignBeans={todaySignBeans}
        isUserRankingTab={isUserRankingTab}
      />
    </div>
  );
};

export default RankingsTab;
