import React, { memo, useState, useEffect, useMemo, useCallback, useRef } from "react";
import styled from "styled-components";

import Item from "./Item";

import { Pink, White, Orange } from "../../../../themes/colors";
import { center } from "../../../../themes/styled";

const Container = styled.div`
  width: 100%;
  height: 100%;
  ${center}
  flex-direction: column;
  position: relative;
`;

const SliderContainer = styled.div`
  width: var(--slide-w, 21vw);
  height: var(--slide-h, calc(14vw + 40px));
  ${center}
  position: relative;
`;

const MOBILE_DOTS_WINDOW = 9;
const MOBILE_BREAKPOINT = 768;

const Dots = styled.div`
  ${center}
  flex-direction: row;
  margin-top: 20px;
`;

const Dot = styled.div`
  width: ${(props) => (props.$active ? "12px" : "8px")};
  height: ${(props) => (props.$active ? "12px" : "8px")};
  background: ${(props) =>
    props.$active
      ? props.$customColor
        ? props.$customColor
        : `linear-gradient(to right, ${Pink}, ${Orange})`
      : White};
  border-radius: 100%;
  margin: 0px 3px;
  cursor: pointer;
`;

function Slider({
  highlight,
  width,
  height,
  onSelect,
  customColor,
  endLoop,
  ...props
}) {
  const [current, setCurrent] = useState(highlight);

  const isMobile = useRef(
    typeof window !== "undefined" && window.innerWidth <= MOBILE_BREAKPOINT
  );

  const dots = useMemo(() => {
    return (props.children?.length ?? null)
      ? props.children.map((item, index) => index)
      : [];
  }, [props.children]);

  const visibleDots = useMemo(() => {
    if (!isMobile.current || dots.length <= MOBILE_DOTS_WINDOW) return dots;
    const half = Math.floor(MOBILE_DOTS_WINDOW / 2);
    let start = current - half;
    let end = current + half;
    if (start < 0) { end = Math.min(dots.length - 1, end - start); start = 0; }
    if (end >= dots.length) { start = Math.max(0, start - (end - dots.length + 1)); end = dots.length - 1; }
    return dots.slice(start, end + 1);
  }, [dots, current]);

  const changeCurrent = useCallback(
    (value) => {
      setCurrent(value);
      if (onSelect) {
        onSelect(value);
      }
    },
    [onSelect]
  );

  const autoNext = useCallback(() => {
    if (current < (props.children?.length ?? 1) - 1) {
      changeCurrent(current + 1);
    } else {
      changeCurrent(0);
      if (endLoop) {
        endLoop();
      }
    }
  }, [current, changeCurrent, endLoop, props.children]);

  useEffect(() => {
    const id = setInterval(autoNext, 6000);
    return () => clearInterval(id);
  }, [autoNext]);

  return (
    <Container>
      <SliderContainer>
        {props.children.map((item, index) => (
          <Item
            key={"item-" + index.toString()}
            current={current}
            size={props.children?.length ?? 1}
            index={index}
            onClick={() => changeCurrent(index)}
          >
            <div className={"item-water-wheel"}>{item}</div>
          </Item>
        ))}
      </SliderContainer>
      <Dots>
        {visibleDots.map((item) => (
          <Dot
            key={"dot-" + item.toString()}
            $active={item === current}
            onClick={() => changeCurrent(item)}
            $customColor={customColor}
          />
        ))}
      </Dots>
    </Container>
  );
}

const MemoSlider = memo(Slider);

export default MemoSlider;
