import { useContext } from "react";
import {
  todaysNearbyRanksTag,
  behindPositionBase,
  positionNumber,
  yourPositionBase,
  infoTextBase,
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
      width: "32vw",
      height: "12.5vw",
    }}
  >
    <div
      className="absolute left-[2vw] top-1/2 flex -translate-y-1/2 items-center justify-center f-sourceSerifPro font-bold leading-none text-[#fdeac6]"
      style={{
        backgroundImage: `url("${positionNumber}")`,
        backgroundSize: "100% 100%",
        width: "9vw",
        height: "7vw",
        fontSize: String(formatRank(rank)).length > 3 ? "2.3vw" : "2.9vw",
      }}
    >
      {formatRank(rank)}
    </div>
    <div
      className="absolute left-[11.5vw] right-[1.4vw] top-1/2 flex -translate-y-1/2 flex-col items-start justify-center leading-none"
      style={{ color: yours ? "#c41212" : "#6a3418" }}
    >
      <span
        className="whitespace-nowrap f-tangosansbold uppercase tracking-wide"
        style={{ fontSize: yours ? "1.6vw" : "2.2vw" }}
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

const cardFrom = (item, index, label) => ({
  item,
  index,
  label,
  yours: false,
});

const NearbyRanks = () => {
  const { userInfo, sleighTodayRanking } = useContext(ApiContext) || {};
  const todayDistance = Number(userInfo?.todayDistance) || 0;
  const hasJoinedToday = todayDistance > 0;

  const list = sleighTodayRanking?.list || [];
  const myIndex = list.findIndex(
    (item) => Number(item?.userId) === Number(userInfo?.userId),
  );
  const mine = myIndex >= 0 ? list[myIndex] : null;
  const myRank = mine
    ? placeOf(mine, myIndex)
    : Number(userInfo?.todayRank) > 0
      ? Number(userInfo.todayRank)
      : null;
  // Prefer info API todayDistance so chip updates right after play
  const myDistance =
    Number(userInfo?.todayDistance) || Number(mine?.userScore) || 0;

  const buildCards = () => {
    const me = {
      item: mine,
      index: myIndex,
      label: "Your Position",
      yours: true,
      rank: myRank,
      distance: myDistance,
    };

    // #1: [Behind] [Behind] [You] — you on the right
    if (myRank === 1) {
      const firstBehind = list[2] || null;
      const secondBehind = list[1] || null;
      return [
        cardFrom(firstBehind, 2, "Behind"),
        cardFrom(secondBehind, 1, "Behind"),
        me,
      ];
    }

    // #3: [Ahead] [You] [Ahead] — you stay center
    if (myRank === 3) {
      const leftAhead = list[1] || null;
      const rightAhead = list[0] || null;
      return [
        cardFrom(leftAhead, 1, "Ahead"),
        me,
        cardFrom(rightAhead, 0, "Ahead"),
      ];
    }

    // #2 and everyone else: [Behind] [You] [Ahead]
    const behind =
      myIndex >= 0 && myIndex < list.length - 1 ? list[myIndex + 1] : null;
    const ahead = myIndex > 0 ? list[myIndex - 1] : null;
    return [
      cardFrom(behind, myIndex + 1, "Behind"),
      me,
      cardFrom(ahead, myIndex - 1, "Ahead"),
    ];
  };

  if (!hasJoinedToday) {
    return (
      <div className="relative flex w-full flex-col items-center">
        <div
          className="flex items-center justify-center px-[4vw] pt-2 text-center text-[2.8vw] font-normal text-[#a80e0f] f-tangosansitalic"
          style={{
            backgroundImage: `url("${infoTextBase}")`,
            backgroundSize: "100% 100%",
            width: "65%",
            height: "16vw",
          }}
        >
          Play to join today&apos;s ranking.
        </div>
      </div>
    );
  }

  const cards = buildCards();

  return (
    <div className="relative flex w-full flex-col items-center">
      <img
        src={todaysNearbyRanksTag}
        alt="Today's Nearby Ranks"
        className="relative z-10 h-auto w-[52vw]"
      />
      <div className="flex items-center justify-center gap-[1vw]">
        {cards.map((card, i) => (
          <RankCard
            key={`${card.label}-${i}`}
            base={card.yours ? yourPositionBase : behindPositionBase}
            label={card.label}
            rank={
              card.yours
                ? card.rank
                : card.item
                  ? placeOf(card.item, card.index)
                  : null
            }
            distance={card.yours ? card.distance : card.item?.userScore}
            yours={card.yours}
          />
        ))}
      </div>
    </div>
  );
};

export default NearbyRanks;
