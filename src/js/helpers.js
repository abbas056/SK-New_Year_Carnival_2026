import axios from "axios";
import unknown from "../assets/unknown.png";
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
  if (env === 0) {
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
  if (i === 1) {
    potvalue = (potValue * 50) / 100;
  } else if (i === 2) {
    potvalue = (potValue * 30) / 100;
  } else if (i === 3) {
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
  if (env === 0) {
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
export const noRewardImage = baserUrl + "streamkar/rewards/galaComingSoon.png";

export const rewardImageError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = noRewardImage;
};

export const formatRewardLabel = (reward) => {
  const desc = String(reward?.desc || "Reward").trim();
  const count = Number(reward?.count || 0);
  const formatted = count.toLocaleString("en-US");
  if (/^(beans|gems|jalebi|christmas cookies?)$/i.test(desc)) {
    return `${formatted} ${desc}`;
  }
  return `${desc} x${formatted} ${count === 1 ? "day" : "days"}`;
};

const rewardFile = (file) =>
  file.startsWith("http") || file.startsWith("data:") || file.startsWith("/")
    ? file
    : `${baserUrl}streamkar/rewards/${file}`;

// Case-insensitive API desc → reward file (handles Frosty frame / Monarch room skin, etc.)
const REWARD_IMAGE_BY_KEY = {
  "phantom entrance": "phantom.png",
  "victory slide entrance": "victorySlide.png",
  "thunder audio broadcast theme": "thunderRoomskin.png",
  vip: "vip.png",
  svip: "svip.png",
  beans: "beanbag.png",
  gems: "gems.png",
  "premier profile frame": "premierFrame.png",
  "kingpin profile frame": "kingpinFrame.png",
  "rusty ranger entrance": "rustyRanger.png",
  "monarch audio theme": "monarchRoom.png",
  "monarch room skin": "monarchRoom.png",
  "spaceship entrance": "spaceship.png",
  "sea wolf profile frame": "seawolfFrame.png",
  "fury profile frame": "furyFrame.png",
  "discoverer audio theme": "discovererAudioTheme.png",
  "safari champion profile frame": "safariDesertframe.png",
  "voyager profile frame": "voyagerProfileFrame.png",
  "bunny profile frame": "bunnyFrame.gif",
  "fish world audio theme": "fishWorldRoomskin.png",
  "thunder room skin": "thunderRoomskin.png",
  "enchanted frame": "enchantedFrame.png",
  "gold luxury entrance": "goldLuxury.png",
  "firecracker frame": "firecrackerProfileFrame.png",
  "ski legend room skin": "skiLegendRoomSkin.png",
  "ice frame": "iceFrame.png",
  "christmas room skin": "christmasTheme.png",
  "frosty frame": "frostyFrame.png",
  "sea wolf room skin": "seaWolfRoomSkin.png",
  "game master room skin": "gameMasterRoomSkin.png",
  "mastermind room skin": "MasterMindRoomSkin.png",
  "game master battle frame": "gameMasterFarme.png",
  "game battle frame": "gameMasterFarme.png",
  "mastermind frame": "mastermind.png",
  "bumblebee entrance": "bumblebee.png",
  "enlightening room skin": "enlighteningRoom.png",
  "blazing frame": "blazingFrame.png",
  "phoenix entrance": "phoenix.png",
  "pheonix entrance": "phoenix.png",
  "victorious frame": "victoriousFrame.png",
  "merry christmas room skin": "meryyChristmasTheme.png",
  "royal carriage entrance": "royalcarriageCarnival.png",
  "snowy sleigh room skin": "snowySleighRoomSkin.png",
  "christmas bell frame": "christmasBellFrame.png",
  "snowy sleigh frame": "snowySleighFrame.png",
  "christmas bell room skin": "christmasBellRoomSkin.png",
  "peacemaker room skin": "peaceMakerRoomSkin.png",
  "brave heart frame": "braveHeart.png",
  "firebrand room skin": "fireBrandAudioTheme.png",
  "mysterio frame": "mysterioFrame.png",
  "desire room skin": "desireRoomSkin.png",
  "kingpin entrance": "kingspin.png",
  "celebration frame": "celebrationFrame.png",
  "doyen room skin": "doyenRoomskin.png",
  "exquisite frame": "exquisiteFrame.png",
  "solar flare entrance": "solar.png",
  "royal kingdom entrance": "royalKingdom.png",
  "boss room skin": "bossRoomSkin.png",
  "royalty frame": "royaltiProfileFrame.png",
  "marshallow room skin": "MarshmallowRoomSkin.png",
  "soulmate frame": "soulmateFrame.png",
  "dazzling diva entrance": "divaEntrance.png",
  "candy cane room skin": "candyCaneRoomSkin.png",
  "dance jockey frame": "danceJockeyFrame.png",
  "masterful magician entrance": "masterfulMagician.png",
  "goldrush frame": "goldeRushFrame.png",
  "explorer room skin": "explorerRoomSkin.png",
  "star performer entrance": "starPerformer.png",
  "victorious room skin": "victoriousRoomSkin.png",
  "new year champion frame": "newyearChampionFrame.png",
};

export function rewardImages(rewDesc) {
  const cleaned = String(rewDesc || "")
    .replace(/\s*\(New\)/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const key = cleaned.toLowerCase();

  if (key === "christmas cookie") return cookiesIcon;
  if (key === "jalebi") return jalebiIcon;

  const mapped = REWARD_IMAGE_BY_KEY[key];
  if (mapped) return rewardFile(mapped);

  // Fuzzy fallbacks used by other Streamkar events
  if (key.includes("frosty") && key.includes("frame")) {
    return rewardFile("frostyFrame.png");
  }
  if (key.includes("monarch") && key.includes("room")) {
    return rewardFile("monarchRoom.png");
  }
  if (key.includes("christmas bell") && key.includes("frame")) {
    return rewardFile("christmasBellFrame.png");
  }
  if (key.includes("christmas bell") && key.includes("room")) {
    return rewardFile("christmasBellRoomSkin.png");
  }

  return noRewardImage;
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
