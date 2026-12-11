import { beanIcon, gemsIcon } from "../../../utils/images";

const EstAmount = ({ amount, kind = "beans" }) => {
  if (amount == null) return <span>—</span>;
  const icon = kind === "gems" ? gemsIcon : beanIcon;
  return (
    <span className="inline-flex items-center gap-[0.2vw] whitespace-nowrap">
      <span>{Number(amount).toLocaleString("en-US")}</span>
      <img src={icon} alt="" className="h-auto w-[3vw] object-contain" />
    </span>
  );
};

export default EstAmount;
