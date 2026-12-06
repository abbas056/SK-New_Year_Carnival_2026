import { useContext, useEffect, useRef, useState } from "react";
import { Downloader, Parser, Player } from "svga.lite";
import {
  sleigh1Frame,
  sleigh2Frame,
  sleigh3Frame,
  unknownimg,
  youTag,
  sleighAnimBg,
  sleigh1Idle,
  sleigh1Moving,
  sleigh2Idle,
  sleigh2Moving,
  sleigh3Idle,
  sleigh3Moving,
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

const GameAnimation = ({ playing = false }) => {
  const { userInfo, sleighTodayRanking, isLive } = useContext(ApiContext) || {};
  const list = sleighTodayRanking?.list || [];
  const myIndex = list.findIndex(
    (item) => Number(item?.userId) === Number(userInfo?.userId),
  );
  const mine = myIndex >= 0 ? list[myIndex] : null;
  const ahead = myIndex > 0 ? list[myIndex - 1] : null;
  const behind =
    myIndex >= 0 && myIndex < list.length - 1 ? list[myIndex + 1] : null;
  const [bgOn, setBgOn] = useState(false);

  useEffect(() => {
    if (!playing) setBgOn(false);
  }, [playing]);

  return (
    <div className="game-animation relative w-full h-[45vw] flex items-center justify-center">
      <SvgaCanvas
        src={sleighAnimBg}
        play={playing}
        visible={bgOn}
        onPaint={() => setBgOn(true)}
        className="absolute -top-[2vw] h-[40vw] w-full"
      />
      <div className="relative z-10 flex items-center justify-center gap-4 top-[5vw]">
        <SleighVisual
          idle={sleigh2Idle}
          moving={sleigh2Moving}
          playing={playing}
          className="relative flex items-center justify-center"
          style={{ width: "22vw", height: "18vw" }}
        >
          <SleighPortrait
            frame={sleigh2Frame}
            portrait={behind?.portrait}
            userId={behind?.userId}
            isLive={isLive}
            className="-top-5 left-5"
            style={{ width: "10vw", height: "15vw" }}
            portraitStyle={{
              width: "75%",
              aspectRatio: "1",
              left: "46.5%",
              top: "44.5%",
            }}
          />
        </SleighVisual>

        <SleighVisual
          idle={sleigh1Idle}
          moving={sleigh1Moving}
          playing={playing}
          className="relative flex top-[4vw] items-center justify-center"
          style={{ width: "28vw", height: "24vw" }}
        >
          <img
            src={youTag}
            className="absolute -top-[8vw] left-[7vw] z-20 h-auto w-[13vw]"
            alt="You Tag"
          />
          <SleighPortrait
            frame={sleigh1Frame}
            portrait={mine?.portrait}
            userId={mine?.userId ?? userInfo?.userId}
            isLive={isLive}
            className="-top-7 left-5"
            style={{ width: "16vw", height: "18vw" }}
            portraitStyle={{
              width: "58%",
              aspectRatio: "1",
              left: "50%",
              top: "45.8%",
            }}
          />
        </SleighVisual>

        <SleighVisual
          idle={sleigh3Idle}
          moving={sleigh3Moving}
          playing={playing}
          className="relative flex items-center justify-center top-[2vw]"
          style={{ width: "22vw", height: "18vw" }}
        >
          <SleighPortrait
            frame={sleigh3Frame}
            portrait={ahead?.portrait}
            userId={ahead?.userId}
            isLive={isLive}
            className="-top-5 left-5"
            style={{ width: "10vw", height: "15vw" }}
            portraitStyle={{
              width: "75%",
              aspectRatio: "1",
              left: "47.6%",
              top: "45.8%",
            }}
          />
        </SleighVisual>
      </div>
    </div>
  );
};

export default GameAnimation;
