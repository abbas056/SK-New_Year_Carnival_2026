import { useContext } from "react";
import { ApiContext } from "../../api/services";

const FestivalCoinBase = ({ bgImage, iconImage, text1, text2, tab }) => {
  const { userInfo } = useContext(ApiContext) || {};
  const count =
    tab === "wishes"
      ? (userInfo?.wishInfo?.wishAvailable ?? 0)
      : (userInfo?.coinAvailable ?? 0);
  return (
    <div
      className={`relative mx-auto flex items-center justify-center text-[#a80e0f] f-tangosansitalic px-4 ${tab === "wishes" ? "pt-7" : ""}`}
      style={{
        backgroundImage: `url("${bgImage}")`,
        width: "65%",
        height: "22vw",
        backgroundSize: "100% 100%",
      }}
    >
      <div
        className={`flex items-center justify-center  font-semibold text-[2.2vw] gap-2 w-[80%] mt-2`}
      >
        <div className="w-[55%] flex items-center justify-center leading-[1.4]">
          <img src={iconImage} alt="" className="h-[6vw] w-auto " />
          <span>
            {text1} <br />
            {Number(count || 0).toLocaleString("en-US")}
          </span>
        </div>
        <div className="flex items-center justify-center w-[45%] leading-[1.2]">
          {text2}
        </div>
      </div>
    </div>
  );
};

export default FestivalCoinBase;
