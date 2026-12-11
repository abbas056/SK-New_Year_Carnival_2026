import React, { useContext, useEffect, useRef, useState } from "react";
import { Downloader, Parser, Player } from "svga.lite";
import GameButtons from "./gameButtons";
import GamePopup from "../../common/gamePopup";
import GeneralEventPopups, {
  endedPopupType,
} from "../../common/generalEventPopups";
import { ApiContext } from "../../api/services";
import { baserUrl } from "../../../baserUrl";
import {
  callApi,
  formatRewardLabel,
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../../js/helpers";
import {
  wishTree,
  wishMascot,
  wishTreeShake,
  checkinBottomBoxBase,
  titleNotEnoughWishChances,
  titleWishGranted,
  titleNewYearWishComplete,
  titleoops,
} from "../../../utils/images";

const SHAKE_MS = 4000;

const TreeShake = ({ play, onStart }) => {
  const canvasRef = useRef(null);
  const playerRef = useRef(null);
  const onStartRef = useRef(onStart);
  const [ready, setReady] = useState(false);
  onStartRef.current = onStart;

  useEffect(() => {
    const player = new Player(canvasRef.current);
    playerRef.current = player;
    player.$on("start", () => onStartRef.current?.());
    let dead = false;
    (async () => {
      const file = await new Downloader().get(wishTreeShake);
      const data = await new Parser().do(file);
      if (dead) return;
      await player.mount(data);
      player.clear();
      setReady(true);
    })().catch(() => {});
    return () => {
      dead = true;
      player.destroy();
    };
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!ready || !player) return;
    if (play) player.start();
    else player.clear();
  }, [play, ready]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${play ? "" : "invisible"}`}
    />
  );
};

const WishGame = () => {
  const { userInfo, userId, userToken, refreshApi, disable, setDisable } =
    useContext(ApiContext);
  const [alert, setAlert] = useState(false);
  const [popup, setPopup] = useState(null);
  const [eventPopup, setEventPopup] = useState(null);
  const [input, setInput] = useState(1);
  const [shaking, setShaking] = useState(false);
  const [shakeReady, setShakeReady] = useState(false);
  const timerRef = useRef(null);
  const chances = Number(userInfo?.wishInfo?.wishAvailable) || 0;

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
        className="w-[30%] h-[20vw] pt-1 px-1 pb-1 gap-1 flex flex-col items-center justify-center text-[1.5vw] leading-[1] f-tangosansitalic text-[#b7100d]"
        key={`${reward?.desc}-${index}`}
      >
        <img
          src={rewardImages(reward?.desc === "Gems" ? "gems" : reward?.desc)}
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
    const wishes = Number(data?.playCount) || Number(input) || 1;
    // API: unlockedBags holds the bag count value(s), e.g. [4] → show 4
    const rawBags = data?.unlockedBags;
    const bags = (
      Array.isArray(rawBags) ? rawBags : rawBags != null ? [rawBags] : []
    ).reduce((sum, bag) => {
      if (bag == null) return sum;
      if (typeof bag === "object") {
        return sum + (Number(bag.count ?? bag.bagSeq ?? bag.id) || 0);
      }
      return sum + (Number(bag) || 0);
    }, 0);
    const gemsTotal = Number(data?.gemsTotal) || 0;
    const rewardList = [...(data?.rewardList || [])];
    const hasGemsReward = rewardList.some(
      (reward) => String(reward?.desc || "").toLowerCase() === "gems",
    );
    if (gemsTotal > 0 && !hasGemsReward) {
      rewardList.unshift({ desc: "Gems", count: gemsTotal });
    }
    const level = data?.finalLevel ?? "-";
    const batch = wishes > 1;
    const hasUnlock = bags > 0;
    const intro = batch
      ? `Amazing! You've successfully completed ${formatCount(wishes)} wishes! You've received`
      : "Congratulations! Your New Year Wish has been granted! You've received";
    const bagLine = hasUnlock
      ? `along with ${formatCount(bags)} Bean Bag${bags > 1 ? "s" : ""} that you can send as gifts to your viewers!`
      : "";
    const ending = hasUnlock
      ? `Current Wish Pool: Lv. ${level}. Keep making wishes to unlock more festive surprises, and don't forget to send your Bean Bags!`
      : `Current Wish Pool: Lv. ${level}. ${
          batch
            ? "Keep wishing to unlock more festive surprises and don't forget to claim your Bean Bag!"
            : "Keep making wishes for more exciting rewards and don't forget to claim your Bean Bag!"
        }`;

    showPopup(
      batch ? titleNewYearWishComplete : titleWishGranted,
      <div className="flex flex-col items-center justify-center">
        {intro}
        <div className="flex items-center justify-center w-full h-[30vw] overflow-y-auto gap-1 flex-wrap my-1">
          {renderRewards(rewardList)}
        </div>
        {bagLine} {ending}
      </div>,
    );
  };

  const showNotEnough = () => {
    showPopup(
      titleNotEnoughWishChances,
      "You don't have enough wishing chances to make your wishes! Receive more event gifts to earn additional wishing chances and continue your New Year Wishes adventure!",
    );
  };

  const closeEventPopup = () => {
    overFlowAuto();
    setEventPopup(null);
  };

  const playWish = () => {
    if (disable || chances < 1) return;
    const ended = endedPopupType("wish");
    if (ended) {
      setEventPopup(ended);
      overFlowHidden();
      return;
    }
    const raw = String(input).trim();
    const count = Number(raw);
    if (!/^\d+$/.test(raw) || count < 1 || count > 999) {
      showPopup(
        null,
        "Please enter a whole number between 1 and 999 to make your New Year Wishes.",
        "Invalid Wish Count!",
      );
      return;
    }
    if (count > chances) {
      showNotEnough();
      return;
    }

    setDisable(true);
    setShakeReady(false);
    setShaking(true);
    const started = Date.now();
    const finish = (done) => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(
        () => {
          setShakeReady(false);
          setShaking(false);
          done();
        },
        Math.max(0, SHAKE_MS - (Date.now() - started)),
      );
    };

    callApi(
      `${baserUrl}api/activity/v2/newYearCarnival/wish/play?playCount=${count}`,
      userId,
      userToken,
    )
      .then((response) => {
        finish(() => {
          if (response.msg === "success") showSuccessPopup(response?.data);
          else if (response.msg === "GAME_POINT_NOT_ENOUGH") showNotEnough();
          else {
            showPopup(
              titleoops,
              response?.msg || "Something went wrong. Please try again.",
            );
          }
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
    <>
      <div className="flex items-end justify-center w-[80%] h-[50vw] m-auto">
        <img className="w-[20vw] h-auto" src={wishMascot} alt="wishMascot" />
        <div className="relative w-[70%] h-full">
          <img
            className={`absolute inset-0 h-full w-full ${shakeReady ? "invisible" : ""}`}
            src={wishTree}
            alt="wishTree"
          />
          <TreeShake play={shaking} onStart={() => setShakeReady(true)} />
        </div>
      </div>
      <GameButtons
        input={input}
        setInput={setInput}
        disable={disable || chances < 1}
        playWish={playWish}
        chances={chances}
      />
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
              popupBodyClassName="text-white text-[3vw] f-tangosans"
              titleSmall={false}
              closePopup={closePopup}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default WishGame;
