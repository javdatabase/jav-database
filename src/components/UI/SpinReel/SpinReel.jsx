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
import { SpinSelectedColor } from "./SpinTile";

import { Black, Green } from "../../../themes/colors";
import { fadeIn } from "../../../themes/styled";

const TILE_GAP = 16;
const EXTRA_TILES = 4;
const INITIAL_TILES = 12;
const MIN_REPEAT_GAP = 10;
const INITIAL_CENTER = 5.5;

const glow = keyframes`
  0% {
    box-shadow: 0px 0px 0px 0px ${Green};
  }

  50% {
    box-shadow: 0px 0px 25px 5px ${Green};
  }

  100% {
    box-shadow: 0px 15px 10px -10px ${Black};
  }
`;

const Viewport = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  padding: 46px 0px;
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

const bounceDown = keyframes`
  0%,
  100% {
    transform: translateX(-50%) translateY(0px);
  }

  50% {
    transform: translateX(-50%) translateY(4px);
  }
`;

const bounceUp = keyframes`
  0%,
  100% {
    transform: translateX(-50%) translateY(0px);
  }

  50% {
    transform: translateX(-50%) translateY(-4px);
  }
`;

const Pointer = styled.div`
  position: absolute;
  left: 50%;
  z-index: 3;
  width: 28px;
  height: 18px;
  transform: translateX(-50%);
  background: ${SpinSelectedColor};
  clip-path: ${(props) =>
    props.$bottom
      ? "polygon(50% 0, 100% 100%, 0 100%)"
      : "polygon(0 0, 100% 0, 50% 100%)"};
  ${(props) => (props.$bottom ? "bottom: 6px;" : "top: 6px;")}
  ${(props) =>
    props.$spinning &&
    css`
      animation: ${props.$bottom ? bounceUp : bounceDown} 0.4s ease-in-out
        infinite;
    `}
`;

const Tile = styled.div`
  flex-shrink: 0;
  border-radius: 18px;
  transform: translateY(0px) scale(1);
  transition: transform 0.3s ease-in-out;

  ${(props) =>
    props.$winner &&
    css`
      transform: translateY(0px) scale(1.06);
      animation: ${glow} 1.2s ease-in-out;
    `}
`;

let entryId = 0;
const toEntry = (item) => ({ id: ++entryId, item });

const randomBetween = (min, max) =>
  min + Math.floor(Math.random() * (max - min + 1));

const easeOut = (progress, friction) => 1 - Math.pow(1 - progress, friction);

function shuffle(items) {
  const response = [...items];
  for (let i = response.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [response[i], response[j]] = [response[j], response[i]];
  }
  return response;
}

function createPicker(pool, recent = []) {
  const gap = Math.min(MIN_REPEAT_GAP, pool.length - 1);
  const history = [...recent];
  let bag = [];

  const add = (item) => {
    history.push(item);
  };

  const next = (exclude = []) => {
    const recentItems = history.slice(Math.max(0, history.length - gap));
    const previous = history.slice(-1);
    const rules = [
      new Set([...recentItems, ...exclude]),
      new Set([...previous, ...exclude]),
      new Set(previous),
      new Set(),
    ];
    if (!bag.length) bag = shuffle(pool);
    for (const blocked of rules) {
      let index = bag.findIndex((item) => !blocked.has(item));
      if (index === -1) {
        const fresh = shuffle(pool);
        const freshIndex = fresh.findIndex((item) => !blocked.has(item));
        if (freshIndex === -1) continue;
        bag = fresh;
        index = freshIndex;
      }
      const [item] = bag.splice(index, 1);
      add(item);
      return item;
    }
    const [item] = bag.splice(0, 1);
    add(item);
    return item;
  };

  return { gap, add, next };
}

function samePool(prev, next) {
  return (
    prev.length === next.length &&
    prev.every((item, index) => item === next[index])
  );
}

function createReel(pool) {
  if (!pool.length) return [];
  const picker = createPicker(pool);
  return Array.from({ length: INITIAL_TILES }, () => toEntry(picker.next()));
}

function SpinReel({ ref, pool, renderItem, onEnd }) {
  const [reel, setReel] = useState(() => createReel(pool));
  const [spinning, setSpinning] = useState(false);
  const [winnerId, setWinnerId] = useState(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const reelRef = useRef(reel);
  const poolRef = useRef(pool);
  const builtPoolRef = useRef(pool);
  const onEndRef = useRef(onEnd);
  const centerRef = useRef(INITIAL_CENTER);
  const sizeRef = useRef(null);
  const frameRef = useRef(0);
  const timeoutRef = useRef(0);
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
    if (spinningRef.current || samePool(builtPoolRef.current, pool)) return;
    builtPoolRef.current = pool;
    setReel(createReel(pool));
    setWinnerId(null);
    applyCenter(INITIAL_CENTER);
  }, [pool, applyCenter]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frameRef.current);
      clearTimeout(timeoutRef.current);
    },
    [],
  );

  const spin = useCallback(
    (winner) => {
      const size = measure();
      if (spinningRef.current || !size || !winner) return false;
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
      const gap = Math.min(MIN_REPEAT_GAP, poolRef.current.length - 1);
      const lastWinnerIndex = reelRef.current
        .slice(firstVisible)
        .map((entry) => entry.item)
        .lastIndexOf(winner);
      const target = Math.max(
        Math.floor(start) + tiles,
        lastWinnerIndex === -1 ? 0 : lastWinnerIndex + gap + 1,
      );

      const next = reelRef.current.slice(firstVisible, target);
      const picker = createPicker(
        poolRef.current,
        next.map((entry) => entry.item),
      );
      while (next.length < target) {
        const nearWinner = target - next.length <= picker.gap;
        next.push(toEntry(picker.next(nearWinner ? [winner] : [])));
      }
      const winnerEntry = toEntry(winner);
      next.push(winnerEntry);
      picker.add(winner);
      for (let i = 0; i < EXTRA_TILES; i++) {
        next.push(toEntry(picker.next()));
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

      const finish = () => {
        if (!spinningRef.current) return;
        cancelAnimationFrame(frameRef.current);
        clearTimeout(timeoutRef.current);
        applyCenter(end);
        spinningRef.current = false;
        setSpinning(false);
        setWinnerId(winnerEntry.id);
        onEndRef.current?.(winner);
      };

      const began = performance.now();
      const animate = (now) => {
        const progress = Math.min(1, (now - began) / duration);
        applyCenter(start + (end - start) * easeOut(progress, friction));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(animate);
          return;
        }
        finish();
      };
      frameRef.current = requestAnimationFrame(animate);
      timeoutRef.current = setTimeout(finish, duration + 500);
      return true;
    },
    [measure, applyCenter],
  );

  useImperativeHandle(ref, () => ({ spin }), [spin]);

  return (
    <Viewport ref={viewportRef}>
      <Pointer $spinning={spinning} />
      <Pointer $bottom={true} $spinning={spinning} />
      <Track ref={trackRef}>
        {reel.map((entry) => (
          <Tile key={entry.id} $winner={entry.id === winnerId}>
            {renderItem(entry.item, entry.id === winnerId)}
          </Tile>
        ))}
      </Track>
    </Viewport>
  );
}

const MemoSpinReel = memo(SpinReel);

export default MemoSpinReel;
