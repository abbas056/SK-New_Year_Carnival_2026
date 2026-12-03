import axios from "axios";
import unknown from "../assets/unknown.png";
import { rewGet } from "./data";
import { baserUrl } from "../baserUrl";
import { cookiesIcon, jalebiIcon } from "../utils/images";
let env = 1;

export const currencySlang = (n) => {
  if (n < 1e3) return n;
  if (n >= 1e3 && n < 1e6) return +(n / 1e3).toFixed(1) + "K";
  if (n >= 1e6 && n < 1e9) return +(n / 1e6).toFixed(1) + "M";
  if (n >= 1e9 && n < 1e12) return +(n / 1e9).toFixed(1) + "B";
  if (n >= 1e12) return +(n / 1e12).toFixed(1) + "T";
};

export const captureImageError = (event) => {
  event.target.src = unknown;
  return true;
};

export const slicePlease = (array, from, to) => {
  const cutting = array?.slice(from, to);
  return cutting;
};
export const userLevelUrl = `${baserUrl}streamkar/common/img/ulv/`;
export const talentLevelUrl = `${baserUrl}streamkar/common/img/tlv/`;
export const overFlowAuto = () => {
  if (typeof window != "undefined" && window.document) {
    document.body.style.overflow = "auto";
  }
};

export const overFlowHidden = () => {
  if (typeof window != "undefined" && window.document) {
    document.body.style.overflow = "hidden";
  }
};

export function isObjectEmpty(obj) {
  return Object.keys(obj).length === 0;
}

export const successAlert = (msj) => [
  {
    headtext: `HURRAH!!`,
    txt: <div>{msj}</div>,
  },
];

export const unsuccessAlert = (msj) => [
  {
    headtext: "Uh-Oh!",
    txt: <div>{msj}</div>,
  },
];
export const unsuccessRedeem = (msj) => [
  {
    headtext: "Oops!!",
    txt: <div>{msj}</div>,
  },
];

export const callingApi = async (url, uid, uToken) => {
  if (env == 0) {
    return climb();
  } else {
    var config = {
      method: "post",
      maxBodyLength: Infinity,
      url: url,
      headers: {
        userId: uid,
        token: uToken,
      },
    };
    const result = await axios.request(config);
    return result.data;
  }
};

export const climb = () => {
  return {
    errorCode: 0,
    msg: "success",
    data: true,
  };
};

export const potvalue = (i, potValue) => {
  let potvalue;
  if (i == 1) {
    potvalue = (potValue * 50) / 100;
  } else if (i == 2) {
    potvalue = (potValue * 30) / 100;
  } else if (i == 3) {
    potvalue = (potValue * 20) / 100;
  } else {
    potvalue = "";
  }
  return parseInt(potvalue);
};

export const geteventInfo = () => {
  return {
    errorCode: 0,
    msg: "success",
    data: {
      userId: 596492375,
      coinAvailable: 0,
      coinExchangeProgress: 0,
      cookieCount: 0,
      jalebiCount: 0,
      totalDistance: 0,
      snowmanUnlocked: false,
      luxurySleighUnlocked: false,
      nextKmRewardDistance: 1000,
      todayDistance: 0,
      todayRank: -1,
      signedToday: false,
      todaySignBeans: 0,
      signDays: 0,
      milestone3Sent: false,
      milestone7Sent: false,
      milestone14Sent: false,
      dailyPots: {},
      overallPot: 0,
      giftHuntMap: {
        poolType: 1,
        exploredTiles: [],
        foodCount: 0,
      },
      grandHuntMap: {
        poolType: 2,
        exploredTiles: [],
        foodCount: 0,
      },
      wishInfo: {
        wishLevel: 1,
        wishAvailable: 0,
        wishCompleted: 0,
        nextLevelWishes: 50,
        pendingRedPackets: [],
      },
    },
  };
};

