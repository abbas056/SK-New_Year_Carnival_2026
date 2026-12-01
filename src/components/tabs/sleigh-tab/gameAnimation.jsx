import { useEffect, useRef, useState } from "react";
import { Downloader, Parser, Player } from "svga.lite";
import {
  sleigh1Frame,
  sleigh2Frame,
  sleigh3Frame,
  youTag,
  sleighAnimBg,
  sleigh1Idle,
  sleigh1Moving,
  sleigh2Idle,
  sleigh2Moving,
  sleigh3Idle,
  sleigh3Moving,
} from "../../../utils/images";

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

const GameAnimation = ({ playing = false }) => {
  const [bgOn, setBgOn] = useState(false);

  useEffect(() => {
    if (!playing) setBgOn(false);
  }, [playing]);

  return (
    <div className="game-animation relative w-full h-[40vw] flex items-center justify-center">
      <SvgaCanvas
        src={sleighAnimBg}
        play={playing}
        visible={bgOn}
        onPaint={() => setBgOn(true)}
        className="absolute -top-[2vw] h-[40vw] w-full"
      />
      <div className="relative z-10 flex items-center justify-center gap-4">
        <SleighVisual
          idle={sleigh2Idle}
          moving={sleigh2Moving}
          playing={playing}
          className="relative flex items-center justify-center"
          style={{ width: "22vw", height: "18vw" }}
        >
          <img
            src={sleigh2Frame}
            className="absolute -top-7 left-5 z-10 h-auto w-[10vw]"
            alt="Sleigh Game"
          />
        </SleighVisual>

        <SleighVisual
          idle={sleigh1Idle}
          moving={sleigh1Moving}
          playing={playing}
          className="relative flex top-[2vw] items-center justify-center"
          style={{ width: "28vw", height: "24vw" }}
        >
          <img
            src={youTag}
            className="absolute -top-[3.4vw] left-[9.1vw] z-10 h-auto w-[12vw]"
            alt="You Tag"
          />
          <img
            src={sleigh1Frame}
            className="absolute -top-2 left-7 z-10 h-auto w-[16vw]"
            alt="Sleigh Game"
          />
        </SleighVisual>

        <SleighVisual
          idle={sleigh3Idle}
          moving={sleigh3Moving}
          playing={playing}
          className="relative flex items-center justify-center"
          style={{ width: "22vw", height: "18vw" }}
        >
          <img
            src={sleigh3Frame}
            className="absolute -top-7 left-5 z-10 h-auto w-[10vw]"
            alt="Sleigh Game"
          />
        </SleighVisual>
      </div>
    </div>
  );
};

export default GameAnimation;
