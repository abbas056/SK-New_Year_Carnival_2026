import React, { useEffect, useState } from "react";
import leftArrow from "../../assets/Left-arrow.png";
import rightArrow from "../../assets/Right-arrow.png";
import { useSwipeable } from "react-swipeable";

export const CarouselItem = ({ children, width }) => {
  return (
    <div className="carousel-item" style={{ width: width }}>
      {children}
    </div>
  );
};

const RewardSlider = ({ children }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const updateIndex = (newIndex) => {
    if (newIndex < 0) {
      newIndex = React.Children.count(children) - 1;
    } else if (newIndex >= React.Children.count(children)) {
      newIndex = 0;
    }

    setActiveIndex(newIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (!paused) {
        updateIndex(activeIndex + 1);
      }
    }, 1500);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  });
  const onClickLeft = () => {
    updateIndex(activeIndex - 1);
    setPaused(false);
  };
  const onClickRight = () => {
    updateIndex(activeIndex + 1);
    setPaused(false);
  };
  const handlers = useSwipeable({
    onSwipedLeft: () => updateIndex(activeIndex + 1),
    onSwipedRight: () => updateIndex(activeIndex - 1),
  });

  return (
    <div {...handlers} className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="inner" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
        {React.Children.map(children, (child, index) => {
          return React.cloneElement(child, { width: "100%" });
        })}
      </div>
      <div className="slide-buttons p-abs d-flex">
        <div>
          <img src={leftArrow} alt="" onClick={onClickLeft} />
        </div>
        <div>
          <img src={rightArrow} alt="" onClick={onClickRight} />
        </div>
      </div>
      {/* <div className="indicators">
        {React.Children.map(children, (child, index) => {
          return (
            <span
              className={`${index === activeIndex ? "active" : ""}`}
              onClick={() => {
                updateIndex(index);
              }}
            ></span>
          );
        })}
      </div> */}
    </div>
  );
};

export default RewardSlider;
