import { useContext } from "react";
import { useTab } from "../../tabContext";
import { ApiContext } from "../api/services";
import {
  giftHuntTab,
  rankingTab,
  sleighTab,
  wishesTab,
} from "../../utils/images";

const TABS = [
  { id: "sleigh", label: "Sleigh", src: sleighTab },
  { id: "gift", label: "Gift Hunt", src: giftHuntTab },
  { id: "wishes", label: "Wishes", src: wishesTab },
  { id: "rankings", label: "Rankings", src: rankingTab },
];

function MainTabs() {
  const { tab, setTab } = useTab();
  const { disable } = useContext(ApiContext);

  return (
    <div className={`flex w-full items-end justify-evenly relative`}>
      {TABS.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={disable}
          className={disable ? "pointer-events-none" : ""}
          onClick={() => setTab(item.id)}
        >
          <img
            className={`h-auto w-[22vw] transition-all duration-500 ease-in-out ${tab === item.id ? "grayscale-0" : "grayscale"}`}
            src={item.src}
            alt={item.label}
          />
        </button>
      ))}
    </div>
  );
}

export default MainTabs;
