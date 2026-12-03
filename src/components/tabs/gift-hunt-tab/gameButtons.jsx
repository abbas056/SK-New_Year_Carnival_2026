import React, { useState } from "react";
import {
  exploredBase,
  giftHuntInfoTextBase,
  autoExploreBase,
  autoExploreBtn,
  untilTreatsRunOutBase,
  giftHuntRewardBase,
  giftHuntRewardIcon,
  giftHuntRecordIcon,
} from "../../../utils/images";
import GiftHuntRewards from "../wishes-tab/giftHuntRewards";
import RecordsPopup from "../../common/recordsPopup";

const GameButtons = ({
  text,
  pool = "gift",
  onExplore,
  explored = 0,
  disabled = false,
}) => {
  const [rewardOpen, setRewardOpen] = useState(false);
  const [recordsOpen, setRecordsOpen] = useState(false);
  const recordType = pool === "grand" ? 5 : 3;
  return (
    <div>
      <div
        className="flex items-center justify-center f-sourceSerifPro text-[2.8vw] m-auto text-[#b8110e] pt-2"
        style={{
          backgroundImage: `url("${exploredBase}")`,
          backgroundSize: "100% 100%",
          width: "40%",
          height: "11vw",
        }}
      >
        Explored {explored}/9
      </div>
      <div
        className="flex items-center justify-center f-tangosansitalic text-[2.6vw] m-auto text-[#b8110e] pt-2 -mt-1"
        style={{
          backgroundImage: `url("${giftHuntInfoTextBase}")`,
          backgroundSize: "100% 100%",
          width: "50%",
          height: "12vw",
        }}
      >
        1 hidden gift remains
      </div>
      <div
        className="flex items-center justify-center f-sourceSerifPro text-[2.8vw] m-auto text-[#b8110e] pt-4"
        style={{
          backgroundImage: `url("${autoExploreBase}")`,
          backgroundSize: "100% 100%",
          width: "100%",
          height: "40vw",
        }}
      >
        <div className="flex flex-col items-center justify-center">
          <button
            type="button"
            disabled={disabled}
            onClick={onExplore}
            className={`flex items-center justify-center ${disabled ? "pointer-events-none" : "cursor-pointer"}`}
          >
            <img
              src={autoExploreBtn}
              alt="Auto Explore"
              className={`h-auto w-[45vw] ${disabled ? "grayscale" : ""}`}
            />
          </button>
          <div
            className="flex items-center justify-center f-tangosansitalic font-semibold text-[#b8110e] px-7 pt-1 text-[2vw] -mt-2"
            style={{
              backgroundImage: `url("${untilTreatsRunOutBase}")`,
              backgroundSize: "100% 100%",
              width: "auto",
              height: "10vw",
            }}
          >
            {text}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center f-sourceSerifPro text-[2.5vw] text-[#b8110e] pt-2">
          <button
            type="button"
            onClick={() => setRewardOpen(true)}
            className="flex items-center justify-center pt-1 px-1"
            style={{
              backgroundImage: `url("${giftHuntRewardBase}")`,
              backgroundSize: "100% 100%",
              width: "20vw",
              height: "8vw",
            }}
          >
            <img
              className="w-[6vw] h-auto"
              src={giftHuntRewardIcon}
              alt="Gift Hunt Reward"
            />
            <span>Reward</span>
          </button>
          <button
            type="button"
            onClick={() => setRecordsOpen(true)}
            className="flex items-center justify-center pt-1 px-1"
            style={{
              backgroundImage: `url("${giftHuntRewardBase}")`,
              backgroundSize: "100% 100%",
              width: "20vw",
              height: "8vw",
            }}
          >
            <img
              className="w-[6vw] h-auto"
              src={giftHuntRecordIcon}
              alt="Gift Hunt Record"
            />
            <span>Record</span>
          </button>
        </div>
      </div>
      {rewardOpen && (
        <GiftHuntRewards pool={pool} onClose={() => setRewardOpen(false)} />
      )}
      {recordsOpen && (
        <RecordsPopup type={recordType} onClose={() => setRecordsOpen(false)} />
      )}
    </div>
  );
};

export default GameButtons;
