import { useContext } from "react";
import {
  progressBarBase,
  totalDistanceBase,
  totalDistanceTitle,
  progressBarEmpty,
  giftIcon,
  progressBarFilled,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
const TotalDistance = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const nextKmRewardDistance = userInfo && userInfo?.nextKmRewardDistance;
  const totalDistance = userInfo?.totalDistance ?? 0;
  const progressBarWidth = (totalDistance / nextKmRewardDistance) * 100;
  return (
    <div className="relative flex flex-col items-center">
      <div
        className="relative flex items-center justify-center text-white f-sourceSerifPro"
        style={{
          backgroundImage: `url("${totalDistanceBase}")`,
          width: "80%",
          height: "26vw",
          backgroundSize: "100% 100%",
        }}
      >
        <img
          src={totalDistanceTitle}
          alt="Total Distance"
          className="absolute -top-4 h-auto w-[60%]"
        />
        <p className="mt-3 text-[8vw] text-[#fccea3] [text-shadow:0_0.35vw_0_#6a3a1c,0_0.7vw_1.2vw_rgba(0,0,0,0.55)]">
          {totalDistance} m
        </p>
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
              <span>{userInfo?.nextKmRewardDistance ?? 0} m to go</span>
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
