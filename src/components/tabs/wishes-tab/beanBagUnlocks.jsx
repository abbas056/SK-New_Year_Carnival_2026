import React, { useContext } from "react";
import {
  beanBagUnlocksTitle,
  wishRewardsPanelBase,
  wishShareBase,
  wishLock,
  pendingNextStreamBase,
  innerBox,
  wishesCountBg,
  beanBag,
  wishdistanceBase,
} from "../../../utils/images";
import { ApiContext } from "../../api/services";
import wishesRewardPopup from "../../../js/wishesRewards.json";

const parseCount = (value) =>
  Number(String(value ?? "").replace(/,/g, "")) || 0;

const packetMatches = (packet, row, index) => {
  if (packet == null) return false;
  const beans = parseCount(row.beans);
  const shares = parseCount(row.shares);
  if (typeof packet === "number" || typeof packet === "string") {
    const value = parseCount(packet);
    return value === beans || value === shares || value === index + 1;
  }
  const bagSeq = Number(packet.bagSeq);
  if (bagSeq > 0 && bagSeq === index + 1) return true;
  const packetBeans = parseCount(
    packet.amount ??
      packet.beans ??
      packet.beanCount ??
      packet.beansPerBag ??
      packet.bean,
  );
  const packetShares = parseCount(
    packet.count ?? packet.shares ?? packet.shareCount,
  );
  return (
    (packetBeans > 0 && packetBeans === beans) ||
    (packetShares > 0 && packetShares === shares)
  );
};

const BeanBagUnlocks = () => {
  const { userInfo } = useContext(ApiContext);
  const wishInfo = userInfo?.wishInfo;
  const pending = wishInfo?.pendingRedPackets ?? [];
  const wishCompleted = Number(wishInfo?.wishCompleted) || 0;
  const wishesBox = (
    rewImg,
    wishesCount,
    beanCount,
    shares,
    pendingBag,
    unlocked,
  ) => {
    const status = pendingBag
      ? "Pending next stream"
      : unlocked
        ? "Unlocked"
        : "Locked";
    return (
      <div
        key={wishesCount}
        className="relative m-auto"
        style={{ width: "45%", height: "22vw" }}
      >
        <div
          className={`relative flex h-full w-full items-center justify-center m-auto ${unlocked ? "" : "grayscale"}`}
          style={{
            backgroundImage: `url("${innerBox}")`,
            backgroundSize: "100% 100%",
          }}
        >
          <div className="flex items-center justify-center m-auto gap-2">
            <img className="w-[10vw] h-auto" src={rewImg} alt="reward" />
            <div className="flex flex-col items-center justify-center m-auto text-[2vw]">
              <span
                className="flex items-center justify-center m-auto f-sourceSerifPro text-[#fbdab7]"
                style={{
                  backgroundImage: `url("${wishesCountBg}")`,
                  width: "16vw",
                  height: "7vw",
                  backgroundSize: "100% 100%",
                }}
              >
                {wishesCount} Wishes
              </span>
              <span
                className="flex items-center justify-center m-auto f-sourceSerifPro text-[#b70e0d]"
                style={{
                  backgroundImage: `url("${wishdistanceBase}")`,
                  width: "16vw",
                  height: "5vw",
                  backgroundSize: "100% 100%",
                }}
              >
                {beanCount} Beans
              </span>
              <span
                className="flex items-center justify-center m-auto f-tangosansitalic tex-[#fbdab7]"
                style={{
                  backgroundImage: `url("${wishShareBase}")`,
                  width: "16vw",
                  height: "6vw",
                  backgroundSize: "100% 100%",
                }}
              >
                {shares} Shares
              </span>
            </div>
          </div>
          <div
            className="absolute left-0 right-0 -bottom-2 flex items-center justify-center m-auto f-tangosansitalic font-semibold text-[#b70e0d] text-[1.8vw]"
            style={{
              backgroundImage: `url("${pendingNextStreamBase}")`,
              width: "75%",
              height: "5vw",
              backgroundSize: "100% 100%",
            }}
          >
            {status}
          </div>
        </div>
        {!unlocked && (
          <img
            src={wishLock}
            alt="lock"
            className="w-[16vw] h-auto absolute top-0 left-0 z-20"
          />
        )}
      </div>
    );
  };
  return (
    <div
      className="relative flex items-center justify-center m-auto pt-6"
      style={{
        backgroundImage: `url("${wishRewardsPanelBase}")`,
        width: "100%",
        height: "80vw",
        backgroundSize: "100% 100%",
      }}
    >
      <img
        src={beanBagUnlocksTitle}
        className="w-[70%] h-auto absolute -top-2 left-0 right-0 m-auto"
        alt="Bean Bag Unlocks Title"
      />
      <div className="flex items-center justify-center m-auto w-[70%] flex-wrap gap-2">
        {wishesRewardPopup.beanBags.rows.map((row, index) => {
          const pendingBag = pending.some((packet) =>
            packetMatches(packet, row, index),
          );
          const unlocked =
            pendingBag || wishCompleted >= parseCount(row.wishes);
          return wishesBox(
            beanBag,
            row.wishes,
            row.beans,
            row.shares,
            pendingBag,
            unlocked,
          );
        })}
      </div>
    </div>
  );
};

export default BeanBagUnlocks;
