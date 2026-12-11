import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import axios from "axios";
import { ApiContext } from "../api/services";
import { baserUrl } from "../../baserUrl";
import {
  formatRewardLabel,
  overFlowAuto,
  overFlowHidden,
  rewardImageError,
  rewardImages,
} from "../../js/helpers";
import {
  checkinBottomBoxBase,
  gamePopupBg,
  recordIcon,
  redPillBase,
  titleRecord,
} from "../../utils/images";
import CrossButton from "./crossButton";

const PAGE_SIZE = 20;
const EVENT_DESC = "20261216_newYearCarnival";

const RECORD_TYPES = {
  2: {
    title: "Sleigh Racing Records",
    columns: "1fr 0.55fr 0.7fr 2.25fr",
    headers: [
      { key: "time", label: "Time (GMT)" },
      { key: "count", label: "Move Times" },
      { key: "distance", label: "Total Distance (m)" },
      { key: "rewards", label: "Rewards" },
    ],
  },
  3: {
    title: "Gift Hunt Records",
    columns: "0.9fr 0.8fr 2.3fr",
    headers: [
      { key: "time", label: "Time (GMT)" },
      { key: "count", label: "Christmas Cookies Used" },
      { key: "rewards", label: "Rewards" },
    ],
  },
  5: {
    title: "Grand Hunt Records",
    columns: "0.9fr 0.7fr 2.4fr",
    headers: [
      { key: "time", label: "Time (GMT)" },
      { key: "count", label: "Jalebi Used" },
      { key: "rewards", label: "Rewards" },
    ],
  },
  4: {
    title: "New Year Wishes Records",
    columns: "1fr 0.65fr 1.15fr 1.05fr",
    headers: [
      { key: "time", label: "Time (GMT)" },
      { key: "count", label: "Chances Used" },
      { key: "summary", label: "Rewards Summary" },
      { key: "view", label: "View Rewards" },
    ],
  },
};

const formatCount = (value) => Number(value || 0).toLocaleString("en-US");

const isGems = (reward) => /^gems$/i.test(String(reward?.desc || "").trim());

const rewardSrc = (desc) =>
  rewardImages(
    (/^gems$/i.test(String(desc || "").trim()) ? "gems" : String(desc || ""))
      .replace(/\s*\(New\)/gi, "")
      .replace(/\s*x\s*\d+\s*days?/gi, "")
      .trim(),
  );

const wishParts = (row) => {
  const rewards = Array.isArray(row?.rewardDTOList) ? row.rewardDTOList : [];
  const gems = rewards
    .filter(isGems)
    .reduce((sum, reward) => sum + Number(reward?.count || 0), 0);
  const grouped = new Map();
  rewards
    .filter((reward) => !isGems(reward))
    .forEach((reward) => {
      const name = reward?.desc || "Reward";
      const current = grouped.get(name) || { ...reward, count: 0 };
      current.count += Number(reward?.count || 0);
      grouped.set(name, current);
    });
  return {
    chances: Number(row?.map?.count || 0),
    gems,
    items: [...grouped.values()],
  };
};

const RewardCard = ({ reward }) => (
  <div
    style={{
      backgroundImage: `url(${checkinBottomBoxBase})`,
      backgroundSize: "100% 100%",
    }}
    className="flex h-[19vw] w-[18vw] flex-col items-center justify-center gap-[0.4vw] px-[1.2vw] pb-[1.4vw] pt-[1.5vw] text-center text-[1.7vw] leading-[1.15] text-[#b7100d] f-tangosansitalic"
  >
    <img
      src={rewardSrc(reward?.desc)}
      alt=""
      className="h-auto w-[7vw] shrink-0 object-contain"
      onError={rewardImageError}
    />
    <span className="w-[99%] break-words">{formatRewardLabel(reward)}</span>
  </div>
);

