import React from "react";
import {
  howToPlayTitle,
  howToPlayBox,
  giftHuntHow1,
  giftHuntHow2,
  giftHuntHow3,
} from "../../../utils/images";

const HowToPlay = ({ food }) => {
  const list = [
    {
      id: 1,
      image: giftHuntHow1,
      description: `Tap a hidden tile to use 1 ${food}`,
    },
    {
      id: 2,
      image: giftHuntHow2,
      description: "Find the gift to claim its reward and open a new map",
    },
    {
      id: 3,
      image: giftHuntHow3,
      description: "Your unfinished map is saved",
    },
  ];
  return (
    <div
      style={{
        backgroundImage: `url("${howToPlayBox}")`,
        backgroundSize: "100% 100%",
        width: "75%",
        height: "22vw",
      }}
      className="flex flex-col items-start justify-center relative m-auto mt-6 leading-none px-6 pt-2 gap-1 font-semibold"
    >
      <img
        className="w-[60%] h-auto absolute -top-10 m-auto left-0 right-0"
        src={howToPlayTitle}
        alt="howToPlayTitle"
      />
      {list.map((item) => (
        <div key={item.id} className="flex items-center justify-center gap-1">
          <img
            className="w-[3vw] h-auto"
            src={item.image}
            alt={item.description}
          />
          <span className="text-[2.2vw] text-[#b8110e] f-tangosans leading-[1]">
            {item.description}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HowToPlay;
