import React from "react";


function SeeButton({ active, handleChangeActive }) {
  return (
    <div className="see-buttons">
      {active ? (
        <button className="see-more m-auto" onClick={handleChangeActive}>
          {/* <img src={moreBtn} alt="" /> */}
          <span>See More</span>
        </button>
      ) : (
        <button className="see-less m-auto" onClick={handleChangeActive}>
          {/* <img src={lessBtn} alt="" />/ */}
          <span>See Less</span>
        </button>
      )}
    </div>
  );
}

export default SeeButton;
