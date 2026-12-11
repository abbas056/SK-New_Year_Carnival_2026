import { useContext } from "react";
import {
  progressBarBase,
  totalDistanceBase,
  totalDistanceTitle,
  progressBarEmpty,
  giftIcon,
  progressBarFilled,
  distanceIcon,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
const TotalDistance = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const totalDistance = Number(userInfo?.totalDistance) || 0;
  const nextKmRewardDistance = Number(userInfo?.nextKmRewardDistance) || 0;
  const remainingDistance = Math.max(0, nextKmRewardDistance - totalDistance);
  const segmentStart = Math.max(0, nextKmRewardDistance - 1000);
  const segmentSize = Math.max(1, nextKmRewardDistance - segmentStart);
  const progressBarWidth = Math.min(
    100,
    Math.max(0, ((totalDistance - segmentStart) / segmentSize) * 100),
  );
  return (
    <div className="relative flex flex-col items-center">
      <div
        className="relative flex items-center justify-center text-white f-sourceSerifPro"
        style={{
          backgroundImage: `url("${totalDistanceBase}")`,
          width: "85%",
          height: "26vw",
          backgroundSize: "100% 100%",
        }}
      >
        <img
          src={totalDistanceTitle}
          alt="Total Distance"
          className="absolute -top-4 h-auto w-[60%]"
        />
        <div className="mt-3 flex items-end justify-center gap-[1vw] text-[7vw] leading-none text-[#fccea3] [text-shadow:0_0.35vw_0_#6a3a1c,0_0.7vw_1.2vw_rgba(0,0,0,0.55)]">
          <span>{totalDistance.toLocaleString("en-US")}</span>
          <span className="pb-[0.6vw] text-[4vw]">m</span>
          <img
            src={distanceIcon}
            alt=""
            className="mb-[0.4vw] h-auto w-[8vw] object-contain"
          />
        </div>
      </div>
      <div
        className="flex items-center justify-center relative z-10 -mt-[10vw]"
        style={{
          backgroundImage: `url("${progressBarBase}")`,
          width: "100%",
          height: "30vw",
          backgroundSize: "100% 100%",
        }}
      >
        <div className="flex items-center justify-center text-[#8b0000] mt-10 text-[2.3vw] f-tangosansbold w-[70%]">
          <div className="flex flex-col items-center justify-center w-[85%] ">
            <div className="flex items-center justify-between w-[90%]">
              <span>Next 1,000 m Reward</span>
              <span>{remainingDistance.toLocaleString("en-US")} m to go</span>
            </div>
            <div
              className="flex items-center justify-start px-1.5"
              style={{
                backgroundImage: `url("${progressBarEmpty}")`,
                width: "100%",
                height: "7vw",
                backgroundSize: "100% 100%",
              }}
            >
              <div
                className="-mt-1 box-border shrink-0 border-solid border-transparent"
                style={{
                  height: "3vw",
                  width: `${progressBarWidth}%`,
                  minWidth: "2.96vw",
                  borderWidth: "0 1.48vw",
                  borderImage: `url("${progressBarFilled}") 0 9 fill / 0 1.48vw / 0 stretch`,
                }}
              />
            </div>
          </div>
          <img src={giftIcon} alt="Gift Icon" className="h-[10vw] w-[10vw]" />
        </div>
      </div>
    </div>
  );
};
export default TotalDistance;
