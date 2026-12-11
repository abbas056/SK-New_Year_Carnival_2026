import { useContext, useEffect } from "react";
import { ApiContext } from "../api/services";
import {
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../js/helpers";
import {
  titleDailyCheckin,
  gamePopupBg,
  goldenBaseSteric,
  yellowPillBase,
  bluePillBase,
  greenPillBase,
  yellowTick,
  redPillBase,
  checkinTopBoxBase,
  checkinBottomBoxBase,
} from "../../utils/images";
import CrossButton from "./crossButton";

const RewardImg = ({ name, className }) => (
  <img
    src={rewardImages(name)}
    alt=""
    className={className}
    onError={rewardImageError}
  />
);

const BEAN_GOAL = 500;
const EVENT_DAYS = Array.from({ length: 16 }, (_, i) => i + 1);

/** Repeating 5-check-in cycle from Daily Check-In doc */
const CYCLE = [
  "Blazing frame",
  "Phoenix entrance",
  "Victorious frame",
  "Merry Christmas room skin",
  "Royal Carriage entrance",
];

/** Milestone rewards from Daily Check-In doc */
const MILESTONES = [
  {
    need: 3,
    daysLabel: "3 Days",
    name: "Snowy Sleigh room skin (New)",
    duration: 3,
    key: "milestone3Sent",
  },
  {
    need: 7,
    daysLabel: "7 Days",
    name: "Christmas Bell Frame (New)",
    duration: 5,
    key: "milestone7Sent",
  },
  {
    need: 14,
    daysLabel: "14 Days",
    name: "Snowy Sleigh Frame (New)",
    duration: 7,
    key: "milestone14Sent",
  },
];

const cycleReward = (signDays) => {
  if (signDays < 1) return CYCLE[0];
  return CYCLE[(signDays - 1) % CYCLE.length];
};

const Pill = ({ bg, className = "", children }) => (
  <div
    className={`flex items-center justify-center ${className}`}
    style={{ backgroundImage: `url("${bg}")`, backgroundSize: "100% 100%" }}
  >
    {children}
  </div>
);

const DailyCheckinPopup = ({ onClose }) => {
  const { userInfo } = useContext(ApiContext) || {};
  const signedToday = !!userInfo?.signedToday;
  const signDays = userInfo?.signDays ?? 0;
  const todayBeans = Math.min(userInfo?.todaySignBeans ?? 0, BEAN_GOAL);
  const done = signedToday || todayBeans >= BEAN_GOAL;
  const dailyRewardDay = signedToday ? signDays : signDays + 1;
  const dailyRewardName = cycleReward(dailyRewardDay);

  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  return (
    <div className="overlay z-50">
      <div className="overlay-center">
        <div
          className="relative flex w-full flex-col items-center px-[8%] pb-[25vw] pt-[20vw]"
          style={{
            backgroundImage: `url("${gamePopupBg}")`,
            backgroundSize: "100% 100%",
          }}
        >
          <img
            src={titleDailyCheckin}
            alt="Daily Check-In"
            className="absolute -top-[6vw] h-auto w-[68%]"
          />
          <CrossButton
            onClick={onClose}
            buttonclasses="absolute -top-[4vw] right-[4vw] z-10"
            imgClasses="w-[10vw] h-auto"
          />

          {/* Daily task top box */}
          <div
            className="relative mt-[1vw] flex h-[28vw] w-[80%] items-center px-[10vw] pt-[5vw] text-[#b70e0d]"
            style={{
              backgroundImage: `url("${checkinTopBoxBase}")`,
              backgroundSize: "100% 100%",
            }}
          >
            <div className="flex w-[48%] flex-col items-center justify-center">
              <p className="text-center text-[2vw] f-tangosans font-normal leading-[1]">
                Send <b>{BEAN_GOAL} Beans</b>
                <br />
                in event gifts today
              </p>
              <Pill
                bg={greenPillBase}
                className="h-[7vw] w-[20vw] text-[2.2vw] font-bold text-white f-tangosansitalic"
              >
                {done ? (
                  <>
                    <img src={yellowTick} alt="" className="w-[3vw]" />
                    Completed
                  </>
                ) : (
                  `${todayBeans}/${BEAN_GOAL}`
                )}
              </Pill>
            </div>

            <div className="flex w-[50%] items-center justify-center gap-[1vw]">
              <p className="text-right text-[2.5vw] leading-[1] f-tangosansitalic font-normal">
                Reward
                <br />1 Day
              </p>
              <RewardImg name={dailyRewardName} className="w-[10vw]" />
            </div>
          </div>

          {/* Calendar */}
          <Pill
            bg={goldenBaseSteric}
            className="mt-[1vw] h-[16vw] w-[70%] text-[2.6vw] font-normal text-[#b70e0d] f-tangosans pb-1"
          >
            December {signDays} Days Checked In
          </Pill>
          <div className="mt-[2vw] grid w-[85%] grid-cols-8 gap-[0.5vw]">
            {EVENT_DAYS.map((day, i) => {
              const checked = i < signDays;
              return (
                <Pill
                  key={day}
                  bg={checked ? yellowPillBase : bluePillBase}
                  className="relative h-[6vw] w-[8.5vw] pt-1 text-[2.7vw] font-bold text-[#7a1a0f] f-sourceSerifPro"
                >
                  {checked && (
                    <img
                      src={yellowTick}
                      alt=""
                      className="-ml-[1vw] h-auto w-[3.5vw]"
                    />
                  )}
                  {day}
                </Pill>
              );
            })}
          </div>

          {/* Milestones */}
          <Pill
            bg={goldenBaseSteric}
            className="mt-[1vw] h-[16vw] w-[60%] text-[2.6vw] font-normal text-[#b70e0d] f-tangosans pb-1"
          >
            Cumulative Rewards
          </Pill>
          <div className="flex w-[86%] items-start justify-around">
            {MILESTONES.map((m) => {
              const received = !!userInfo?.[m.key] || signDays >= m.need;
              const progress = Math.min(signDays, m.need);
              return (
                <div
                  key={m.need}
                  className="relative flex flex-col items-center justify-center px-[2vw] pb-[2vw] pt-[4vw]"
                  style={{
                    backgroundImage: `url("${checkinBottomBoxBase}")`,
                    backgroundSize: "100% 100%",
                    width: "35%",
                    height: "24vw",
                  }}
                >
                  <Pill
                    bg={redPillBase}
                    className="absolute left-0 right-0 -top-[1vw] z-[1] m-auto h-[6vw] w-[60%] text-[2.4vw] font-bold text-white f-sourceSerifPro"
                  >
                    {m.daysLabel}
                  </Pill>
                  <RewardImg name={m.name} className="w-[11vw] h-auto" />
                  <p className="w-[80%] text-center text-[2vw] font-semibold leading-[1.2] text-[#b70e0d] f-tangosans">
                    {m.name}
                  </p>
                  <Pill
                    bg={greenPillBase}
                    className="absolute bottom-0 left-1/2 z-[1] flex h-[6vw] w-[70%] -translate-x-1/2 translate-y-1/2 gap-[1vw] text-[2vw] font-normal text-[#e5d8b3] f-tangosansitalic"
                  >
                    {received ? (
                      <div className="flex items-center justify-center font-normal text-[#e5d8b3]">
                        <img
                          src={yellowTick}
                          alt=""
                          className="-ml-1 w-[3vw]"
                        />
                        Received
                      </div>
                    ) : (
                      `${progress}/${m.need}`
                    )}
                  </Pill>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyCheckinPopup;
