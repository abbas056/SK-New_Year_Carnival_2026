import { useContext, useEffect, useRef, useState } from "react";
import { Downloader, Parser, Player } from "svga.lite";
import {
  sleigh1Frame,
  sleigh2Frame,
  sleigh3Frame,
  unknownimg,
  youTag,
  sleighAnimBg,
  normalIdle,
  normalMoving,
  snowmanIdle,
  snowmanMoving,
  decorationIdle,
  decorationMoving,
} from "../../../utils/images";
import { captureImageError, goTo } from "../../../js/helpers";
import { ApiContext } from "../../api/services";

const SvgaCanvas = ({ src, play, visible = true, onPaint, className = "" }) => {
  const canvasRef = useRef(null);
  const playerRef = useRef(null);
  const paintedRef = useRef(false);
  const onPaintRef = useRef(onPaint);
  const [ready, setReady] = useState(false);
  onPaintRef.current = onPaint;

  useEffect(() => {
    const player = new Player(canvasRef.current);
    playerRef.current = player;
    player.$on("process", () => {
      if (paintedRef.current) return;
      paintedRef.current = true;
      onPaintRef.current?.();
    });
    let dead = false;
    (async () => {
      const file = await new Downloader().get(src);
      const data = await new Parser().do(file);
      if (dead) return;
      await player.mount(data);
      if (!dead) setReady(true);
    })().catch(() => {});
    return () => {
      dead = true;
      player.destroy();
    };
  }, [src]);

  useEffect(() => {
    const player = playerRef.current;
    if (!ready || !player?.videoItem) return;
    if (play) {
      paintedRef.current = false;
      player.start();
      return;
    }
    player.stop();
  }, [play, ready]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none block ${
        play && ready && visible ? "" : "invisible"
      } ${className}`}
    />
  );
};

const SleighVisual = ({
  idle,
  moving,
  playing,
  className,
  style,
  children,
}) => {
  const [moveOn, setMoveOn] = useState(false);
  const showMove = playing && moveOn;

  useEffect(() => {
    if (!playing) setMoveOn(false);
  }, [playing]);

  return (
    <div className={className} style={style}>
      <SvgaCanvas
        src={idle}
        play
        visible={!showMove}
        className="absolute inset-0 h-full w-full"
      />
      <SvgaCanvas
        src={moving}
        play={playing}
        visible={showMove}
        onPaint={() => setMoveOn(true)}
        className="absolute inset-0 z-[1] h-full w-full"
      />
      {children}
    </div>
  );
};

const SleighPortrait = ({
  frame,
  portrait,
  userId,
  isLive,
  className,
  style,
  portraitStyle,
}) => (
  <div
    className={`absolute z-10 ${className}`}
    style={{
      backgroundImage: `url(${frame})`,
      backgroundSize: "100% 100%",
      ...style,
    }}
    onClick={() => {
      if (userId) goTo(isLive, userId, userId);
    }}
  >
    <img
      src={portrait || unknownimg}
      alt=""
      onError={captureImageError}
      className="absolute rounded-full object-cover"
      style={{ transform: "translate(-50%, -50%)", ...portraitStyle }}
    />
  </div>
);

const placeOf = (item, index) => {
  const listed = Number(item?.ranking);
  return listed > 0 ? listed : index + 1;
};

const animForDistance = (distance) => {
  const d = Number(distance) || 0;
  if (d >= 10000) {
    return { idle: decorationIdle, moving: decorationMoving };
  }
  if (d >= 2000) {
    return { idle: snowmanIdle, moving: snowmanMoving };
  }
  return { idle: normalIdle, moving: normalMoving };
};

const SIDE_LAYOUT = {
  className: "relative flex items-center justify-center",
  style: { width: "22vw", height: "18vw" },
  portraitClass: "-top-5 left-5",
  portraitBox: { width: "10vw", height: "15vw" },
  portraitStyle: {
    width: "75%",
    aspectRatio: "1",
    left: "47%",
    top: "45%",
  },
  youTagClass: "absolute -top-[6vw] left-[4.5vw] z-20 h-auto w-[11vw]",
};

const YOU_LAYOUT = {
  className: "relative flex top-[2vw] items-center justify-center",
  style: { width: "28vw", height: "24vw" },
  portraitClass: "-top-7 left-5",
  portraitBox: { width: "16vw", height: "18vw" },
  portraitStyle: {
    width: "58%",
    aspectRatio: "1",
    left: "50%",
    top: "45.8%",
  },
  youTagClass: "absolute -top-[8vw] left-[7vw] z-20 h-auto w-[13vw]",
};

const POSITION_CLASS = [
  "relative flex items-center justify-center",
  "relative flex top-[4vw] items-center justify-center",
  "relative flex items-center justify-center top-[2vw]",
];

/** Side frames by screen slot — fancy sleigh1Frame is only for me */
const POSITION_FRAMES = [sleigh2Frame, sleigh3Frame, sleigh3Frame];

const GameAnimation = ({ playing = false }) => {
  const { userInfo, sleighTodayRanking, isLive } = useContext(ApiContext) || {};
  const list = sleighTodayRanking?.list || [];
  const myIndex = list.findIndex(
    (item) => Number(item?.userId) === Number(userInfo?.userId),
  );
  const mine = myIndex >= 0 ? list[myIndex] : null;
  const myRank = mine
    ? placeOf(mine, myIndex)
    : Number(userInfo?.todayRank) > 0
      ? Number(userInfo.todayRank)
      : null;
  const myDistance =
    Number(mine?.userScore) || Number(userInfo?.todayDistance) || 0;
  const hasJoinedToday = myDistance > 0;
  const [bgOn, setBgOn] = useState(false);

  useEffect(() => {
    if (!playing) setBgOn(false);
  }, [playing]);

  const slotOf = (person, index, yours = false) => ({
    person,
    yours,
    rank: person ? placeOf(person, index) : yours ? myRank : null,
  });

  const buildSlots = () => {
    const me = {
      ...(mine || {
        userId: userInfo?.userId,
        portrait: userInfo?.portrait,
      }),
      userScore: myDistance,
      ranking: myRank,
    };

    if (myRank === 1) {
      return [
        slotOf(list[2] || null, 2),
        slotOf(list[1] || null, 1),
        slotOf(me, myIndex >= 0 ? myIndex : 0, true),
      ];
    }

    if (myRank === 3) {
      return [
        slotOf(list[1] || null, 1),
        slotOf(me, myIndex >= 0 ? myIndex : 2, true),
        slotOf(list[0] || null, 0),
      ];
    }

    const behind =
      myIndex >= 0 && myIndex < list.length - 1 ? list[myIndex + 1] : null;
    const ahead = myIndex > 0 ? list[myIndex - 1] : null;
    return [
      slotOf(behind, myIndex + 1),
      slotOf(me, myIndex >= 0 ? myIndex : 1, true),
      slotOf(ahead, myIndex - 1),
    ];
  };

  const slots = buildSlots();

  return (
    <div className="game-animation relative flex h-[45vw] w-full items-center justify-center">
      <SvgaCanvas
        src={sleighAnimBg}
        play={playing}
        visible={bgOn}
        onPaint={() => setBgOn(true)}
        className="absolute -top-[2vw] h-[40vw] w-full"
      />
      <div className="relative top-[5vw] z-10 flex items-center justify-center gap-4">
        {slots.map((slot, index) => {
          const distance = Number(slot.person?.userScore) || 0;
          const anim = animForDistance(distance);
          // Enlarge your sleigh only after joining — avoids stretched frame pre-join
          const enlarged = slot.yours && hasJoinedToday;
          const base = enlarged ? YOU_LAYOUT : SIDE_LAYOUT;
          const layout = {
            ...base,
            className: POSITION_CLASS[index],
            portraitBox: slot.yours
              ? enlarged
                ? YOU_LAYOUT.portraitBox
                : { width: "11vw", height: "12.5vw" }
              : SIDE_LAYOUT.portraitBox,
            portraitStyle: slot.yours
              ? enlarged
                ? YOU_LAYOUT.portraitStyle
                : {
                    width: "58%",
                    aspectRatio: "1",
                    left: "50%",
                    top: "45.8%",
                  }
              : {
                  ...SIDE_LAYOUT.portraitStyle,
                  left: index === 0 ? "46.5%" : index === 2 ? "47.6%" : "47%",
                  top: index === 0 ? "44.5%" : "45.8%",
                },
          };

          return (
            <SleighVisual
              key={`sleigh-slot-${index}-${anim.idle}`}
              idle={anim.idle}
              moving={anim.moving}
              playing={playing}
              className={layout.className}
              style={layout.style}
            >
              {slot.yours ? (
                <img
                  src={youTag}
                  className={layout.youTagClass}
                  alt="You Tag"
                />
              ) : null}
              <SleighPortrait
                frame={slot.yours ? sleigh1Frame : POSITION_FRAMES[index]}
                portrait={slot.person?.portrait}
                userId={slot.person?.userId}
                isLive={isLive}
                className={layout.portraitClass}
                style={layout.portraitBox}
                portraitStyle={layout.portraitStyle}
              />
            </SleighVisual>
          );
        })}
      </div>
    </div>
  );
};

export default GameAnimation;
