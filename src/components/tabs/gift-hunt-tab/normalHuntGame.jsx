import {
  gifthungGameBg,
  normalHuntFlipCard,
  normalHuntFlipGift,
} from "../../../utils/images";
import HuntGame from "./huntGame";

const NormalHuntGame = () => (
  <HuntGame
    pool="gift"
    boardImage={gifthungGameBg}
    gridWidth="60%"
    flipCard={normalHuntFlipCard}
    flipGift={normalHuntFlipGift}
    hint="Until treats run out"
  />
);

export default NormalHuntGame;