const RecordsPopup = ({ type, onClose }) => {
  const { userId } = useContext(ApiContext);
  const config = RECORD_TYPES[type] || RECORD_TYPES[2];
  const [list, setList] = useState([]);
  const [count, setCount] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [viewing, setViewing] = useState(null);
  const scrollerRef = useRef(null);
  const loadingRef = useRef(false);
  const pageNumRef = useRef(1);
  const pageCountRef = useRef(1);
  const generationRef = useRef(0);

  useEffect(() => {
    overFlowHidden();
    return () => overFlowAuto();
  }, []);

  const loadPage = useCallback(
    async (page) => {
      if (!userId || loadingRef.current) return;
      if (page > 1 && page > pageCountRef.current) return;
      const generation = generationRef.current;
      loadingRef.current = true;
      if (page === 1) setLoading(true);
      else setLoadingMore(true);
      if (page === 1) setError("");
      try {
        const response = await axios.get(
          `${baserUrl}api/activity/eidF/getRecordInfoV2?eventDesc=${EVENT_DESC}&rankIndex=10&pageNum=${page}&pageSize=${PAGE_SIZE}&type=${type}&userId=${userId}`,
        );
        if (generationRef.current !== generation) return;
        const body = response?.data;
        if (body?.errorCode !== 0) {
          if (page === 1) {
            setList([]);
            setCount(0);
            setError(body?.msg || "Something went wrong. Please try again.");
          } else {
            pageCountRef.current = pageNumRef.current;
            setPageCount(pageNumRef.current);
          }
          return;
        }
        const data = body?.data || {};
        const next = Array.isArray(data.list) ? data.list : [];
        if (page > 1 && next.length === 0) {
          pageCountRef.current = page - 1;
          setPageCount(page - 1);
          return;
        }
        setList((prev) => (page === 1 ? next : [...prev, ...next]));
        setCount(Number(data.count ?? next.length));
        const nextPage = Number(data.pageNum) || page;
        const nextPageCount = Number(data.pageCount) || 1;
        pageNumRef.current = nextPage;
        pageCountRef.current = nextPageCount;
        setPageNum(nextPage);
        setPageCount(nextPageCount);
      } catch (err) {
        if (generationRef.current !== generation) return;
        if (page === 1) {
          setError("Something went wrong. Please try again.");
        } else {
          pageCountRef.current = pageNumRef.current;
          setPageCount(pageNumRef.current);
        }
      } finally {
        if (generationRef.current === generation) {
          loadingRef.current = false;
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [type, userId],
  );

  useEffect(() => {
    generationRef.current += 1;
    loadingRef.current = false;
    pageNumRef.current = 1;
    pageCountRef.current = 1;
    setList([]);
    setCount(0);
    setPageNum(1);
    setPageCount(1);
    setError("");
    if (!userId) return undefined;
    setLoading(true);
    loadPage(1);
    return () => {
      generationRef.current += 1;
      loadingRef.current = false;
    };
  }, [userId, type, loadPage]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || loading || loadingMore || loadingRef.current) return;
    if (pageNum >= pageCount) return;
    const nearEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 48;
    const short = el.scrollHeight <= el.clientHeight + 8;
    if (nearEnd || short) loadPage(pageNum + 1);
  }, [list, loading, loadingMore, pageNum, pageCount, loadPage]);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el || loadingRef.current) return;
    if (pageNumRef.current >= pageCountRef.current) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 48) {
      loadPage(pageNumRef.current + 1);
    }
  };

  const recordLabel = `${count} record${count === 1 ? "" : "s"}`;

  const cell = (row, key) => {
    if (key === "time") {
      const timeGMT = row?.time;
      const formattedDate = new Date(timeGMT);
      if (Number.isNaN(formattedDate.getTime())) return "";
      const pad = (part) => String(part).padStart(2, "0");
      return (
        <div className="flex w-full flex-col items-center justify-center px-1 leading-[1.25]">
          <span>
            {pad(formattedDate.getUTCDate())}/
            {pad(formattedDate.getUTCMonth() + 1)}/
            {formattedDate.getUTCFullYear()}
          </span>
          <span>
            {pad(formattedDate.getUTCHours())}:
            {pad(formattedDate.getUTCMinutes())}:
            {pad(formattedDate.getUTCSeconds())}
          </span>
        </div>
      );
    }
    if (key === "count") return formatCount(row?.map?.count);
    if (key === "distance") return formatCount(row?.map?.distance);
    if (key === "summary" || key === "view") {
      const wish = wishParts(row);
      if (key === "view") {
        return (
          <button
            type="button"
            onClick={() => setViewing(wish)}
            className="rounded-[1.2vw] border border-[#bd9550] bg-gradient-to-b from-[#f8e3b3] to-[#e4bd72] px-[1.5vw] py-[1vw] text-[2.2vw] font-bold leading-[1.15] text-[#26465e] f-sourceSerifPro"
          >
            <span>View Rewards</span>
            <span>›</span>
          </button>
        );
      }
      return (
        <div className="flex flex-col items-center justify-center gap-[0.4vw] leading-[1.2]">
          {wish.gems > 0 ? (
            <strong className="text-[#ffd98a]">
              {formatCount(wish.gems)} Gems
            </strong>
          ) : null}
          {wish.items.length > 0 ? (
            <span>
              {wish.items.length} reward{" "}
              {wish.items.length === 1 ? "type" : "types"}
            </span>
          ) : null}
          {!wish.gems && !wish.items.length ? "—" : null}
        </div>
      );
    }
    const rewards = Array.isArray(row?.rewardDTOList) ? row.rewardDTOList : [];
    if (!rewards.length) return "—";
    return (
      <div className="grid w-full min-w-0 grid-cols-2 place-items-center gap-[0.8vw] py-[0.8vw]">
        {rewards.map((reward, index) => (
          <RewardCard
            key={`${reward?.desc || "reward"}-${index}`}
            reward={reward}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="overlay z-50">
      <div className="overlay-center">
        <div
          className="relative flex h-[148vw] max-h-[90vh] w-full flex-col items-center"
          style={{
            backgroundImage: `url(${gamePopupBg})`,
            backgroundSize: "100% 100%",
            paddingTop: "25vw",
            paddingBottom: "20vw",
          }}
        >
          <img
            src={titleRecord}
            alt="Record"
            className="absolute -top-[10vw] h-auto w-[70%]"
          />
          <CrossButton
            onClick={onClose}
            buttonclasses="absolute -top-[5vw] right-[3vw] z-10"
            imgClasses="w-[10vw] h-auto"
          />
          <div className="flex w-[62%] shrink-0 items-center justify-between px-[0.6vw] text-[2.6vw] text-white f-sourceSerifPro">
            <span>{config.title}</span>
            {!loading && !error ? <span>{recordLabel}</span> : <span />}
          </div>
          <div className="mt-[2vw] flex w-[70%] min-h-0 max-h-[90vw] flex-1 flex-col overflow-hidden rounded-[2vw] border border-white bg-[#5c2784] text-white">
            <div
              className="grid shrink-0"
              style={{ gridTemplateColumns: config.columns }}
            >
              {config.headers.map((header) => (
                <div
                  key={header.key}
                  className="flex min-w-0 items-center justify-center border-b border-r border-white px-2 py-[1.4vw] text-center text-[2vw] leading-[1.15] break-words f-sourceSerifPro last:border-r-0"
                >
                  {header.label}
                </div>
              ))}
            </div>
            <div
              ref={scrollerRef}
              onScroll={onScroll}
              className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
            >
              {loading ? (
                <div className="flex h-full min-h-[28vw] items-center justify-center px-[4vw] text-center text-[3vw] f-sourceSerifPro">
                  Loading...
                </div>
              ) : error ? (
                <div className="flex h-full min-h-[28vw] items-center justify-center px-[4vw] text-center text-[2.8vw] f-sourceSerifPro">
                  {error}
                </div>
              ) : count === 0 ? (
                <div className="flex h-full min-h-[36vw] flex-col items-center justify-center px-[6vw] text-center">
                  <img
                    src={recordIcon}
                    alt=""
                    className="mb-[2.4vw] h-auto w-[18vw]"
                  />
                  <p className="text-[3.6vw] f-sourceSerifPro">
                    No records yet
                  </p>
                  <p className="mt-[1.2vw] text-[2.8vw] leading-[1.3] f-sourceSerifPro">
                    Completed operations will appear here.
                  </p>
                </div>
              ) : (
                list.map((row, index) => (
                  <div
                    key={`${row?.time || "row"}-${index}`}
                    className="grid border-b border-white last:border-b-0"
                    style={{ gridTemplateColumns: config.columns }}
                  >
                    {config.headers.map((header) => (
                      <div
                        key={header.key}
                        className={`flex min-w-0 items-center justify-center border-r border-white px-1 py-[1vw] text-center text-[2vw] leading-[1.15] f-tangosans last:border-r-0 ${
                          header.key === "rewards"
                            ? "overflow-visible"
                            : header.key === "time"
                              ? "overflow-visible"
                              : "overflow-hidden"
                        }`}
                      >
                        {cell(row, header.key)}
                      </div>
                    ))}
                  </div>
                ))
              )}
              {loadingMore ? (
                <p className="py-[2vw] text-center text-[2.4vw] f-sourceSerifPro">
                  Loading...
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      {viewing ? (
        <WishRewardsDetail wish={viewing} onClose={() => setViewing(null)} />
      ) : null}
    </div>
  );
};

const WishRewardsDetail = ({ wish, onClose }) => (
  <div className="overlay z-[60]">
    <div className="overlay-center">
      <div
        className="relative flex h-[130vw] max-h-[86vh] w-full flex-col items-center"
        style={{
          backgroundImage: `url(${gamePopupBg})`,
          backgroundSize: "100% 100%",
          paddingTop: "22vw",
          paddingBottom: "16vw",
        }}
      >
        <img
          src={titleRecord}
          alt="Record"
          className="absolute -top-[8vw] h-auto w-[62%]"
        />
        <CrossButton
          onClick={onClose}
          buttonclasses="absolute -top-[3vw] right-[4vw] z-10"
          imgClasses="w-[10vw] h-auto"
        />
        <p className="w-[68%] shrink-0 text-center text-[2.5vw] leading-[1.35] text-white f-sourceSerifPro">
          {formatCount(wish.chances)}{" "}
          {wish.chances === 1 ? "chance" : "chances"} used · {wish.items.length}{" "}
          account reward {wish.items.length === 1 ? "type" : "types"}
        </p>
        <div className="mt-[2vw] w-[68%] min-h-0 flex-1 overflow-y-auto rounded-[2vw] border border-white bg-[#5c2784] text-white">
          {wish.gems > 0 ? (
            <div className="flex items-center gap-[2vw] border-b border-white/40 px-[2vw] py-[1.8vw]">
              <img
                src={rewardSrc("gems")}
                alt=""
                className="h-[8vw] w-[8vw] shrink-0 object-contain"
                onError={rewardImageError}
              />
              <span className="flex-1 text-left text-[2.4vw] f-sourceSerifPro">
                Gems
              </span>
              <strong className="text-[2.4vw] text-[#ffd98a]">
                {formatCount(wish.gems)}
              </strong>
            </div>
          ) : null}
          {wish.items.map((reward, index) => (
            <div
              key={`${reward?.desc || "reward"}-${index}`}
              className="flex items-center gap-[2vw] border-b border-white/40 px-[2vw] py-[1.8vw] last:border-b-0"
            >
              <img
                src={rewardSrc(reward?.desc)}
                alt=""
                className="h-[8vw] w-[8vw] shrink-0 object-contain"
                onError={rewardImageError}
              />
              <span className="flex-1 text-left text-[2.3vw] leading-[1.2] f-sourceSerifPro">
                {reward?.desc}
              </span>
              <strong className="shrink-0 text-[2.2vw]">
                {formatCount(reward?.count)}{" "}
                {Number(reward?.count) === 1 ? "day" : "days"}
              </strong>
            </div>
          ))}
        </div>
        <p className="mt-[1.6vw] w-[68%] shrink-0 text-center text-[2.1vw] leading-[1.3] text-white f-tangosans">
          Repeated rewards with the same name are combined by total duration.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-[1.6vw] flex shrink-0 items-center justify-center border-0 bg-transparent text-[3vw] text-[#fdeac6] f-sourceSerifPro"
          style={{
            backgroundImage: `url("${redPillBase}")`,
            backgroundSize: "100% 100%",
            width: "40%",
            height: "11vw",
          }}
        >
          Back to records
        </button>
      </div>
    </div>
  </div>
);

export default RecordsPopup;
