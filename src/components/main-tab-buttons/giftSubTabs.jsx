import { useContext } from "react";
import { useGiftSubTab } from "../../tabContext";
import { ApiContext } from "../api/services";
import {
  giftHuntBtnBase,
  grandHuntBtnBase,
  giftHuntCookiesIcon,
  giftHuntJalebiIcon,
} from "../../utils/images";

const SUB_TABS = [
  {
    id: "gift",
    label: "Gift Hunt",
    src: giftHuntBtnBase,
    label2: "Uses Cookies",
    icon: giftHuntCookiesIcon,
  },
  {
    id: "grand",
    label: "Grand Hunt",
    src: grandHuntBtnBase,
    label2: "Uses Jalebi",
    icon: giftHuntJalebiIcon,
  },
];

function GiftSubTabs() {
  const { giftSubTab, setGiftSubTab } = useGiftSubTab();
  const { disable } = useContext(ApiContext);

  return (
    <div className="flex w-full items-center justify-center -mt-2">
      {SUB_TABS.map((item) => (
        <button
          className={`transition-all duration-300 ease-in-out ${giftSubTab === item.id ? "grayscale-0" : "grayscale"} ${disable ? "pointer-events-none" : ""}`}
          style={{
            backgroundImage: `url("${item.src}")`,
            width: "30vw",
            height: "12vw",
            backgroundSize: "100% 100%",
          }}
          key={item.id}
          type="button"
          disabled={disable}
          onClick={() => setGiftSubTab(item.id)}
        >
          <img src={item.icon} alt={item.label} className="w-[7vw] h-auto" />
          <div className="flex flex-col items-center justify-start leading-none gap-1">
            <span className="text-[#fce3b1] text-[2.6vw] font-bold f-sourceSerifPro">
              {item.label}
            </span>
            <span className="text-white text-[1.8vw]  f-tangosansbold">
              {item.label2}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

export default GiftSubTabs;
