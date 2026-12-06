import React from "react";
import { gamePopupBg, gamePopupTitleBig } from "../../utils/images";
import { CurvedText } from "../../js/helpers";
import CrossButton from "./crossButton";

const GamePopup = ({
  className,
  popupHead,
  headText,
  popupBody,
  popupBodyClassName,
  closePopup,
}) => {
  const curveId = `curve-${String(headText || popupHead || "title").replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{
        backgroundImage: `url(${gamePopupBg})`,
        backgroundSize: "100% 100%",
        height: "auto",
        paddingTop: "18vw",
        paddingBottom: "18vw",
      }}
    >
      {/* <div
        className="absolute left-1/2 top-[4vw] z-[1] w-[78%] -translate-x-1/2 -translate-y-[42%]"
        style={{
          backgroundImage: `url(${titleSmall === true ? gamePopupTitleSmall : gamePopupTitleBig})`,
          backgroundSize: "100% 100%",
          aspectRatio: titleSmall ? "407 / 135" : "407 / 171",
        }}
      >
        <CurvedText
          id={curveId}
          text={popupHead}
          color="#fae6c2"
          fontSize="22"
          curve={24}
          className="absolute bottom-[8%] left-[8%] h-auto w-[84%]"
        />
      </div> */}
      {headText ? (
        <div
          className="absolute -top-[10vw] left-1/2 z-[1] w-[70%] -translate-x-1/2"
          style={{
            backgroundImage: `url(${gamePopupTitleBig})`,
            backgroundSize: "100% 100%",
            aspectRatio: "407 / 171",
          }}
        >
          <CurvedText
            id={curveId}
            text={headText}
            color="#fae6c2"
            fontSize="22"
            curve={22}
            className="absolute bottom-[16%] left-0 h-auto w-[88%]"
          />
        </div>
      ) : (
        <img
          src={popupHead}
          alt="Popup Head"
          className="w-[70%] h-auto absolute -top-[10vw] "
        />
      )}
      <div
        className={`w-[65%] h-[60vw] flex items-center justify-center text-center leading-snug text-[3vw] ${popupBodyClassName || "text-white"}`}
      >
        {popupBody}
      </div>
      <CrossButton
        onClick={closePopup}
        buttonclasses="absolute -top-[5vw] right-[3vw] z-10"
        imgClasses="w-[10vw] h-auto"
      />
    </div>
  );
};

export default GamePopup;
