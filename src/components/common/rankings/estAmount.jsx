import { beanIcon } from "../../../utils/images";

const EstAmount = ({ amount, showBeanIcon = false, showbgColor }) => {
  if (amount == null) return <span>—</span>;
  return (
    <span className="inline-flex items-center gap-[0.3vw] whitespace-nowrap">
      <span>{Number(amount).toLocaleString("en-US")}</span>
      {showBeanIcon && (
        <img
          src={beanIcon}
          alt=""
          className={`h-auto w-[3.4vw] object-contain ${showbgColor ? "bg-[#ba6f36] rounded-full" : ""}`}
        />
      )}
    </span>
  );
};

export default EstAmount;
