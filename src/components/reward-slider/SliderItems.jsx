import React, { useState } from "react";
import RewardSlider, { CarouselItem } from "./RewardSlider";
import { overallUserRewards, dailyUserRewards, overallTalentRewards, dailyTalentRewards, forEverFestivalRewards } from "../../js/data";
import overallselectbtn from "../../assets/Overall-btn.png";
import dailyselectbtn from "../../assets/Daily-btn.png";

function SliderItems({ userRewards, talentRewards, bestiesBash }) {
  const [overAllBtn, setOverAllBtn] = useState(true);
  const [dailyBtn, setDailyBtn] = useState(false);

  const overAll = () => {
    setOverAllBtn(true);
    setDailyBtn(false);
  };
  const Daily = () => {
    setOverAllBtn(false);
    setDailyBtn(true);
  };

  let rewardsData;
  if (bestiesBash) {
    if (userRewards && overAllBtn) {
      rewardsData = overallUserRewards;
    } else if (userRewards && dailyBtn) {
      rewardsData = dailyUserRewards;
    } else if (talentRewards && overAllBtn) {
      rewardsData = overallTalentRewards;
    } else if (talentRewards && dailyBtn) {
      rewardsData = dailyTalentRewards;
    }
  } else {
    rewardsData = forEverFestivalRewards;
  }
  return (
    <div className="sliderItem d-flex fd-column">
      {bestiesBash ? (
        <div className="tab-btns d-flex w-100 jc-sEven">
          <button onClick={overAll}>
            <img className={overAllBtn ? "btn-active" : "btn"} src={overallselectbtn} alt="" />
          </button>
          <button onClick={Daily}>
            <img className={dailyBtn ? "btn-active" : "btn"} src={dailyselectbtn} alt="" />
          </button>
        </div>
      ) : null}
      <RewardSlider>
        {rewardsData &&
          rewardsData?.map((item, i) => {
            return (
              <CarouselItem key={i}>
                <div className="rank p-abs">
                  <span>{item.rank}</span>
                </div>
                <div className="rewardImg p-abs d-flex">
                  <div className="box d-flex fd-column jc-center al-center">
                    <div className="box-inner d-flex al-center jc-center">
                      {item?.frame?.map((_items, index) => (
                        <div className="img-box d-flex al-center jc-center" key={index}>
                          <img src={_items.pic} alt="" key={index} />
                        </div>
                      ))}
                    </div>
                    <div className="desc d-flex jc-center al-center">
                      <span>
                        {item?.desc} {item?.days}
                      </span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
      </RewardSlider>
    </div>
  );
}

export default SliderItems;
