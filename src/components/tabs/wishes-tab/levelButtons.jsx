import React, { useContext } from "react";
import {
  wishLevelBase,
  wishLevelSelected,
  wishLevelUnselected,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";

const LevelButtons = ({ activeLevel, onSelect, className, width = 65 }) => {
  const { userInfo } = useContext(ApiContext) || {};
  const wishLevel = Math.min(
    Math.max(Number(userInfo?.wishInfo?.wishLevel) || 1, 1),
    5,
  );
  const isSelected = (level) => {
    // Rewards popup: highlight the level being viewed
    if (activeLevel != null) return level.id === activeLevel;
    // Main tab: light up chips up to current wishLevel
    return level.id <= wishLevel;
  };
  const levels = [
    { id: 1, level: "Lv.1" },
    { id: 2, level: "Lv.2" },
    { id: 3, level: "Lv.3" },
    { id: 4, level: "Lv.4" },
    { id: 5, level: "Lv.5" },
  ];

  return (
    <div
      className={
        className ||
        "flex items-center justify-center m-auto px-4 pt-3 relative"
      }
      style={{
        backgroundImage: `url("${wishLevelBase}")`,
        width: `${width}%`,
        height: "15vw",
        backgroundSize: "100% 100%",
      }}
    >
      {levels.map((level) => {
        const selected = isSelected(level);
        const itemClass = `flex items-center justify-center px-2 py-1.5 f-sourceSerifPro text-[3.2vw] ${selected ? "text-[#3d4779]" : "text-[#b70e0d]"}`;
        const itemStyle = {
          backgroundImage: `url("${selected ? wishLevelSelected : wishLevelUnselected}")`,
          width: "20%",
          height: "auto",
          backgroundSize: "100% 100%",
        };
        if (!onSelect) {
          return (
            <div key={level.id} className={itemClass} style={itemStyle}>
              <span>{level.level}</span>
            </div>
          );
        }
        return (
          <button
            key={level.id}
            type="button"
            onClick={() => onSelect(level.id)}
            className={itemClass}
            style={itemStyle}
          >
            <span>{level.level}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LevelButtons;