export const callUserGameApi = async (url, uid, uToken) => {
  if (env == 0) {
    return userGame();
  } else {
    var config = {
      method: "post",
      maxBodyLength: Infinity,
      url: url,
      headers: {
        userId: uid,
        token: uToken,
      },
    };
    const result = await axios.request(config);
    return result.data;
  }
};

export const userGame = () => {
  return {
    errorCode: 0,
    msg: "success",
    data: {
      rewardList: [
        {
          count: 750,
          desc: "Beans",
        },
      ],
      friendPoint: 20,
      friendCard: 200,
      showList: [4, 4, 4, 4, 4],
    },
  };
};

export const bestieBashAlert = (data) => [
  {
    headtext: `Ready for Besties Bash!`,
    txt: (
      <div className="rewards-box">
        <span>Whoa! You've collected</span> <br />
        <div className="rewards">
          {data?.rewardList.map((i, index) => (
            <>
              <span className="c-yellow">
                {data.friendPoint} Friendship points{" "}
              </span>
              & won
              <div
                className="rew-inner d-flex fd-column jc-center al-center"
                key={index}
              >
                <span>
                  <img src={rewGet(i.desc)} />
                </span>
                <span className="title c-yellow">
                  {i.count} Beans
                  <br />
                </span>
              </div>
            </>
          ))}
        </div>
        <span>Don't forget to complete Friendship Goals daily.</span>
      </div>
    ),
  },
];

export const estRewards = (rank, potValue) => {
  let estRew;
  if (rank === 1) {
    estRew = Math.floor((potValue * 40) / 100);
  } else if (rank === 2) {
    estRew = Math.floor((potValue * 20) / 100);
  } else if (rank === 3) {
    estRew = Math.floor((potValue * 10) / 100);
  } else if (rank === 4) {
    estRew = Math.floor((potValue * 10) / 100);
  } else if (rank === 5) {
    estRew = Math.floor((potValue * 10) / 100);
  } else if (rank === 6) {
    estRew = Math.floor((potValue * 5) / 100);
  } else if (rank === 7) {
    estRew = Math.floor((potValue * 5) / 100);
  }
  return estRew;
};

/** Top-5 pot shares: 1st 50%, 2nd 25%, 3rd 15%, 4th 7%, 5th 3%. */
const DAILY_BEAN_SHARES = [50, 25, 15, 7, 3];

