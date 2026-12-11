import React, { useState } from "react";
import { parseMoveInput } from "../../../js/helpers";
import {
  wishesCountBase,
  wishQtyBase,
  makeAWishBase,
  makeAWishBtn,
  coinPerMoveBase,
  wishRewardBase,
  wishRewardIcon,
  wishRecordBase,
  wishRecordIcon,
} from "../../../utils/images";
import WishesRewards from "./wishesRewards";
import RecordsPopup from "../../common/recordsPopup";

const GameButtons = ({ input, setInput, disable, playWish, chances = 0 }) => {
  const [rewardOpen, setRewardOpen] = useState(false);
  const [recordsOpen, setRecordsOpen] = useState(false);
  const handleInput = (event) => {
    const next = parseMoveInput(event.target.value, input, chances);
    setInput(next.input);
  };
  return (
    <>
      <div
        className="flex items-center justify-center m-auto pt-5"
        style={{
          backgroundImage: `url("${makeAWishBase}")`,
          width: "85%",
          height: "30vw",
          backgroundSize: "100% 100%",
        }}
      >
        <div
          className="flex flex-col items-center justify-center pt-2 text-[#b70e0d]"
          style={{
            backgroundImage: `url("${wishesCountBase}")`,
            width: "18vw",
            height: "18vw",
            backgroundSize: "100% 100%",
          }}
        >
          <span className="f-sourceSerifPro f-bold text-[2vw]">Wishes</span>
          <input
            placeholder="Type here"
            name="NumInput"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            value={input}
            disabled={disable}
            readOnly={disable}
            onChange={handleInput}
            onKeyDown={(event) => {
              if (
                event.ctrlKey ||
                event.metaKey ||
                event.altKey ||
                [
                  "Backspace",
                  "Delete",
                  "Tab",
                  "Enter",
                  "ArrowLeft",
                  "ArrowRight",
                  "Home",
                  "End",
                ].includes(event.key)
              ) {
                return;
              }
              if (!/^\d$/.test(event.key)) event.preventDefault();
            }}
            className="h-[4vw] w-[9vw] border-none bg-transparent text-center f-sourceSerifPro text-[4vw] placeholder:text-[2vw] focus:outline-none disabled:pointer-events-none"
          />
          <div
            className="flex items-center justify-center f-tangosansitalic text-[#f6deb7] text-[2.4vw]"
            style={{
              backgroundImage: `url("${wishQtyBase}")`,
              width: "70%",
              height: "6vw",
              backgroundSize: "100% 100%",
            }}
          >
            1-999
          </div>
        </div>
        <div className="flex flex-col items-center justify-center f-tangosansitalic font-bold">
          <button
            type="button"
            onClick={playWish}
            disabled={disable}
            className={disable ? "pointer-events-none" : ""}
          >
            <img
              src={makeAWishBtn}
              className={`w-[80%] h-auto ${disable ? "grayscale" : ""}`}
              alt="Go Button"
            />
          </button>
          <div
            className="flex items-center justify-center text-[2vw] pt-1 -mt-1 font-semibold text-[#b70e0d] px-4"
            style={{
              backgroundImage: `url("${coinPerMoveBase}")`,
              width: "auto",
              height: "7vw",
              backgroundSize: "100% 100%",
            }}
          >
            Each wish uses 1 chance
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between m-auto w-[55%] text-[#a80e0f] font-bold f-sourceSerifPro text-[2.5vw]">
        <button
          type="button"
          onClick={() => setRewardOpen(true)}
          className="flex items-center justify-center pt-1"
          style={{
            backgroundImage: `url("${wishRewardBase}")`,
            width: "25vw",
            height: "10vw",
            backgroundSize: "100% 100%",
          }}
        >
          <img
            src={wishRewardIcon}
            className="w-[6vw] h-auto"
            alt="Reward Icon"
          />
          <span>Reward</span>
        </button>
        <button
          type="button"
          onClick={() => setRecordsOpen(true)}
          className="flex items-center justify-center pt-1"
          style={{
            backgroundImage: `url("${wishRecordBase}")`,
            width: "25vw",
            height: "10vw",
            backgroundSize: "100% 100%",
          }}
        >
          <img
            src={wishRecordIcon}
            className="w-[6vw] h-auto"
            alt="Record Icon"
          />
          <span>Record</span>
        </button>
      </div>
      {rewardOpen && <WishesRewards onClose={() => setRewardOpen(false)} />}
      {recordsOpen && (
        <RecordsPopup type={4} onClose={() => setRecordsOpen(false)} />
      )}
    </>
  );
};

export default GameButtons;
