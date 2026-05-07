import React, { useState, useMemo, useCallback } from "react";
import styled from "styled-components";

import { getIdolRank } from "../../../services/jav/common.service";
import { getBestIdols } from "../../../services/jav/idols.service";
import WaterWheelSlider from "../../../components/UI/Slider/WaterWheelSlider/Slider";
import BestIdolCard from "../../../components/Idols/BestIdolCard";
import BestIdolDetail from "../../../components/Idols/BestIdolDetail";

import { Pink, Orange, LightBlue, Yellow, Red } from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";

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

  const data = useMemo(() => getBestIdols() || [], []);

  const changeHighlight = useCallback((value) => {
    setHighlight(value);
  }, []);

  const current = data[highlight];
  const customColor = current
    ? getIdolRank(current.idIdol) === 1
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : getIdolRank(current.idIdol) === 2
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right, ${Orange}, ${Pink})`
    : `linear-gradient(to right, ${Orange}, ${Pink})`;

  return (
    <Container>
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
