import { useEffect, useState } from "react";
import { arrowDown } from "../../utils/images";

const SHOW_AFTER = 400;

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setVisible(y > SHOW_AFTER);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" });
    document.body.scrollTo?.({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={goTop}
      className="fixed bottom-[8vw] right-[4vw] z-[40] flex items-center justify-center"
    >
      <img
        src={arrowDown}
        alt=""
        className="h-auto w-[15vw] rotate-180 drop-shadow-[0_0.4vw_0.8vw_rgba(0,0,0,0.45)]"
      />
    </button>
  );
};

export default ScrollToTop;
