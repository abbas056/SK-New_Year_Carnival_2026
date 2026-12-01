import DailyRewardsSleigh from "./dailyRewardsSleigh";
import DistanceDecoration from "./distanceDecoration";
import FestivalCoinBase from "./festivalCoinBase";
import GiftHuntStripe from "./giftHuntStripe";
import SleighGame from "./sleighGame";
import SleighLeaderboard from "./sleighLeaderboard";
import TotalDistance from "./totalDistance";
import { festivalCoinsBase, festivalCoinsIcon } from "../../../utils/images";

const SleightTab = () => {
  return (
    <>
      <FestivalCoinBase
        bgImage={festivalCoinsBase}
        iconImage={festivalCoinsIcon}
        text1="Festival Coins:"
        text2="Send 20,000 Beans for 1 Festival Coin"
      />
      <TotalDistance />
      <SleighGame />
      <DistanceDecoration />
      <GiftHuntStripe />
      <DailyRewardsSleigh />
      <SleighLeaderboard />
    </>
  );
};

export default SleightTab;
