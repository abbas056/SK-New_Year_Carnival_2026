import { useContext } from "react";
import {
  todaysNearbyRanksTag,
  behindPositionBase,
  positionNumber,
  yourPositionBase,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

const formatRank = (value) => (Number(value) > 0 ? `#${value}` : "--");

const formatDistance = (value) =>
  value == null || value === ""
    ? "--"
    : `${Number(value).toLocaleString("en-US")} m`;

const placeOf = (item, index) => {
  const listed = Number(item?.ranking);
  return listed > 0 ? listed : index + 1;
};

const RankCard = ({ base, label, rank, distance, yours }) => (
  <div
    className="relative shrink-0"
    style={{
      backgroundImage: `url("${base}")`,
      backgroundSize: "100% 100%",
      width: "31.2vw",
      height: "12.5vw",
    }}
  >
    <div
      className="absolute left-[2vw] top-1/2 flex -translate-y-1/2 items-center justify-center f-sourceSerifPro font-bold leading-none text-[#fdeac6]"
      style={{
        backgroundImage: `url("${positionNumber}")`,
        backgroundSize: "100% 100%",
        width: "10vw",
        height: "7vw",
        fontSize: String(formatRank(rank)).length > 3 ? "2.3vw" : "2.9vw",
      }}
    >
      {formatRank(rank)}
    </div>
    <div
      className="absolute left-[11.8vw] right-[1.4vw] top-1/2 flex -translate-y-1/2 flex-col items-start justify-center leading-none"
      style={{ color: yours ? "#c41212" : "#6a3418" }}
    >
      <span
        className="whitespace-nowrap f-tangosansbold uppercase tracking-wide"
        style={{ fontSize: yours ? "1.7vw" : "2.3vw" }}
      >
        {label}
      </span>
      <span
        className="mt-[0.45vw] whitespace-nowrap f-sourceSerifPro font-bold"
        style={{ fontSize: "3vw" }}
      >
        {formatDistance(distance)}
      </span>
    </div>
  </div>
);

const NearbyRanks = () => {
  const { userInfo, sleighTodayRanking } = useContext(ApiContext) || {};
  const list = sleighTodayRanking?.list || [];
  const myIndex = list.findIndex(
    (item) => Number(item?.userId) === Number(userInfo?.userId),
  );
  const mine = myIndex >= 0 ? list[myIndex] : null;
  const ahead = myIndex > 0 ? list[myIndex - 1] : null;
  const behind =
    myIndex >= 0 && myIndex < list.length - 1 ? list[myIndex + 1] : null;
  const myRank = mine
    ? placeOf(mine, myIndex)
    : Number(userInfo?.todayRank) > 0
      ? Number(userInfo.todayRank)
      : null;
  const myDistance = mine ? mine.userScore : userInfo?.todayDistance;

  return (
    <div className="relative flex w-full flex-col items-center">
      <img
        src={todaysNearbyRanksTag}
        alt="Today's Nearby Ranks"
        className="relative z-10 h-auto w-[52vw]"
      />
      <div className="flex items-center justify-center gap-[1.4vw]">
        <RankCard
          base={behindPositionBase}
          label="Behind"
          rank={behind ? placeOf(behind, myIndex + 1) : null}
          distance={behind?.userScore}
        />
        <RankCard
          base={yourPositionBase}
          label="Your Position"
          rank={myRank}
          distance={myDistance}
          yours
        />
        <RankCard
          base={behindPositionBase}
          label="Ahead"
          rank={ahead ? placeOf(ahead, myIndex - 1) : null}
          distance={ahead?.userScore}
        />
      </div>
    </div>
  );
};

export default NearbyRanks;
