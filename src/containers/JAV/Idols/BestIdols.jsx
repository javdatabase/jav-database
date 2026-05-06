import React, { useState, useMemo, useCallback } from "react";
import styled from "styled-components";

import { getIdolRank } from "../../../services/jav/common.service";
import { getBestIdols } from "../../../services/jav/idols.service";

const BEST_IDOLS = getBestIdols();
import WaterWheelSlider from "../../../components/UI/Slider/WaterWheelSlider/Slider";
import BestIdolCard from "../../../components/Idols/BestIdolCard";
import BestIdolDetail from "../../../components/Idols/BestIdolDetail";

import { Black, Pink, Orange, LightBlue, Yellow, Red } from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Large } from "../../../themes/font";

const Container = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0px;
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;

  @media (max-width: 640px) {
    padding: 10px 0px;
  }
`;

const MobileNavBar = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    width: 100%;
    padding: 0 8px;
    box-sizing: border-box;
    gap: 8px;
    margin-bottom: 10px;
    justify-content: center;
  }
`;

const NavButton = styled.div`
  ${center}
  padding: 6px 20px;
  border-radius: 6px;
  background: ${(props) =>
    props.customColor || `linear-gradient(to right, ${Orange}, ${Pink})`};
  color: ${Black};
  cursor: pointer;
  font-size: ${Large};
`;

const WaterWheelSliderContainer = styled.div`
  --slide-w: 14vw;
  --slide-h: calc(var(--slide-w) * 11 / 8 + 40px);
  width: min(calc(var(--slide-w) + 800px), 100%);
  height: calc(var(--slide-h) + 60px);
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    --slide-w: 35vw;
  }
`;

const DetailContainer = styled.div`
  ${center}
  width: calc(100vw - 40px);
  margin-top: 20px;

  @media (max-width: 640px) {
    width: 100%;
    padding: 0;
    margin-top: 10px;
  }
`;

function BestIdols() {
  const [highlight, setHighlight] = useState(0);

  const data = useMemo(() => {
    return BEST_IDOLS || [];
  }, []);

  const changeHighlight = useCallback((value) => {
    setHighlight(value);
  }, []);

  const prevIdol = useCallback(() => {
    setHighlight((prev) => (prev > 0 ? prev - 1 : data.length - 1));
  }, [data.length]);

  const nextIdol = useCallback(() => {
    setHighlight((prev) => (prev < data.length - 1 ? prev + 1 : 0));
  }, [data.length]);

  const customColor =
    getIdolRank(data[highlight].idIdol) === 1
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : getIdolRank(data[highlight].idIdol) === 2
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right,  ${Orange}, ${Pink})`;

  return (
    <Container>
      <MobileNavBar>
        <NavButton customColor={customColor} onClick={prevIdol}>◀</NavButton>
        <NavButton customColor={customColor} onClick={nextIdol}>▶</NavButton>
      </MobileNavBar>
      <WaterWheelSliderContainer>
        <WaterWheelSlider
          highlight={highlight}
          onSelect={changeHighlight}
          customColor={customColor}
        >
          {data.map((item, index) => (
            <BestIdolCard
              key={item.idIdol}
              data={item}
              active={index === highlight}
            />
          ))}
        </WaterWheelSlider>
      </WaterWheelSliderContainer>
      <DetailContainer>
        {data.map((item, index) => (
          <BestIdolDetail
            key={item.idIdol}
            data={item}
            active={index === highlight}
          />
        ))}
      </DetailContainer>
    </Container>
  );
}

export default BestIdols;
