import { crossBtn } from "../../utils/images";

const CrossButton = ({ onClick, buttonclasses, imgClasses }) => {
  return (
    <button onClick={onClick} className={` ${buttonclasses}`}>
      <img className={`${imgClasses}`} src={crossBtn} alt="cross" />
    </button>
  );
};

export default CrossButton;
