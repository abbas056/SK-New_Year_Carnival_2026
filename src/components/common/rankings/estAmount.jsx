import { beanIcon, gemsIcon } from "../../../utils/images";

const EstAmount = ({ kind, amount, tab }) => {
  if (amount == null) return <span>—</span>;
  const icon = kind === "gems" ? gemsIcon : beanIcon;
  const unit = kind === "gems" ? "Gems" : "Beans";
  return (
    <span className="inline-flex items-center whitespace-nowrap gap-1">
      <span>{Number(amount).toLocaleString("en-US")}</span>
      {tab === "sleigh" && (
        <img
          src={icon}
          alt=""
          className="h-[3.4vw] w-[3.4vw] object-contain bg-[#ba6f36] rounded-full"
        />
      )}
    </span>
  );
};

export default EstAmount;
