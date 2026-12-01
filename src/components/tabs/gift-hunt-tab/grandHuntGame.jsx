import {
  giftHuntBoard,
  grandHuntFlipCard,
  grandHuntFlipGift,
} from "../../../utils/images";
import HuntGame from "./huntGame";

const GrandHuntGame = () => (
  <HuntGame
    pool="grand"
    boardImage={giftHuntBoard}
    gridWidth="50%"
    flipCard={grandHuntFlipCard}
    flipGift={grandHuntFlipGift}
    hint="Tap a tile or auto explore . 1 jalebi per tile"
  />
);

export default GrandHuntGame;
