import React, { useContext } from "react";
import { ApiContext } from "../api/services";
import {
  unknownimg,
  giftHuntTickertapeBase,
  giftHuntTickertapeFrame,
} from "../../utils/images";
import { goTo } from "../../js/helpers";

function Marque() {
  const { winnerRankInfo, isLive } = useContext(ApiContext);
  const winners = Array.isArray(winnerRankInfo)
    ? winnerRankInfo
    : winnerRankInfo?.list || [];

  if (!winners.length) return null;

  const loop = [...winners, ...winners];
  const duration = Math.max(18, winners.length * 7);

  return (
    <div className="w-full overflow-hidden">
      <div
        className="flex w-max items-center"
        style={{ animation: `hunt-marquee ${duration}s linear infinite` }}
      >
        {loop.map((item, index) => (
          <div
            className="m-auto ml-[2vw] shrink-0 py-[2vw]"
            key={`${item.userId}-${item.userScore}-${index}`}
          >
            <div
              className="m-0 flex h-[8vw] items-center rounded-[5vw] bg-cover pr-[3vw] py-[1vw] text-[3vw] text-white"
              style={{
                backgroundImage: `url("${giftHuntTickertapeBase}")`,
                backgroundSize: "100% 100%",
              }}
            >
              <div
                onClick={() => {
                  goTo(isLive, item.userId, item.userId);
                }}
                className="flex items-center justify-center -ml-1"
                style={{
                  backgroundImage: `url("${giftHuntTickertapeFrame}")`,
                  backgroundSize: "100% 100%",
                  width: "11vw",
                  height: "10vw",
                }}
              >
                <img
                  src={item.portrait || unknownimg}
                  alt=""
                  className=" w-[8vw] rounded-full object-cover"
                  onError={(event) => {
                    event.currentTarget.src = unknownimg;
                  }}
                />
              </div>
              <div className="ml-[1vw] flex items-center whitespace-nowrap">
                <span className="ml-[1vw] mr-[1vw] text-left text-[#fff300]">
                  {item.nickname}
                </span>
                <p>{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`@keyframes hunt-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

export default Marque;
