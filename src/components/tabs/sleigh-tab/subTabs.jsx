import React from "react";
import {
  dayToggleBase,
  daySelected,
  dayUnselected,
} from "../../../utils/images";

const SubTabs = ({
  selectedDay,
  handleSelectDay,
  button1,
  button2,
  icon1,
  icon2,
}) => {
  return (
    <div
      className="flex justify-center gap-3 items-center pb-3"
      style={{
        backgroundImage: `url("${dayToggleBase}")`,
        width: "80%",
        height: "20vw",
        backgroundSize: "100% 100%",
      }}
    >
      <button
        className={`text-center text-[2.8vw] font-bold f-sourceSerifPro flex items-center justify-center pr-2 pl-1 ${selectedDay === "button1" ? "text-[#b70e0d]" : "text-[#3247b5]"} ease-in-out duration-300`}
        style={{
          backgroundImage: `url("${selectedDay === "button1" ? daySelected : dayUnselected}")`,
          width: "38%",
          height: "10vw",
          backgroundSize: "100% 100%",
        }}
        onClick={() => handleSelectDay("button1")}
      >
        {icon1 && <img className="w-[6vw] h-auto" src={icon1} alt="icon1" />}
        {button1}
      </button>
      <button
        className={`text-center text-[2.8vw] font-bold f-sourceSerifPro flex items-center justify-center pr-2 pl-1 ${selectedDay === "button2" ? "text-[#b70e0d]" : "text-[#3247b5]"} ease-in-out duration-300`}
        style={{
          backgroundImage: `url("${selectedDay === "button2" ? daySelected : dayUnselected}")`,
          width: "38%",
          height: "10vw",
          backgroundSize: "100% 100%",
        }}
        onClick={() => handleSelectDay("button2")}
      >
        {icon2 && <img className="w-[6vw] h-auto" src={icon2} alt="icon2" />}
        {button2}
      </button>
    </div>
  );
};

export default SubTabs;
