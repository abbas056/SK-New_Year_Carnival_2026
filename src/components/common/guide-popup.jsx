import { useEffect, useState } from "react";
import { guideContent } from "../../js/data";
import { overFlowAuto, overFlowHidden } from "../../js/helpers";
import {
  arrowDown,
  innerBoxMedium,
  leaderboardBg,
  titleGuide,
  yellowTitleBg,
} from "../../utils/images";
import ContinueBtn from "./continueBtn";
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

const GuideSection = ({ section, isOpen, onToggle }) => (
  <div className="relative mb-[2vw] w-full">
    <div className="relative z-[1] flex items-center justify-center">
      <div
        className="flex h-[14vw] w-[70%] items-center justify-center px-[4vw] pt-2 f-sourceSerifPro font-bold"
        style={{
          backgroundImage: `url("${yellowTitleBg}")`,
          backgroundSize: "100% 100%",
        }}
      >
        <span className="text-center text-[4vw] leading-none text-[#b70e0d] bg-">
          {section.title}
        </span>
      </div>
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
        className="-mt-[8vw] flex items-center justify-center pt-5 pb-5 px-4"
        style={{
          backgroundImage: `url("${innerBoxMedium}")`,
          backgroundSize: "100% 100%",
          maxHeight: "40vw",
        }}
      >
        <div className="max-h-[30vw] overflow-y-auto  text-left text-[2.45vw] leading-snug text-[#b70e0d] f-tangosansitalic mt-[5vw]">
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
    <div className="overlay flex items-start justify-center overflow-y-auto py-[10vw] z-50">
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
        <div className="mt-[2vw]">
          <ContinueBtn onClick={onClose} />
        </div>
      </div>
    </div>
  );
};

export default GuidePopup;