export const formatUtcDay = (date = new Date()) => {
  const year = date.getUTCFullYear();
  const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = date.getUTCDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const getDailyPot = (dailyPots, date = new Date()) => {
  const day = date instanceof Date ? date : new Date(date);
  const key = formatUtcDay(day);
  return Number(dailyPots?.[key]) || 0;
};

export const dailyRankBeans = (rank, potValue) => {
  const share = DAILY_BEAN_SHARES[Number(rank) - 1] || 0;
  return Math.floor(((Number(potValue) || 0) * share) / 100);
};

export const formatDaysLabel = (value) => {
  const count = Number(value) || 0;
  return `${count} ${count === 1 ? "day" : "days"}`;
};

export const parseMoveInput = (value, current, gamePoints) => {
  const max = Math.min(Number(gamePoints) || 0, 999);
  const digits = String(value).replace(/\D/g, "");
  if (!digits) return { input: "", error: "Enter some value", disable: true };

  const parsed = parseInt(digits, 10);
  const number = Math.min(Math.max(parsed, 1), max);
  if (number === max && String(value).includes(".")) {
    return { input: 1, error: "Max value = 999", disable: false };
  }
  if (new RegExp(`^${digits}\\.0{1,10}$`).test(String(current))) {
    return { input: number, error: "Wrong input value", disable: true };
  }
  return { input: number, error: "Max value = 999", disable: false };
};

export const CurvedText = ({
  id,
  text,
  color,
  fontSize,
  className = "",
  curve = 18,
}) => (
  <svg viewBox="0 0 300 60" className={`w-full overflow-visible ${className}`}>
    <defs>
      <path
        id={id}
        d={`M 20,${40 + curve * 0.2} Q 150,${40 - curve} 280,${40 + curve * 0.2}`}
        fill="none"
      />
    </defs>
    <text
      fill={color}
      fontSize={fontSize}
      fontWeight="700"
      style={{ fontFamily: "sourceSerifPro, serif" }}
      textAnchor="middle"
    >
      <textPath href={`#${id}`} startOffset="50%">
        {text}
      </textPath>
    </text>
  </svg>
);

export const RankingsData = () => {
  return [
    [
      {
        userId: 502184267,
        userScore: 3499650000,
        nickName: "Ayaz Alam",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 555000035,
        userScore: 499950000,
        nickName: "test啊啊",
        gender: 1,
        userLevel: 24,
        actorLevel: 10,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184264,
        userScore: 128700000,
        nickName: "Kamran Za",
        gender: 1,
        userLevel: 101,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184266,
        userScore: 56000000,
        nickName: "PM",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "",
      },
      {
        userId: 550002950,
        userScore: 50025000,
        nickName: "amain amir2950asdtyu",
        gender: 1,
        userLevel: 59,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/550002950_0_1522315889638.jpg",
      },
      {
        userId: 502184263,
        userScore: 14175000,
        nickName: "Asif Gu263ab",
        gender: 1,
        userLevel: 119,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184263_0_1603024352974.png",
      },
      {
        userId: 596490297,
        userScore: 4950000,
        nickName: "嘚驾~~😆😆😆😆",
        gender: 1,
        userLevel: 43,
        actorLevel: 18,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/596490297_0_1641434774871.png",
      },
      {
        userId: 596492375,
        userScore: 3499650000,
        nickName: "Zafar Abbas",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 555000036,
        userScore: 499950000,
        nickName: "test啊啊",
        gender: 1,
        userLevel: 24,
        actorLevel: 10,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184269,
        userScore: 128700000,
        nickName: "Kamran Za",
        gender: 1,
        userLevel: 101,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184270,
        userScore: 56000000,
        nickName: "PM",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "",
      },
      {
        userId: 550002951,
        userScore: 50025000,
        nickName: "amain amir2950asdtyu",
        gender: 1,
        userLevel: 59,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/550002950_0_1522315889638.jpg",
      },
      {
        userId: 502184271,
        userScore: 14175000,
        nickName: "Asif Gu263ab",
        gender: 1,
        userLevel: 119,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184263_0_1603024352974.png",
      },
      {
        userId: 596490298,
        userScore: 4950000,
        nickName: "嘚驾~~😆😆😆😆",
        gender: 1,
        userLevel: 43,
        actorLevel: 18,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/596490297_0_1641434774871.png",
      },
      {
        userId: 502184272,
        userScore: 3499650000,
        nickName: "Ayaz Alam",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 555000037,
        userScore: 499950000,
        nickName: "test啊啊",
        gender: 1,
        userLevel: 24,
        actorLevel: 10,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184273,
        userScore: 128700000,
        nickName: "Kamran Za",
        gender: 1,
        userLevel: 101,
        actorLevel: 0,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184264_0_1548049352075.jpg",
      },
      {
        userId: 502184274,
        userScore: 56000000,
        nickName: "PM",
        gender: 1,
        userLevel: 119,
        actorLevel: 0,
        liveType: 0,
        portrait: "",
      },
      {
        userId: 550002952,
        userScore: 50025000,
        nickName: "amain amir2950asdtyu",
        gender: 1,
        userLevel: 59,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/550002950_0_1522315889638.jpg",
      },
      {
        userId: 502184275,
        userScore: 14175000,
        nickName: "Asif Gu263ab",
        gender: 1,
        userLevel: 119,
        actorLevel: 61,
        liveType: 0,
        portrait: "http://kkimg.kktv9.com/image/502184263_0_1603024352974.png",
      },
    ],
  ];
};
export function goTo(isLive, userId, roomId) {
  if (window.UA.android) {
    let url = "streamkar://m.streamkar.com/route";
    if (isLive) {
      url = url + "/room?roomId=" + roomId;
    } else {
      url = url + "/user?userId=" + userId;
    }
    if (userId || roomId) {
      window.phone.routeViewPage(url);
    }
  } else {
    window.location.href = "http://www.kktv1.com/m/?roomid=" + userId + "";
  }
}
export const noRewardImage = baserUrl + "streamkar/rewards/noRew.png";

export const rewardImageError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = noRewardImage;
};

