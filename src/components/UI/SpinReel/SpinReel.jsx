import React, {
  memo,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useImperativeHandle,
} from "react";
import { flushSync } from "react-dom";
import styled, { css, keyframes } from "styled-components";

import { SpinTiles, SpinDuration } from "../../../helpers/spin-rates";
import { pickWeighted } from "../../../utils/weighted-random";

import { Black, White } from "../../../themes/colors";
import { fadeIn } from "../../../themes/styled";

const TILE_GAP = 16;
const EXTRA_TILES = 4;
const INITIAL_TILES = 12;
const INITIAL_CENTER = 5.5;

const glow = keyframes`
  0% {
    box-shadow: 0px 0px 0px 0px ${White};
  }

  50% {
    box-shadow: 0px 0px 25px 5px ${White};
  }

  100% {
    box-shadow: 0px 15px 10px -10px ${Black};
  }
`;

const Viewport = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 30px 0px;
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    width: 12%;
    z-index: 2;
    pointer-events: none;
  }

  &::before {
    left: 0;
    background: linear-gradient(to right, ${Black}, transparent);
  }

  &::after {
    right: 0;
    background: linear-gradient(to left, ${Black}, transparent);
  }
`;

const Track = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${TILE_GAP}px;
  will-change: transform;
`;

const Selector = styled.div`
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 50%;
  width: 4px;
  border-radius: 4px;
  transform: translateX(-50%);
  z-index: 3;
  background: linear-gradient(
    ${(props) => props.$fromColor},
    ${(props) => props.$toColor}
  );
  box-shadow: 0px 0px 10px 0px
    ${(props) => (props.$spinning ? props.$fromColor : White)};
  transition: box-shadow 0.3s ease-in-out;
`;

const Tile = styled.div`
  flex-shrink: 0;
  border-radius: 18px;
  transform: translateY(0px) scale(1);
  transition: transform 0.3s ease-in-out;

  ${(props) =>
    props.$winner &&
    css`
      transform: translateY(-10px) scale(1.06);
      animation: ${glow} 1.2s ease-in-out;
    `}
`;

let entryId = 0;
const toEntry = (item) => ({ id: ++entryId, item });

const randomBetween = (min, max) =>
  min + Math.floor(Math.random() * (max - min + 1));

const easeOut = (progress, friction) => 1 - Math.pow(1 - progress, friction);

function createReel(pool) {
  if (!pool.length) return [];
  return Array.from({ length: INITIAL_TILES }, () =>
    toEntry(pickWeighted(pool)),
  );
}

function SpinReel({ ref, pool, renderItem, onEnd, fromColor, toColor }) {
  const [reel, setReel] = useState(() => createReel(pool));
  const [spinning, setSpinning] = useState(false);
  const [winnerId, setWinnerId] = useState(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const reelRef = useRef(reel);
  const poolRef = useRef(pool);
  const onEndRef = useRef(onEnd);
  const centerRef = useRef(INITIAL_CENTER);
  const sizeRef = useRef(null);
  const frameRef = useRef(0);
  const spinningRef = useRef(false);

  useEffect(() => {
    reelRef.current = reel;
    poolRef.current = pool;
    onEndRef.current = onEnd;
  });

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const firstTile = trackRef.current?.firstElementChild;
    if (!viewport || !firstTile || !firstTile.offsetWidth) return null;
    const tileWidth = firstTile.offsetWidth;
    sizeRef.current = {
      tileWidth,
      step: tileWidth + TILE_GAP,
      width: viewport.clientWidth,
    };
    return sizeRef.current;
  }, []);

  const applyCenter = useCallback((value) => {
    centerRef.current = value;
    const size = sizeRef.current;
    if (!size || !trackRef.current) return;
    const position = size.width / 2 - value * size.step;
    trackRef.current.style.transform = `translate3d(${position}px, 0, 0)`;
  }, []);

  useLayoutEffect(() => {
    measure();
    applyCenter(centerRef.current);
  }, [reel, measure, applyCenter]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => {
      measure();
      applyCenter(centerRef.current);
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [measure, applyCenter]);

  useEffect(() => {
    if (spinningRef.current) return;
    setReel(createReel(pool));
    setWinnerId(null);
    applyCenter(INITIAL_CENTER);
  }, [pool, applyCenter]);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const spin = useCallback(
    (winner) => {
      const size = measure();
      if (spinningRef.current || !size) return;
      spinningRef.current = true;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const halfTiles = size.width / 2 / size.step;
      const firstVisible = Math.max(
        0,
        Math.floor(centerRef.current - halfTiles) - 1,
      );
      const start = centerRef.current - firstVisible;
      const tiles = reducedMotion
        ? randomBetween(10, 13)
        : randomBetween(SpinTiles.min, SpinTiles.max);
      const target = Math.floor(start) + tiles;

      const next = reelRef.current.slice(firstVisible, target);
      while (next.length < target) {
        next.push(toEntry(pickWeighted(poolRef.current)));
      }
      const winnerEntry = toEntry(winner);
      next.push(winnerEntry);
      for (let i = 0; i < EXTRA_TILES; i++) {
        next.push(toEntry(pickWeighted(poolRef.current)));
      }

      const end =
        target + ((0.1 + Math.random() * 0.8) * size.tileWidth) / size.step;
      const duration = reducedMotion
        ? randomBetween(4000, 5000)
        : randomBetween(SpinDuration.min, SpinDuration.max);
      const friction = 2.7 + Math.random() * 0.6;

      centerRef.current = start;
      flushSync(() => {
        setReel(next);
        setWinnerId(null);
        setSpinning(true);
      });

      const began = performance.now();
      const animate = (now) => {
        const progress = Math.min(1, (now - began) / duration);
        applyCenter(start + (end - start) * easeOut(progress, friction));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(animate);
          return;
        }
        spinningRef.current = false;
        setSpinning(false);
        setWinnerId(winnerEntry.id);
        onEndRef.current?.(winner);
      };
      frameRef.current = requestAnimationFrame(animate);
    },
    [measure, applyCenter],
  );

  useImperativeHandle(ref, () => ({ spin }), [spin]);

  return (
    <Viewport ref={viewportRef}>
      <Selector
        $fromColor={fromColor}
        $toColor={toColor}
        $spinning={spinning}
      />
      <Track ref={trackRef}>
        {reel.map((entry) => (
          <Tile key={entry.id} $winner={entry.id === winnerId}>
            {renderItem(entry.item)}
          </Tile>
        ))}
      </Track>
    </Viewport>
  );
}

const MemoSpinReel = memo(SpinReel);

export default MemoSpinReel;
