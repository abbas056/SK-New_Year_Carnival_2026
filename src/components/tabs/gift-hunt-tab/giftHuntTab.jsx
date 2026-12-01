import { useGiftSubTab } from "../../../tabContext";
import GiftSubTabs from "../../main-tab-buttons/giftSubTabs";
import NormalHunt from "./gift-sub-tabs/normalHunt";
import GreatHunt from "./gift-sub-tabs/greatHunt";
import GiftHuntStripe from "../sleigh-tab/giftHuntStripe";
import { giftHuntInfoTextBase } from "../../../utils/images";
import Marque from "./../../common/Marquee";

const HUNT_CONTENT = {
  gift: NormalHunt,
  grand: GreatHunt,
};

const FADE_MS = 300;

const GiftHuntTab = () => {
  const { shownGift, subFade } = useGiftSubTab();
  const ActiveHunt = HUNT_CONTENT[shownGift] || NormalHunt;
  const stageStyle = {
    opacity: subFade ? 0 : 1,
    transition: `opacity ${FADE_MS}ms ease`,
  };

  return (
    <div>
      {shownGift === "grand" && <Marque />}
      <div style={stageStyle}>
        {shownGift === "grand" && (
          <div
            className="m-auto flex items-center justify-center text-[#b8110e] text-[2.8vw] f-tangosansitalic pt-2"
            style={{
              backgroundImage: `url("${giftHuntInfoTextBase}")`,
              backgroundSize: "100% 100%",
              width: "60%",
              height: "15vw",
            }}
          >
            Find the hidden gifts to win Beans!
          </div>
        )}
        <GiftHuntStripe giftSubTab={shownGift} />
      </div>
      <GiftSubTabs />
      <div style={stageStyle}>
        <ActiveHunt />
      </div>
    </div>
  );
};

export default GiftHuntTab;
