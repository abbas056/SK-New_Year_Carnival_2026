import { useContext, useEffect, useRef, useState } from "react";
import "./App.scss";
import MainTabs from "./components/main-tab-buttons/mainTabs";
import GiftHuntTab from "./components/tabs/gift-hunt-tab/giftHuntTab";
import RankingsTab from "./components/tabs/rankings-tab/rankingsTab";
import SleightTab from "./components/tabs/sleigh-tab/sleightTab";
import WishesTab from "./components/tabs/wishes-tab/wishesTab";
import { GiftSubTabContext, TabContext } from "./tabContext";
import { header } from "./utils/images";
import Footer from "./components/common/footer";
import GuidePopup from "./components/common/guide-popup";
import DailyCheckinPopup from "./components/common/dailyCheckin-popup";
import LanguageBar from "./components/common/LanguageBar";
import ScrollToTop from "./components/common/ScrollToTop";
import { ApiContext } from "./components/api/services";
import { overFlowAuto, overFlowHidden } from "./js/helpers";
import {
  sleighBg,
  giftHuntBg,
  grandHuntBg,
  wishesBg,
  rankingsBg,
  guideBtn,
  checkInBtn,
} from "./utils/images";

const TAB_CONTENT = {
  sleigh: SleightTab,
  gift: GiftHuntTab,
  wishes: WishesTab,
  rankings: RankingsTab,
};

const FADE_MS = 300;

const pageBg = (page, sub) => {
  if (page === "gift") return sub === "grand" ? grandHuntBg : giftHuntBg;
  if (page === "wishes") return wishesBg;
  if (page === "rankings") return rankingsBg;
  return sleighBg;
};

function App() {
  const { disable } = useContext(ApiContext);
  const [tab, setTabState] = useState("sleigh");
  const [shown, setShown] = useState("sleigh");
  const [giftSubTab, setGiftSubTabState] = useState("gift");
  const [shownGift, setShownGift] = useState("gift");
  const [fade, setFade] = useState(false);
  const [subFade, setSubFade] = useState(false);
  const [language, setLanguage] = useState("English");
  const [guideOpen, setGuideOpen] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const selectedRef = useRef("sleigh");
  const giftRef = useRef("gift");
  const timerRef = useRef(null);
  const subTimerRef = useRef(null);
  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      clearTimeout(subTimerRef.current);
    },
    [],
  );

  const setGiftSubTab = (next) => {
    if (disable || next === giftRef.current) return;
    giftRef.current = next;
    setGiftSubTabState(next);
    setSubFade(true);
    clearTimeout(subTimerRef.current);
    subTimerRef.current = setTimeout(() => {
      setShownGift(next);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setSubFade(false));
      });
    }, FADE_MS);
  };

  const setTab = (next) => {
    if (disable || next === selectedRef.current) return;
    selectedRef.current = next;
    setTabState(next);
    setFade(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShown(next);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setFade(false));
      });
    }, FADE_MS);
  };

  const openGuide = () => {
    if (disable) return;
    setGuideOpen(true);
    overFlowHidden();
  };

  const closeGuide = () => {
    setGuideOpen(false);
    overFlowAuto();
  };

  const openCheckIn = () => {
    if (disable) return;
    setCheckInOpen(true);
    overFlowHidden();
  };

  const closeCheckIn = () => {
    setCheckInOpen(false);
    overFlowAuto();
  };

  const ActiveTab = TAB_CONTENT[shown];
  const bgStyle = {
    backgroundSize: "100% 100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <TabContext.Provider value={{ tab, setTab }}>
      <GiftSubTabContext.Provider
        value={{ giftSubTab, shownGift, subFade, setGiftSubTab }}
      >
        <div className="App relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              ...bgStyle,
              backgroundImage: `url("${pageBg(shown, shownGift)}")`,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              ...bgStyle,
              backgroundImage: `url("${pageBg(tab, giftSubTab)}")`,
              opacity: fade || subFade ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease`,
            }}
          />
          <div className="relative">
            <LanguageBar language={language} setLanguage={setLanguage} />
            <img
              className="w-full h-[60vw]"
              src={header}
              alt="New Year Carnival"
            />
            <button
              type="button"
              disabled={disable}
              className={`absolute top-[42vw] left-[2vw] w-[25vw] h-[12vw] ${disable ? "pointer-events-none" : ""}`}
              onClick={openCheckIn}
            >
              <img className="h-full w-full" src={checkInBtn} alt="Check-In" />
            </button>
            <button
              type="button"
              disabled={disable}
              className={`absolute top-[40vw] right-[2vw] w-[15vw] ${disable ? "pointer-events-none" : ""}`}
              onClick={openGuide}
            >
              <img className="h-auto w-full" src={guideBtn} alt="Guide" />
            </button>
            {checkInOpen && <DailyCheckinPopup onClose={closeCheckIn} />}
            {guideOpen && (
              <GuidePopup language={language} onClose={closeGuide} />
            )}
            <MainTabs />
            <div
              style={{
                opacity: fade ? 0 : 1,
                transition: `opacity ${FADE_MS}ms ease`,
              }}
            >
              <ActiveTab />
              <Footer />
            </div>
            <ScrollToTop />
            {disable ? (
              <div
                className="fixed inset-0 z-[40]"
                aria-hidden
                onClick={(event) => event.stopPropagation()}
                onTouchStart={(event) => event.stopPropagation()}
              />
            ) : null}
          </div>
        </div>
      </GiftSubTabContext.Provider>
    </TabContext.Provider>
  );
}
export default App;
