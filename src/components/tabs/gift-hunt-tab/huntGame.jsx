import React, { useContext, useEffect, useRef, useState } from "react";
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
  giftHuntTile,
  grandHuntTile,
  giftHuntTileOpened,
  giftHuntGift,
  checkinBottomBoxBase,
  titleHiddenGiftFound,
  titleAutoExploreComplete,
  titleNotEnoughChristmasCookies,
  titleNotEnoughJalebi,
  titleExplorationComplete,
  titleoops,
} from "../../../utils/images";

const TILES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const CARD_MS = 900;
const GIFT_MS = 1300;
const STAGGER_MS = 200;
const PREVIEW_MAX = 4;

const asTiles = (value) =>
  Array.isArray(value) ? value.map((id) => Number(id)) : [];

const rewardSrc = (desc) =>
  rewardImages(
    String(desc || "")
      .replace(/\s*\(New\)/gi, "")
      .trim(),
  );

const HuntGame = ({
  pool,
  boardImage,
  gridWidth,
  flipCard,
  flipGift,
  hint,
}) => {
  const isGiftHunt = pool === "gift";
  const poolType = isGiftHunt ? 1 : 2;
  const mapKey = isGiftHunt ? "giftHuntMap" : "grandHuntMap";
  const foodKey = isGiftHunt ? "cookieCount" : "jalebiCount";
  const { userInfo, userId, userToken, refreshApi, disable, setDisable } =
    useContext(ApiContext);

  const serverTiles = asTiles(userInfo?.[mapKey]?.exploredTiles);
  const serverKey = serverTiles.join(",");
  const serverFood = Number(
    userInfo?.[foodKey] ?? userInfo?.[mapKey]?.foodCount ?? 0,
  );

  const [exploredOverride, setExploredOverride] = useState(null);
  const [foodLeft, setFoodLeft] = useState(null);
  const [flipping, setFlipping] = useState({});
  const [busy, setBusy] = useState(false);
  const [alert, setAlert] = useState(false);
  const [popup, setPopup] = useState(null);
  const [eventPopup, setEventPopup] = useState(null);

  const playingRef = useRef(false);
  const mountedRef = useRef(true);
  const timersRef = useRef([]);

  const explored = exploredOverride ?? serverTiles;
  const food = foodLeft ?? serverFood;
  const exploredSet = new Set(explored);

  useEffect(() => {
    if (playingRef.current) return;
    setExploredOverride(null);
  }, [serverKey]);

  useEffect(() => {
    setFoodLeft(null);
  }, [serverFood]);

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      if (mountedRef.current) fn();
    }, ms);
    timersRef.current.push(id);
  };

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      setDisable(false);
      overFlowAuto();
    };
  }, [setDisable]);

  const showPopup = (head, popupBody) => {
    setPopup({ ...head, popupBody });
    setAlert(true);
    overFlowHidden();
  };

  const formatCount = (value) => Number(value || 0).toLocaleString("en-US");

  const groupedRewards = (rewardList = []) => {
    const totals = new Map();
    rewardList.forEach((reward) => {
      const desc = reward?.desc || "Reward";
      totals.set(desc, (totals.get(desc) || 0) + Number(reward?.count || 0));
    });
    return [...totals.entries()].map(([desc, count]) => ({ desc, count }));
  };

  const renderRewards = (rewardList = []) => {
    const rewards = groupedRewards(rewardList);
    if (!rewards.length) return "a reward";
    return (
      <div className="my-1 flex max-h-[28vw] w-full flex-wrap items-center justify-center gap-1 overflow-y-auto">
        {rewards.map((reward) => (
          <div
            key={reward.desc}
            style={{
              backgroundImage: `url(${checkinBottomBoxBase})`,
              backgroundSize: "100% 100%",
            }}
            className="flex h-[20vw] w-[31%] flex-col items-center justify-center px-1.5 pt-1 text-[1.4vw] leading-[1] text-[#b7100d] f-tangosansitalic gap-1"
          >
            <img
              src={rewardSrc(reward.desc)}
              alt=""
              className="inline h-auto w-[9vw]"
              onError={rewardImageError}
            />
            <span className="flex w-full items-center justify-center px-0.5 text-center">
              {formatRewardLabel(reward)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const beanText = (rewardList = []) => {
    const total = rewardList
      .filter((reward) => reward?.desc === "Beans" || reward?.type === 1)
      .reduce((sum, reward) => sum + Number(reward?.count || 0), 0);
    return total > 0
      ? formatRewardLabel({ desc: "Beans", count: total })
      : "a hidden gift reward";
  };

  const showNotEnough = () => {
    showPopup(
      {
        popupHead: isGiftHunt
          ? titleNotEnoughChristmasCookies
          : titleNotEnoughJalebi,
      },
      isGiftHunt
        ? "You don't have enough Christmas Cookies to explore! Play Sleigh Racing to collect more Cookies and continue your Gift Hunt adventure!"
        : "You don't have enough Jalebi to explore! Play Sleigh Racing to collect more Jalebi and continue your Grand Hunt adventure!",
    );
  };

  const showSuccessPopup = (data, manual) => {
    const rewards = renderRewards(data?.rewardList);
    const progress = asTiles(data?.mapInfo?.exploredTiles).length;
    const hit = !!data?.hitGift;
    const maps = Number(data?.completedMaps) || 0;

    const body = (lines) => (
      <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto">
        {lines}
      </div>
    );

    if (!manual) {
      const foundGift = hit || maps > 0;
      showPopup(
        { popupHead: titleAutoExploreComplete },
        isGiftHunt
          ? body(
              <>
                Your Gift Hunt adventure is complete! You've used{" "}
                {formatCount(data?.exploredCount)} Christmas Cookies to explore
                tiles and successfully completed {formatCount(maps)} maps,
                earning {rewards}
                {foundGift
                  ? ` You've also discovered a hidden gift and received ${beanText(data?.rewardList)}!`
                  : ""}{" "}
                Current Map Progress: {progress}/9 tiles explored. Keep
                exploring to uncover more exciting surprises!
              </>,
            )
          : body(
              <>
                Your Grand Hunt adventure is complete! You've explored tiles
                using Jalebi and completed {formatCount(maps)} maps, and won{" "}
                {rewards} Current map progress: {progress}/9 tiles explored.
              </>,
            ),
      );
      return;
    }

    if (hit) {
      showPopup(
        { popupHead: titleHiddenGiftFound },
        body(
          isGiftHunt ? (
            <>
              Congratulations! You've discovered the hidden gift and won{" "}
              {rewards} A new map is now ready. Keep exploring for more festive
              surprises!
            </>
          ) : (
            <>
              Congratulations! You've discovered the hidden gift and won{" "}
              {rewards} A new Grand Hunt map is now ready. Keep exploring for
              more exciting rewards!
            </>
          ),
        ),
      );
      return;
    }

    showPopup(
      { popupHead: titleExplorationComplete },
      body(
        <>
          You've explored a tile and received {rewards} Current map progress:{" "}
          {progress}/9 tiles explored.{" "}
          {isGiftHunt
            ? "Keep exploring to find the hidden gift!"
            : "Keep exploring to discover the hidden gift!"}
        </>,
      ),
    );
  };

  const settle = (data) => {
    setFlipping({});
    setExploredOverride(asTiles(data?.mapInfo?.exploredTiles));
    if (data?.remainFood != null) setFoodLeft(Number(data.remainFood));
  };

  const fail = (response) => {
    playingRef.current = false;
    setFlipping({});
    const code = response?.errorCode;
    const msg = response?.msg;
    if (code === 1033008 || msg === "FOOD_NOT_ENOUGH") {
      showNotEnough();
      return;
    }
    if (code === 1033009 || msg === "TILE_ALREADY_EXPLORED") {
      playingRef.current = false;
      refreshApi();
      showPopup(
        { popupHead: titleoops },
        "This tile has already been explored.",
      );
      return;
    }
    showPopup(
      { popupHead: titleoops },
      msg || "Something went wrong. Please try again.",
    );
  };

  const previewSteps = (before, data) => {
    const opened = new Set(before);
    const finalTiles = asTiles(data?.mapInfo?.exploredTiles);
    const maps = Number(data?.completedMaps) || 0;
    const hit = !!data?.hitGift || maps > 0;
    const closed = TILES.filter((id) => !opened.has(id));
    const opening =
      maps > 0
        ? closed
        : finalTiles.filter((id) => !opened.has(id)).sort((a, b) => a - b);
    return opening.slice(0, PREVIEW_MAX).map((id, index, list) => ({
      id,
      gift: hit && index === list.length - 1,
    }));
  };

  const play = (tileIndex) => {
    const ended = endedPopupType(pool);
    if (ended) {
      setEventPopup(ended);
      overFlowHidden();
      return;
    }
    if (busy || disable || playingRef.current) return;
    if (!userInfo?.userId) return;
    if (tileIndex && exploredSet.has(tileIndex)) return;
    if (food < 1) {
      showNotEnough();
      return;
    }

    const before = explored.slice();
    playingRef.current = true;
    setBusy(true);
    setDisable(true);
    clearTimers();
    const started = Date.now();
    if (tileIndex) setFlipping({ [tileIndex]: flipCard });

    const query = tileIndex
      ? `explore?poolType=${poolType}&tileIndex=${tileIndex}`
      : `autoExplore?poolType=${poolType}`;

    callApi(
      `${baserUrl}api/activity/v2/newYearCarnival/hunt/${query}`,
      userId,
      userToken,
    )
      .then((response) => {
        if (!mountedRef.current) return;
        const ok = response?.errorCode === 0 || response?.msg === "success";
        if (!ok) {
          const wait = tileIndex
            ? Math.max(0, 400 - (Date.now() - started))
            : 0;
          later(() => fail(response), wait);
          return;
        }
        const data = response.data || {};
        if (tileIndex) {
          const gift = !!data.hitGift;
          if (gift) setFlipping({ [tileIndex]: flipGift });
          const wait = gift
            ? GIFT_MS
            : Math.max(0, CARD_MS - (Date.now() - started));
          later(() => {
            settle(data);
            showSuccessPopup(data, true);
          }, wait);
          return;
        }
        const steps = previewSteps(before, data);
        if (!steps.length) {
          settle(data);
          showSuccessPopup(data, false);
          return;
        }
        steps.forEach((step, index) => {
          later(() => {
            setFlipping((current) => ({
              ...current,
              [step.id]: step.gift ? flipGift : flipCard,
            }));
          }, index * STAGGER_MS);
        });
        const hasGift = steps.some((step) => step.gift);
        const total =
          (steps.length - 1) * STAGGER_MS + (hasGift ? GIFT_MS : CARD_MS);
        later(() => {
          settle(data);
          showSuccessPopup(data, false);
        }, total);
      })
      .catch((error) => {
        later(
          () => {
            playingRef.current = false;
            setFlipping({});
            showPopup(
              { popupHead: titleoops },
              error?.message || "Something went wrong. Please try again.",
            );
          },
          tileIndex ? Math.max(0, 400 - (Date.now() - started)) : 0,
        );
      });
  };

  const closeEventPopup = () => {
    overFlowAuto();
    setEventPopup(null);
  };

  const closePopup = () => {
    overFlowAuto();
    playingRef.current = false;
    setBusy(false);
    setDisable(false);
    setAlert(false);
    setPopup(null);
    refreshApi();
  };

  return (
    <div>
      <div
        className="m-auto flex items-center justify-center pt-4"
        style={{
          backgroundImage: `url("${boardImage}")`,
          backgroundSize: "100% 100%",
          width: "90%",
          height: "80vw",
        }}
      >
        <div
          className="m-auto flex flex-wrap items-center justify-center"
          style={{ width: gridWidth }}
        >
          {TILES.map((id) => {
            const open = exploredSet.has(id);
            const noFood = food < 1;
            const locked = open || busy || disable || noFood;
            return (
              <button
                type="button"
                key={id}
                disabled={locked}
                onClick={() => {
                  if (!locked) play(id);
                }}
                className={`relative flex h-1/3 w-1/3 items-center justify-center ${locked ? "pointer-events-none" : ""}`}
                aria-label={open ? `Explored tile ${id}` : `Explore tile ${id}`}
              >
                {flipping[id] ? (
                  <img
                    key={`${id}-${flipping[id]}`}
                    src={flipping[id]}
                    alt=""
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <>
                    <img
                      src={
                        open
                          ? giftHuntTileOpened
                          : isGiftHunt
                            ? giftHuntTile
                            : grandHuntTile
                      }
                      alt=""
                      className={!open && noFood ? "grayscale" : ""}
                      style={{ width: "100%", height: "100%" }}
                    />
                    {open && (
                      <img
                        src={giftHuntGift}
                        alt=""
                        className="pointer-events-none absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-[54%]"
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <GameButtons
        pool={pool}
        text={hint}
        explored={explored.length}
        disabled={busy || disable || food < 1}
        onExplore={() => play()}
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
              closePopup={closePopup}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HuntGame;