export function rewardImages(rewDesc) {
  var rewImg;
  if (
    rewDesc === "phantom Entrance" ||
    rewDesc === "Phantom entrance" ||
    rewDesc === "Phantom Entrance"
  ) {
    rewImg = baserUrl + "streamkar/rewards/phantom.png";
  } else if (
    rewDesc === "Victory Slide entrance" ||
    rewDesc === "Victory slide Entrance"
  ) {
    rewImg = baserUrl + "streamkar/rewards/victorySlide.png";
  } else if (rewDesc === "Thunder Audio broadcast theme") {
    rewImg = baserUrl + "streamkar/rewards/thunderRoomskin.png";
  } else if (rewDesc === "VIP") {
    rewImg = baserUrl + "streamkar/rewards/vip.png";
  } else if (rewDesc === "SVIP") {
    rewImg = baserUrl + "streamkar/rewards/svip.png";
  } else if (rewDesc === "Beans" || rewDesc === "beans") {
    rewImg = baserUrl + "streamkar/rewards/beanbag.png";
  } else if (rewDesc === "Christmas Cookie") {
    rewImg = cookiesIcon;
  } else if (rewDesc === "Jalebi") {
    rewImg = jalebiIcon;
  } else if (rewDesc === "Premier Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/premierFrame.png";
  } else if (rewDesc === "Kingpin Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/kingpinFrame.png";
  } else if (rewDesc === "Rusty Ranger entrance") {
    rewImg = baserUrl + "streamkar/rewards/rustyRanger.png";
  } else if (rewDesc === "Monarch Audio Theme") {
    rewImg = baserUrl + "streamkar/rewards/monarchRoom.png";
  } else if (rewDesc === "Spaceship entrance") {
    rewImg = baserUrl + "streamkar/rewards/spaceship.png";
  } else if (rewDesc === "Sea Wolf Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/seawolfFrame.png";
  } else if (rewDesc === "Fury Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/furyFrame.png";
  } else if (rewDesc === "Discoverer Audio Theme") {
    rewImg = baserUrl + "streamkar/rewards/discovererAudioTheme.png";
  } else if (rewDesc === "Safari Champion Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/safariDesertframe.png";
  } else if (rewDesc === "Voyager Profile Frame") {
    rewImg = baserUrl + "streamkar/rewards/voyagerProfileFrame.png";
  } else if (rewDesc === "Bunny profile frame") {
    rewImg = baserUrl + "streamkar/rewards/bunnyFrame.gif";
  } else if (rewDesc === "Fish World audio theme") {
    rewImg = baserUrl + "streamkar/rewards/fishWorldRoomskin.png";
  } else if (rewDesc === "Thunder room skin") {
    rewImg = baserUrl + "streamkar/rewards/thunderRoomskin.png";
  } else if (rewDesc === "Enchanted frame") {
    rewImg = baserUrl + "streamkar/rewards/enchantedFrame.png";
  } else if (rewDesc === "Gold Luxury entrance") {
    rewImg = baserUrl + "streamkar/rewards/goldLuxury.png";
  } else if (rewDesc === "Firecracker Frame") {
    rewImg = baserUrl + "streamkar/rewards/firecrackerProfileFrame.png";
  } else if (rewDesc === "Ski Legend room skin") {
    rewImg = baserUrl + "streamkar/rewards/skiLegendRoomSkin.png";
  } else if (rewDesc === "Ice frame" || rewDesc === "Ice Frame") {
    rewImg = baserUrl + "streamkar/rewards/iceFrame.png";
  } else if (rewDesc === "Christmas room skin") {
    rewImg = baserUrl + "streamkar/rewards/christmasTheme.png";
  } else if (rewDesc === "Frosty Frame") {
    rewImg = baserUrl + "streamkar/rewards/frostyFrame.png";
  } else if (rewDesc === "Sea Wolf room skin") {
    rewImg = baserUrl + "streamkar/rewards/seaWolfRoomSkin.png";
  } else if (rewDesc === "Game Master room skin") {
    rewImg = baserUrl + "streamkar/rewards/gameMasterRoomSkin.png";
  } else if (rewDesc === "gems") {
    rewImg = baserUrl + "streamkar/rewards/gems.png";
  } else if (rewDesc === "MasterMind room skin") {
    rewImg = baserUrl + "streamkar/rewards/MasterMindRoomSkin.png";
  } else if (rewDesc === "Game Master Battle frame") {
    rewImg = baserUrl + "streamkar/rewards/gameMasterFarme.png";
  } else if (rewDesc === "MasterMind frame") {
    rewImg = baserUrl + "streamkar/rewards/mastermind.png";
  } else if (rewDesc === "Bumblebee entrance") {
    rewImg = baserUrl + "streamkar/rewards/bumblebee.png";
  } else if (rewDesc === "Enlightening Room Skin") {
    rewImg = baserUrl + "streamkar/rewards/enlighteningRoom.png";
  } else if (rewDesc === "Monarch Room Skin") {
    rewImg = baserUrl + "streamkar/rewards/monarchRoom.png";
  } else if (rewDesc === "Game Battle frame") {
    rewImg = baserUrl + "streamkar/rewards/gameMasterFarme.png";
  } else if (rewDesc === "Blazing frame" || rewDesc === "Blazing Frame") {
    rewImg = baserUrl + "streamkar/rewards/blazingFrame.png";
  } else if (
    rewDesc === "Phoenix entrance" ||
    rewDesc === "Pheonix entrance" ||
    rewDesc === "Pheonix entrance "
  ) {
    rewImg = baserUrl + "streamkar/rewards/phoenix.png";
  } else if (rewDesc === "Victorious frame") {
    rewImg = baserUrl + "streamkar/rewards/victoriousFrame.png";
  } else if (rewDesc === "Merry Christmas room skin") {
    rewImg = baserUrl + "streamkar/rewards/meryyChristmasTheme.png";
  } else if (
    rewDesc === "Royal Carriage entrance" ||
    rewDesc === "Royal Carriage Entrance"
  ) {
    rewImg = baserUrl + "streamkar/rewards/royalcarriageCarnival.png";
  } else if (
    rewDesc === "Snowy Sleigh room skin" ||
    rewDesc === "Snowy Sleigh Room skin" ||
    rewDesc === "Snowy Sleigh Room skin (New)" ||
    rewDesc === "Snowy Sleigh room skin (New)"
  ) {
    rewImg = baserUrl + "streamkar/rewards/snowySleighRoomSkin.png";
  } else if (
    rewDesc === "Christmas Bell Frame" ||
    rewDesc === "Christmas Bell frame"
  ) {
    rewImg = baserUrl + "streamkar/rewards/christmasBellFrame.png";
  } else if (
    rewDesc === "Snowy Sleigh Frame" ||
    rewDesc === "Snowy Sleigh frame" ||
    rewDesc === "Snowy Sleigh Frame (New)" ||
    rewDesc === "Snowy Sleigh frame (New)"
  ) {
    rewImg = baserUrl + "streamkar/rewards/snowySleighFrame.png";
  } else if (
    rewDesc === "Christmas Bell Room skin" ||
    rewDesc === "Christmas Bell room skin"
  ) {
    rewImg = baserUrl + "streamkar/rewards/christmasBellRoomSkin.png";
  } else if (rewDesc === "Peacemaker room skin") {
    rewImg = baserUrl + "streamkar/rewards/peaceMakerRoomSkin.png";
  } else if (rewDesc === "Brave Heart frame") {
    rewImg = baserUrl + "streamkar/rewards/braveHeart.png";
  } else if (rewDesc === "FireBrand room skin") {
    rewImg = baserUrl + "streamkar/rewards/fireBrandAudioTheme.png";
  } else if (rewDesc === "Mysterio frame") {
    rewImg = baserUrl + "streamkar/rewards/mysterioFrame.png";
  } else if (rewDesc === "Desire room skin") {
    rewImg = baserUrl + "streamkar/rewards/desireRoomSkin.png";
  } else if (rewDesc === "Kingpin entrance") {
    rewImg = baserUrl + "streamkar/rewards/kingspin.png";
  } else if (rewDesc === "Celebration frame") {
    rewImg = baserUrl + "streamkar/rewards/celebrationFrame.png";
  } else if (rewDesc === "Doyen room skin") {
    rewImg = baserUrl + "streamkar/rewards/doyenRoomskin.png";
  } else if (rewDesc === "Exquisite frame") {
    rewImg = baserUrl + "streamkar/rewards/exquisiteFrame.png";
  } else if (rewDesc === "Solar Flare entrance") {
    rewImg = baserUrl + "streamkar/rewards/solar.png";
  } else if (rewDesc === "SK Royal Kingdom entrance") {
    rewImg = baserUrl + "streamkar/rewards/royalKingdom.png";
  } else if (rewDesc === "Boss room skin") {
    rewImg = baserUrl + "streamkar/rewards/bossRoomSkin.png";
  } else if (rewDesc === "Royalty frame") {
    rewImg = baserUrl + "streamkar/rewards/royaltiProfileFrame.png";
  } else if (rewDesc === "Marshallow room skin") {
    rewImg = baserUrl + "streamkar/rewards/MarshmallowRoomSkin.png";
  } else if (rewDesc === "Soulmate Frame") {
    rewImg = baserUrl + "streamkar/rewards/soulmateFrame.png";
  } else if (rewDesc === "Dazzling Diva entrance") {
    rewImg = baserUrl + "streamkar/rewards/divaEntrance.png";
  } else if (rewDesc === "Candy Cane room skin") {
    rewImg = baserUrl + "streamkar/rewards/candyCaneRoomSkin.png";
  } else if (rewDesc === "Dance Jockey frame") {
    rewImg = baserUrl + "streamkar/rewards/danceJockeyFrame.png";
  } else if (rewDesc === "Masterful Magician Entrance") {
    rewImg = baserUrl + "streamkar/rewards/masterfulMagician.png";
  } else if (rewDesc === "Goldrush frame") {
    rewImg = baserUrl + "streamkar/rewards/goldeRushFrame.png";
  } else if (rewDesc === "Explorer room skin") {
    rewImg = baserUrl + "streamkar/rewards/explorerRoomSkin.png";
  } else if (rewDesc === "Star Performer entrance") {
    rewImg = baserUrl + "streamkar/rewards/starPerformer.png";
  } else if (rewDesc === "Victorious room skin") {
    rewImg = baserUrl + "streamkar/rewards/victoriousRoomSkin.png";
  } else if (
    rewDesc === "New Year Champion Frame" ||
    rewDesc === "New Year Champion frame"
  ) {
    rewImg = baserUrl + "streamkar/rewards/newyearChampionFrame.png";
  } else {
    rewImg = noRewardImage;
  }
  return rewImg;
}
export const callApi = async (url, uid, uToken) => {
  var config = {
    method: "post",
    maxBodyLength: Infinity,
    url: url,
    headers: {
      userId: uid,
      token: uToken,
    },
  };
  const result = await axios.request(config);
  return result.data;
};
