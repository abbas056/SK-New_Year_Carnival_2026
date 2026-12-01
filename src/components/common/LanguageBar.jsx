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
    <div className="language-dropdown fixed right-[2vw] top-[1.5vw] z-[30]">
      <div className="selected-language f-tangosans" onClick={toggleDropdown}>
        {language ? language : "Select Language"}
        <span
          className={`ml-[1.5vw] inline-block border-x-[1.15vw] border-t-[1.45vw] border-x-transparent border-t-[#5c2a12] ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
      {isOpen && (
        <div className="language-list f-tangosans">
          {languages.map((option) => (
            <div
              key={option}
              className="language-option"
              onClick={() => handleLanguageSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageBar;
