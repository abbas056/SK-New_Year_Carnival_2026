import React, { useContext, useState } from "react";
import { ApiContext } from "../api/services";

function LanguageBar({ setLanguage, language }) {
  const { disable } = useContext(ApiContext);
  const [isOpen, setIsOpen] = useState(false);
  const languages = ["English", "Urdu/Hindi"];

  const toggleDropdown = () => {
    if (disable) return;
    setIsOpen(!isOpen);
  };

  const handleLanguageSelect = (nextLanguage) => {
    if (disable) return;
    setLanguage(nextLanguage);
    setIsOpen(false);
  };

  return (
    <div className="absolute right-[1vw] top-[1.2vw] z-[30]">
      <button
        type="button"
        disabled={disable}
        className={`f-tangosans flex items-stretch overflow-hidden rounded-full border-[0.2vw] border-[#1a0a08] bg-transparent p-0 shadow-[0_0.25vw_0.7vw_rgba(0,0,0,0.28)] ${disable ? "pointer-events-none" : "cursor-pointer"}`}
        onClick={toggleDropdown}
        aria-expanded={isOpen}
      >
        <span className="flex min-w-0 items-center justify-center whitespace-nowrap bg-[#b70e0d] pt-1 pb-1 pl-2 pr-1 leading-normal text-[2vw] font-normal text-white">
          {language ? language : "Select Language"}
        </span>
        <span className="flex w-[5.5vw] shrink-0 items-center justify-center border-l-[0.2vw] border-[#1a0a08] bg-[#f2c31c]">
          <span
            className={`inline-block h-0 w-0 border-x-[1.4vw] border-t-[1.4vw] border-x-transparent border-t-[#111] transition-transform duration-200 ease-in-out ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>
      {isOpen && (
        <div className="f-tangosans mt-[0.8vw] flex flex-col overflow-hidden rounded-[1.5vw] border-[0.2vw] border-[#1a0a08] bg-[#8b1210] shadow-[0_0.3vw_1vw_rgba(0,0,0,0.28)]">
          {languages.map((option) => (
            <button
              type="button"
              key={option}
              className={`w-full cursor-pointer border-0 border-b-[0.15vw] border-white/18 bg-transparent px-[2vw] py-[1.2vw] text-left text-[2.1vw] text-white last:border-b-0 hover:bg-[#a81815] ${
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
