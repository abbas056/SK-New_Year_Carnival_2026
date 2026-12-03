import React, { useState } from "react";
import { parseMoveInput } from "../../../js/helpers";
import {
  goSectionBase,
  movesBase,
  goButton,
  qtyHintBase,
  coinPerMoveBase,
  recordBase,
  recordIcon,
  rewardIcon,
} from "../../../utils/images";
import RecordsPopup from "../../common/recordsPopup";

const GameButtonSection = ({
  disable,
  setDisable,
  input,
  setInput,
  error,
  setError,
  playSleighGame,
  gamePoints,
  onOpenRewards,
}) => {
  const [recordsOpen, setRecordsOpen] = useState(false);
  const handleInput = (event) => {
    const next = parseMoveInput(event.target.value, input, gamePoints);
    setInput(next.input);
    setError(next.error);
  };
  const canPlay = !disable && Number(gamePoints) > 0;
  return (
    <>
      <div
        className="flex items-center justify-center m-auto text-[2.5vw] text-[#a91212] px-12 pt-6 relative z-10 -mt-[1vw]"
        style={{
          backgroundImage: `url("${goSectionBase}")`,
          width: "100%",
          height: "35vw",
          backgroundSize: "100% 100%",
        }}
      >
        <div
          className="flex flex-col items-center justify-center pt-2"
          style={{
            backgroundImage: `url("${movesBase}")`,
            width: "24vw",
            height: "21vw",
            backgroundSize: "100% 100%",
          }}
        >
          <span className="f-sourceSerifPro f-bold">Moves</span>
          <input
            placeholder="Type here"
            name="NumInput"
            type="number"
            value={input}
            min={0}
            max={999}
            onChange={handleInput}
            className="h-[5vw] w-[11vw] border-none bg-transparent text-center f-sourceSerifPro text-[4vw] placeholder:text-[2vw] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
          />
          <div
            className="flex items-center justify-center f-tangosansitalic text-[#f6deb7]"
            style={{
              backgroundImage: `url("${qtyHintBase}")`,
              width: "70%",
              height: "7vw",
              backgroundSize: "100% 100%",
            }}
          >
            1-999
          </div>
        </div>
        <div className="flex flex-col items-center justify-center m-auto f-tangosansitalic font-bold">
          <button type="button" onClick={playSleighGame} disabled={!canPlay}>
            <img
              src={goButton}
              className={`w-[95%] h-auto ${canPlay ? "" : "grayscale"}`}
              alt="Go Button"
            />
          </button>
          <div
            className="flex items-center justify-center text-[2.2vw] pt-1 -mt-1 font-semibold"
            style={{
              backgroundImage: `url("${coinPerMoveBase}")`,
              width: "35vw",
              height: "8vw",
              backgroundSize: "100% 100%",
            }}
          >
            1 Festive coin per move
          </div>
        </div>
        <div className="flex flex-col items-center justify-center m-auto">
          <button
            type="button"
            onClick={onOpenRewards}
            className="flex items-center justify-center pt-1"
            style={{
              backgroundImage: `url("${recordBase}")`,
              width: "19vw",
              height: "9vw",
              backgroundSize: "100% 100%",
            }}
          >
            <img src={rewardIcon} className="w-[5vw] h-auto" alt="" />
            <span className="f-sourceSerifPro">Reward</span>
          </button>
          <button
            type="button"
            onClick={() => setRecordsOpen(true)}
            className="flex items-center justify-center pt-1"
            style={{
              backgroundImage: `url("${recordBase}")`,
              width: "19vw",
              height: "9vw",
              backgroundSize: "100% 100%",
            }}
          >
            <img src={recordIcon} className="w-[5vw] h-auto" alt="" />
            <span className="f-sourceSerifPro">Record</span>
          </button>
        </div>
      </div>
      {recordsOpen && (
        <RecordsPopup type={2} onClose={() => setRecordsOpen(false)} />
      )}
    </>
  );
};

export default GameButtonSection;
