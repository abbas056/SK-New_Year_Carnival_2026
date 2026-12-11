import { gamePopupBg, gamePopupTitleBig } from "../../utils/images";
import CrossButton from "./crossButton";

/** After 23:59:59 UTC on 31 December 2026. */
const EVENT_END_UTC = Date.UTC(2027, 0, 1, 0, 0, 0);

const POPUPS = {
  carnival: {
    title: "New Year Carnival Has Ended!",
    message:
      "The New Year Carnival has officially ended! Sleigh Racing and New Year Wishes are no longer available. Thank you for being part of this festive celebration! Visit the event page to check the final leaderboard results!",
  },
  exploration: {
    title: "Exploration Period Has Ended!",
    message:
      "The New Year Carnival exploration period has officially ended! New Year Gift Hunt and Grand Hunt are no longer available, and unused exploration materials have expired. Thank you for joining the adventure! Visit the event page to check the final leaderboard results!",
  },
};

export const endedPopupType = (action, now = Date.now()) => {
  if (now < EVENT_END_UTC) return null;
  if (action === "sleigh" || action === "wish") return "carnival";
  if (action === "gift" || action === "grand") return "exploration";
  return null;
};

const GeneralEventPopups = ({ type, closePopup }) => {
  const popup = POPUPS[type];
  if (!popup) return null;

  return (
    <div className="overlay z-50">
      <div className="overlay-center">
        <div
          className="relative flex w-full items-center justify-center"
          style={{
            backgroundImage: `url(${gamePopupBg})`,
            backgroundSize: "100% 100%",
            height: "auto",
            paddingTop: "18vw",
            paddingBottom: "18vw",
          }}
        >
          <div
            className="absolute -top-[10vw] left-1/2 z-[1] flex w-[78%] -translate-x-1/2 items-center justify-center px-[16%] pb-[3vw] pt-[10vw] text-center"
            style={{
              backgroundImage: `url(${gamePopupTitleBig})`,
              backgroundSize: "100% 100%",
              aspectRatio: "407 / 171",
            }}
          >
            <span className="f-sourceSerifPro text-[3.4vw] font-bold leading-[1.05] text-[#fae6c2]">
              {popup.title}
            </span>
          </div>
          <div className="flex h-[60vw] w-[65%] items-center justify-center text-center text-[3.2vw] leading-snug text-white f-tangosans">
            {popup.message}
          </div>
          <CrossButton
            onClick={closePopup}
            buttonclasses="absolute -top-[5vw] right-[3vw] z-10"
            imgClasses="w-[10vw] h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralEventPopups;
