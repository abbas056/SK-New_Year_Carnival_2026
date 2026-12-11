import { useEffect, useState } from "react";
import { EventGifts, guideContent } from "../../js/data";
import {
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
} from "../../js/helpers";
import {
  arrowDown,
  beanIcon,
  checkinBottomBoxBase,
  innerBoxMedium,
  leaderboardBg,
  titleGuide,
  yellowTitleBg,
} from "../../utils/images";
import CrossButton from "./crossButton";

const GuideBlock = ({ block }) => {
  if (block.type === "h") {
    return (
      <p className="mb-[1vw] mt-[2.4vw] text-[2.8vw] text-[#b70e0d] f-sourceSerifPro">
        {block.text}
      </p>
    );
  }

  if (block.type === "table") {
    return (
      <div className="my-[2vw] overflow-hidden rounded-[1.5vw] border border-[#e2b15a] text-[2.2vw]">
        <div className="flex bg-[#f3c56b] text-[#b70e0d] f-sourceSerifPro">
          {block.headers.map((header) => (
            <span key={header} className="flex-1 px-[1.4vw] py-[1vw]">
              {header}
            </span>
          ))}
        </div>
        {block.rows.map((row) => (
          <div
            key={row.join("-")}
            className="flex border-t border-[#e2b15a] bg-[#fff6e4]"
          >
            {row.map((cell) => (
              <span key={cell} className="flex-1 px-[1.4vw] py-[1vw]">
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  }

  return <p>{block.text}</p>;
};

const EventGiftsRow = () => (
  <div className="mb-[2.5vw]">
    <p className="mb-[1.5vw] text-center text-[3vw] font-bold text-[#b70e0d] f-sourceSerifPro">
      Event Gifts
    </p>
    <div className="flex w-full flex-nowrap items-stretch justify-center gap-[0.5vw]">
      {EventGifts.map((gift) => (
        <div
          key={gift.id}
          className="flex w-[23%] min-w-0 flex-col items-center justify-start px-[1vw] pb-[1.6vw] pt-[1.4vw]"
          style={{
            backgroundImage: `url("${checkinBottomBoxBase}")`,
            backgroundSize: "100% 100%",
          }}
        >
          <img
            src={gift.img}
            alt={gift.name}
            className="h-auto w-[7vw] shrink-0 object-contain mb-[0.6vw]"
            onError={rewardImageError}
          />
          <span className="lex w-full items-center justify-center px-[0.4vw] text-center text-[1.5vw] leading-[1.15] text-[#b7100d] f-tangosansitalic">
            {gift.name}
          </span>
          <span className=" flex items-center justify-center gap-[0.3vw] text-center text-[1.5vw] leading-none text-[#b7100d] f-sourceSerifPro">
            {gift.price}
            <img
              src={beanIcon}
              alt=""
              className="h-auto w-[2.6vw] object-contain"
            />
          </span>
        </div>
      ))}
    </div>
  </div>
);

const GuideSection = ({ section, isOpen, onToggle }) => {
  const isEvent = section.id === "event";

  return (
    <div className="relative mb-[2vw] w-full">
      <div className="relative z-[1] flex items-center justify-center">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Collapse section" : "Open section"}
          className="flex h-[14vw] w-[70%] items-center justify-center px-[4vw] pt-2 f-sourceSerifPro font-bold"
          style={{
            backgroundImage: `url("${yellowTitleBg}")`,
            backgroundSize: "100% 100%",
          }}
          onClick={onToggle}
        >
          <span className="text-center text-[4vw] leading-none text-[#b70e0d]">
            {section.title}
          </span>
        </button>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Collapse section" : "Open section"}
          className="absolute right-[2vw] top-[10vw] -translate-y-1/2"
          onClick={onToggle}
        >
          <img
            src={arrowDown}
            alt=""
            className={`h-auto w-[6.5vw] ${isOpen ? "" : "rotate-180"}`}
          />
        </button>
      </div>
      {isOpen && (
        <div
          className="-mt-[8vw] flex items-center justify-center pt-5 pb-5 px-3"
          style={{
            backgroundImage: `url("${innerBoxMedium}")`,
            backgroundSize: "100% 100%",
            maxHeight: isEvent ? "70vw" : "40vw",
          }}
        >
          <div
            className={`overflow-y-auto text-left text-[2.4vw] leading-snug text-[#b70e0d] f-tangosansitalic mt-[4vw] ${
              isEvent ? "max-h-[55vw]" : "max-h-[30vw]"
            }`}
          >
            {isEvent && <EventGiftsRow />}
            <div>
              {section.blocks.map((block, index) => (
                <GuideBlock key={`${section.id}-${index}`} block={block} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const GuidePopup = ({ language, onClose }) => {
  const sections = guideContent[language] || guideContent.English;
  const [openId, setOpenId] = useState(sections[0]?.id ?? null);

  useEffect(() => {
    overFlowHidden();
    return overFlowAuto;
  }, []);

  const toggleSection = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="overlay z-50">
      <div className="overlay-center">
        <div
          className="relative flex w-full flex-col items-center pb-[16vw] pt-[18vw]"
          style={{
            backgroundImage: `url("${leaderboardBg}")`,
            width: "100%",
            backgroundSize: "100% 100%",
            minHeight: "auto",
          }}
        >
          <img
            src={titleGuide}
            alt="Guide"
            className="absolute -top-[7vw] h-auto w-[68%]"
          />
          <CrossButton
            onClick={onClose}
            buttonclasses="absolute -top-[5vw] right-[5vw]"
            imgClasses="w-[10vw] h-auto"
          />
          <div className="w-[70%]">
            {sections.map((section) => (
              <GuideSection
                key={section.id}
                section={section}
                isOpen={openId === section.id}
                onToggle={() => toggleSection(section.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidePopup;
