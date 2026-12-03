import React, { useState } from "react";

function LanguageBar({ setLanguage, language }) {
  const [isOpen, setIsOpen] = useState(false);
  const languages = ["English", "Urdu/Hindi"];

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLanguageSelect = (nextLanguage) => {
    setLanguage(nextLanguage);
    setIsOpen(false);
  };

  return (
    <div className="fixed right-[2vw] top-[1.5vw] z-[10]">
      <button
        type="button"
        className="f-tangosans flex min-w-[28vw] cursor-pointer items-stretch overflow-hidden rounded-full border-[0.25vw] border-[#1a0a08] bg-transparent p-0 shadow-[0_0.35vw_0.9vw_rgba(0,0,0,0.28)]"
        onClick={toggleDropdown}
        aria-expanded={isOpen}
      >
        <span className="flex min-w-0 flex-1 items-center justify-center whitespace-nowrap bg-[#8b1210] py-[2vw] px-[1.5vw] text-[2.7vw] font-bold leading-none text-white">
          {language ? language : "Select Language"}
        </span>
        <span className="flex w-[7.5vw] shrink-0 items-center justify-center border-l-[0.25vw] border-[#1a0a08] bg-[#f2c31c]">
          <span
            className={`inline-block h-0 w-0 border-x-[2vw] border-t-[2vw] border-x-transparent border-t-[#111] transition-transform duration-200 ease-in-out ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>
      {isOpen && (
        <div className="f-tangosans mt-[1vw] flex flex-col overflow-hidden rounded-[2vw] border-[0.25vw] border-[#1a0a08] bg-[#8b1210] shadow-[0_0.4vw_1.2vw_rgba(0,0,0,0.28)]">
          {languages.map((option) => (
            <button
              type="button"
              key={option}
              className={`w-full cursor-pointer border-0 border-b-[0.15vw] border-white/18 bg-transparent px-[2.4vw] py-[1.5vw] text-left text-[2.6vw] text-white last:border-b-0 hover:bg-[#a81815] ${
                language === option ? "bg-[#cb3f3d]" : ""
              }`}
              onClick={() => handleLanguageSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageBar;
