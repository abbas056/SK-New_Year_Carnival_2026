import React, { useContext } from "react";
import {
  wishProgressBarBase,
  wishProgressBarEmpty,
  wishProgressBarFilled,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

// Doc 4.2: total wishes to complete each level
const LEVEL_TARGET = { 1: 10, 2: 50, 3: 100, 4: 200 };

const milestoneFor = (completed) => {
  if (completed < 10) return { level: 1, target: LEVEL_TARGET[1] };
  if (completed < 50) return { level: 2, target: LEVEL_TARGET[2] };
  if (completed < 100) return { level: 3, target: LEVEL_TARGET[3] };
  if (completed < 200) return { level: 4, target: LEVEL_TARGET[4] };
  return { level: 5, target: 0 };
};

const ProgressBar = () => {
  const { userInfo } = useContext(ApiContext) || {};
  const wishInfo = userInfo?.wishInfo;
  const completed = Math.max(Number(wishInfo?.wishCompleted) || 0, 0);
  const wishLevel = Math.min(Math.max(Number(wishInfo?.wishLevel) || 1, 1), 5);
  const { level, target } = milestoneFor(completed);
  const atMax = level >= 5;
  const remaining = atMax ? 0 : Math.max(target - completed, 0);
  const ratio = atMax ? 1 : target > 0 ? Math.min(completed / target, 1) : 0;
  const formatCount = (value) => Number(value || 0).toLocaleString("en-US");

  return (
    <div
      className="flex items-center justify-center px-5 pt-8 pb-3 -mt-5"
      style={{
        backgroundImage: `url("${wishProgressBarBase}")`,
        backgroundSize: "100% 100%",
        width: "100%",
        height: "23vw",
      }}
    >
      <div className="flex flex-col items-center justify-center px-5 w-[80%]">
        <div className="flex w-full items-center justify-between text-[2.2vw] f-tangosans text-[#b70e0d]">
          <span>
            Completed Wishes{" "}
            {atMax
              ? formatCount(completed)
              : `${formatCount(completed)}/${formatCount(target)}`}
          </span>
          <span>
            {atMax
              ? "Max level"
              : `${formatCount(remaining)} to Lv.${wishLevel}`}
          </span>
        </div>
        <div
          className="flex items-center justify-start px-2 pb-1.5 pt-0.5"
          style={{
            backgroundImage: `url("${wishProgressBarEmpty}")`,
            backgroundSize: "100% 100%",
            width: "100%",
            height: "7vw",
          }}
        >
          {ratio > 0 && (
            <div
              className="box-border shrink-0 border-solid border-transparent"
              style={{
                width: `${ratio * 100}%`,
                height: "3vw",
                minWidth: "2.96vw",
                borderWidth: "0 1.48vw",
                borderImage: `url("${wishProgressBarFilled}") 0 9 fill / 0 1.48vw / 0 stretch`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
