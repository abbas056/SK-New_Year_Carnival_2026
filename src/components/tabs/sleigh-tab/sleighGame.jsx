import React, { useContext, useEffect, useRef, useState } from "react";
import GameButtonSection from "./gameButtonSection";
import GameAnimation from "./gameAnimation";
import {
  callApi,
  formatRewardLabel,
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import { ApiContext } from "../../api/services";
import { baserUrl } from "../../../baserUrl";
import GamePopup from "../../common/gamePopup";
import GeneralEventPopups, {
  endedPopupType,
} from "../../common/generalEventPopups";
import SleighRewards from "./sleighRewards";
import {
  festivalCoinsIcon,
  titleNotEnoughFestivalCoins,
  titleSleighMoveComplete,
  titleSleighRacingComplete,
  checkinBottomBoxBase,
  titleoops,
} from "../../../utils/images";
import NearbyRanks from "./nearbyRanks";
const MOVE_MS = 3000;

const SleighGame = () => {
  const { userInfo, userId, userToken, refreshApi, disable, setDisable } =
    useContext(ApiContext);
  const [alert, setAlert] = useState(false);
  const [popup, setPopup] = useState(null);
  const [eventPopup, setEventPopup] = useState(null);
  const [rewardOpen, setRewardOpen] = useState(false);
  const [input, setInput] = useState(1);
  const [error, setError] = useState("");
  const [moving, setMoving] = useState(false);
  const timerRef = useRef(null);
  const gamePoints = Number(userInfo?.coinAvailable) || 0;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const showPopup = (popupHead, popupBody, headText) => {
    setPopup({ popupHead, popupBody, headText });
    setAlert(true);
    overFlowHidden();
  };

  const formatCount = (value) => Number(value || 0).toLocaleString("en-US");

  const renderRewards = (rewardList = []) => {
    if (!rewardList.length) return "no reward";
    return rewardList.map((reward, index) => (
      <div
        style={{
          backgroundImage: `url(${checkinBottomBoxBase})`,
          backgroundSize: "100% 100%",
        }}
        className="w-[30%] h-[20vw] pt-1 pb-1 gap-1 flex flex-col items-center justify-center text-[1.5vw] leading-[1] f-tangosansitalic text-[#b7100d]"
        key={`${reward?.desc}-${index}`}
      >
        <img
          src={rewardImages(reward?.desc)}
          alt=""
          className="inline w-[9vw] h-auto"
          onError={rewardImageError}
        />
        <span className="text-center flex items-center justify-center w-full px-1">
          {formatRewardLabel(reward)}
        </span>
      </div>
    ));
  };

  const showSuccessPopup = (data) => {
    const rewards = renderRewards(data?.rewardList);
    const distance = formatCount(data?.addDistance);
    const total = formatCount(data?.totalDistance);
    const moves = Number(data?.playCount) || 1;

    if (moves > 1) {
      showPopup(
        titleSleighRacingComplete,
        <div className="flex flex-col items-center justify-center">
          Amazing ride! You've completed {formatCount(moves)} moves and traveled{" "}
          {distance}m, reaching a total of {total}m ! And you have won{" "}
          <div className="flex items-center justify-center w-full h-[30vw] overflow-scroll gap-1 flex-wrap">
            {" "}
            {rewards}
          </div>
        </div>,
      );
      return;
    }

    if (Number(data?.kmRewardCount) > 0) {
      showPopup(
        titleSleighMoveComplete,
        <div className="flex flex-col items-center justify-center">
          Your sleigh traveled {distance}m ! and reached a 1000m milestone.
          You've earned{" "}
          <div className="flex items-center justify-center w-full h-[20vw] overflow-scroll gap-1 flex-wrap">
            {" "}
            {rewards}
          </div>{" "}
          Total distance: {total}m. Keep racing for more festive surprises!
        </div>,
      );
      return;
    }

    showPopup(
      titleSleighMoveComplete,
      <div className="flex flex-col items-center justify-center">
        Your sleigh traveled {distance}m ! and you've earned{" "}
        <div className="flex items-center justify-center w-full h-[20vw] overflow-scroll gap-1 flex-wrap">
          {" "}
          {rewards}
        </div>{" "}
        Total distance: {total}m. Keep racing for more festive surprises!
      </div>,
    );
  };

  const closeEventPopup = () => {
    overFlowAuto();
    setEventPopup(null);
  };

  const playSleighGame = () => {
    if (disable || gamePoints < 1) return;
    const ended = endedPopupType("sleigh");
    if (ended) {
      setEventPopup(ended);
      overFlowHidden();
      return;
    }
    const raw = String(input ?? "").trim();
    const count = Number(raw);
    if (!/^\d+$/.test(raw) || count < 1 || count > 999) {
      showPopup(
        null,
        "Please enter a whole number between 1 and 999 to start Sleigh Racing.",
        "Invalid Move Count",
      );
      return;
    }
    if (count > gamePoints) {
      showPopup(
        titleNotEnoughFestivalCoins,
        <span>
          Oops! You don’t have enough Festival Coins{" "}
          <img
            src={festivalCoinsIcon}
            alt=""
            className="mx-[1vw] inline h-[4vw] w-auto align-middle"
          />
          to play. Send more event gifts to earn Festival Coins and try again
        </span>,
      );
      return;
    }
    setDisable(true);
    setMoving(true);
    const started = Date.now();
    const finish = (done) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(
        () => {
          setMoving(false);
          done();
        },
        Math.max(0, MOVE_MS - (Date.now() - started)),
      );
    };
    callApi(
      `${baserUrl}api/activity/v2/newYearCarnival/sleigh/play?playCount=${count}`,
      userId,
      userToken,
    )
      .then((response) => {
        finish(() => {
          if (response.msg === "success") {
            refreshApi();
            showSuccessPopup(response?.data);
            return;
          }
          if (response.msg === "GAME_POINT_NOT_ENOUGH") {
            showPopup(
              titleNotEnoughFestivalCoins,
              <span>
                Oops! You don’t have enough Festival Coins{" "}
                <img
                  src={festivalCoinsIcon}
                  alt=""
                  className="mx-[1vw] inline h-[4vw] w-auto align-middle"
                />
                to play. Send more event gifts to earn Festival Coins and try
                again
              </span>,
            );
            return;
          }
          showPopup(
            titleoops,
            response?.msg || "Something went wrong. Please try again.",
          );
        });
      })
      .catch((error) => {
        finish(() => {
          showPopup(
            titleoops,
            error?.message || "Something went wrong. Please try again.",
          );
        });
      });
  };

  const closePopup = () => {
    overFlowAuto();
    setDisable(false);
    setAlert(false);
    setPopup(null);
    refreshApi();
    setInput(1);
  };
  return (
    <div>
      <GameAnimation playing={moving} />
      <NearbyRanks />
      <GameButtonSection
        disable={disable}
        setDisable={setDisable}
        input={input}
        setInput={setInput}
        error={error}
        setError={setError}
        playSleighGame={playSleighGame}
        gamePoints={gamePoints}
        onOpenRewards={() => setRewardOpen(true)}
      />
      {rewardOpen && <SleighRewards onClose={() => setRewardOpen(false)} />}
      {eventPopup && (
        <GeneralEventPopups type={eventPopup} closePopup={closeEventPopup} />
      )}
      {alert && popup && (
        <div className="overlay z-50">
          <div className="overlay-center">
            <GamePopup
              className="w-[100%]"
              popupHead={popup.popupHead}
              headText={popup.headText}
              popupBody={popup.popupBody}
              popupBodyClassName="text-white text-[4vw] f-tangosans"
              titleSmall={false}
              closePopup={closePopup}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SleighGame;
