import React, { useContext } from "react";
import {
  decorationsBase,
  decorationsTitle,
  currentDistanceBase,
  snowmanIcon,
  snowmanTitle,
  luxuryIcon,
  luxuryTitle,
  distanceBase,
  equippedBase,
  unlocksBase,
  tickIcon,
  wishLock,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

const CARD_BOXES = [
  { left: 18.12, top: 36.4, width: 31.28, height: 42.18 },
  { left: 50.77, top: 36.4, width: 31.28, height: 42.18 },
];

const grayBoxStyle = (box) => ({
  left: `${box.left}%`,
  top: `${box.top}%`,
  width: `${box.width}%`,
  height: `${box.height}%`,
  backgroundImage: `url("${decorationsBase}")`,
  backgroundRepeat: "no-repeat",
  backgroundSize: `${100 / (box.width / 100)}% ${100 / (box.height / 100)}%`,
  backgroundPosition: `${(box.left / (100 - box.width)) * 100}% ${(box.top / (100 - box.height)) * 100}%`,
});

const formatMeters = (value) => Number(value || 0).toLocaleString("en-US");

const DistanceDecoration = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const snowmanUnlock = userInfo?.snowmanUnlocked ?? 0;
  const luxuryUnlock = userInfo?.luxurySleighUnlocked ?? 0;
  const totalDistance = Number(userInfo?.totalDistance ?? 0);
  let moveMin = 10;
  let moveMax = 20;
  if (snowmanUnlock) {
    moveMin += 10;
    moveMax += 10;
  }
  if (luxuryUnlock) {
    moveMin += 10;
    moveMax += 20;
  }

  const distanceDetails = (
    icon,
    title,
    base,
    equippedButton,
    unlocksText,
    tick,
    value,
    unlockAt,
    unlocked,
  ) => {
    const remaining = Math.max(0, unlockAt - totalDistance);
    return (
      <div className="relative mt-4 flex flex-col items-center justify-center">
        <div
          className={`flex flex-col items-center justify-center ${unlocked ? "" : "grayscale"}`}
        >
          <div className="flex items-end justify-center">
            <img src={icon} className="h-auto w-[13vw]" alt="" />
            <div className="flex flex-col items-center justify-center">
              <img src={title} className="h-auto w-[16vw]" alt="" />
              <div
                className="flex items-center justify-center f-sourceSerifPro text-[1.8vw] font-bold text-[#a80e0f]"
                style={{
                  backgroundImage: `url("${base}")`,
                  width: "70%",
                  height: "5vw",
                  backgroundSize: "100% 100%",
                }}
              >
                {value}
              </div>
              <button
                type="button"
                className="flex h-[5vw] w-[80%] items-center justify-center pl-1 pr-2 text-[1.6vw] text-[#eee1b9] f-tangosansitalic"
                style={{
                  backgroundImage: `url("${equippedButton}")`,
                  backgroundSize: "100% 100%",
                }}
              >
                {unlocked && (
                  <img src={tick} className="h-auto w-[3vw]" alt="" />
                )}
                {unlocked ? "Equipped" : "Locked"}
              </button>
            </div>
          </div>
          <div
            className="flex flex-col items-center justify-center pt-1 text-[1.9vw] font-semibold text-[#ba1816] f-tangosansitalic leading-none"
            style={{
              backgroundImage: `url("${unlocksText}")`,
              width: "90%",
              height: unlocked ? "6vw" : "8vw",
              backgroundSize: "100% 100%",
            }}
          >
            <span>Unlocks at {formatMeters(unlockAt)} m</span>
            {!unlocked && (
              <span className="mt-[0.2vw] text-[1.7vw]">
                {formatMeters(remaining)} m remaining
              </span>
            )}
          </div>
        </div>
        {!unlocked && (
          <img
            src={wishLock}
            alt=""
            className="pointer-events-none absolute left-[-1vw] top-[2vw] z-20 h-auto w-[15vw]"
          />
        )}
      </div>
    );
  };
  return (
    <div
      className="flex items-center justify-center relative text-[2.1vw] f-tangosansbold"
      style={{
        backgroundImage: `url("${decorationsBase}")`,
        width: "100%",
        height: "50vw",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={decorationsTitle}
        className="absolute top-0 z-10 m-auto h-auto w-[55%]"
        alt="Decorations Title"
      />
      {[snowmanUnlock, luxuryUnlock].map(
        (unlocked, index) =>
          !unlocked && (
            <div
              key={CARD_BOXES[index].left}
              className="pointer-events-none absolute z-[1] overflow-hidden rounded-[1.6vw] grayscale"
              style={grayBoxStyle(CARD_BOXES[index])}
            />
          ),
      )}
      <div className="relative z-10 mt-5 flex items-center justify-center gap-4">
        {distanceDetails(
          snowmanIcon,
          snowmanTitle,
          distanceBase,
          equippedBase,
          unlocksBase,
          tickIcon,
          "+10 m",
          2000,
          snowmanUnlock,
        )}
        {distanceDetails(
          luxuryIcon,
          luxuryTitle,
          distanceBase,
          equippedBase,
          unlocksBase,
          tickIcon,
          "+10-20 m",
          10000,
          luxuryUnlock,
        )}
      </div>

      <div
        className=" absolute m-auto -bottom-8 flex items-center justify-center pb-1 text-[#ba1816]"
        style={{
          backgroundImage: `url("${currentDistanceBase}")`,
          width: "55%",
          height: "16vw",
          backgroundSize: "100% 100%",
        }}
      >
        Current distance per move: {moveMin}-{moveMax} m
      </div>
    </div>
  );
};

export default DistanceDecoration;
