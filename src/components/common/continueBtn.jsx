import React from "react";
import { continueBtn } from "../../utils/images";
const ContinueBtn = ({ onClick }) => {
  return (
    <div className="w-[28vw] h-[11vw]">
      <button onClick={onClick} className="w-full h-full">
        <img src={continueBtn} alt="continue" className="w-full h-full" />
      </button>
    </div>
  );
};

export default ContinueBtn;
