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
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
const DistanceDecoration = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const snowmanUnlock = userInfo?.snowmanUnlocked ?? 0;
  const luxuryUnlock = userInfo?.luxurySleighUnlocked ?? 0;
  const distanceDetails = (
    icon,
    title,
    base,
    equippedButton,
    unlocksText,
    tickIcon,
    value,
    meterCount,
  ) => {
    return (
      <div className="flex flex-col items-center justify-center mt-4">
        <div className="flex items-end justify-center">
          <img src={icon} className="w-[13vw] h-auto" alt="Snowman Icon" />
          <div className="flex flex-col items-center justify-center">
            <img src={title} className="w-[16vw] h-auto" alt="Snowman Title" />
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
              className="w-[80%] h-[5vw] flex items-center justify-center text-[#eee1b9] text-[1.6vw] f-tangosansitalic pr-2 pl-1"
              style={{
                backgroundImage: `url("${equippedButton}")`,
                backgroundSize: "100% 100%",
              }}
            >
              <img src={tickIcon} className="w-[3vw] h-auto" alt="Tick Icon" />
              Equipped
            </button>
          </div>
        </div>
        <div
          className="flex items-center justify-center text-[1.9vw] f-tangosansitalic  font-semibold text-[#ba1816] pt-1"
          style={{
            backgroundImage: `url("${unlocksText}")`,
            width: "90%",
            height: "6vw",
            backgroundSize: "100% 100%",
          }}
        >
          Unlocks at {meterCount} m
        </div>
      </div>
    );
  };
  return (
    <div
      className="flex items-center justify-center relative text-[2.1vw] f-tangosansbold"
      style={{
        backgroundImage: `url("${decorationsBase}")`,
        width: "100%",
        height: "45vw",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={decorationsTitle}
        className="w-[55%] h-auto absolute m-auto top-0"
        alt="Decorations Title"
      />
      <div className="flex items-center justify-center gap-4 mt-5">
        {distanceDetails(
          snowmanIcon,
          snowmanTitle,
          distanceBase,
          equippedBase,
          unlocksBase,
          tickIcon,
          "+10 m",
          "2,000",
        )}{" "}
        {distanceDetails(
          luxuryIcon,
          luxuryTitle,
          distanceBase,
          equippedBase,
          unlocksBase,
          tickIcon,
          "+10-20 m",
          "10,000",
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
        Current distance per move: 30-50 m
      </div>
    </div>
  );
};

export default DistanceDecoration;
