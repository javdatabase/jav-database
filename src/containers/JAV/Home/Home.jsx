import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

import { NEW_DVDS_RELEASE } from "../../../services/jav/dvds/main.service";
import WaterWheelSlider from "../../../components/UI/Slider/WaterWheelSlider/Slider";
import NewDvdReleaseCard from "../../../components/Dvds/NewDvdReleaseCard";
import NewDvdReleaseDetail from "../../../components/Dvds/NewDvdReleaseDetail";

import {
  Pink,
  Orange,
  Black,
  White,
  DarkBlue,
  LightBlue,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Large } from "../../../themes/font";

const Container = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 35px 0px;
  box-sizing: border-box;
  overflow-y: auto;
  animation: ${fadeIn} 0.8s ease-in-out;
`;

const ButtonRow = styled.div`
  position: absolute;
  top: calc(35px + 20px);
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 clamp(8px, 3vw, 45px);
  pointer-events: none;

  @media (max-width: 640px) {
    position: static;
    pointer-events: auto;
    width: 100%;
    padding: 0 8px;
    box-sizing: border-box;
    margin-bottom: 10px;
  }
`;

const ButtonLeft = styled.div`
  ${center}
  pointer-events: all;
  padding: 5px;
  border-radius: 6px;
  background: linear-gradient(to right, ${Pink}, ${Orange});
  cursor: pointer;
  font-size: ${Large};
  color: ${Black};

  &:hover {
    background: linear-gradient(to right, ${Pink}, ${Orange});
    color: ${Black};
  }
`;

const ButtonRight = styled(Link)`
  ${center}
  pointer-events: all;
  padding: 5px;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: ${Large};
  text-decoration: none;
  color: ${White};

  &:hover {
    background: linear-gradient(to right, ${Pink}, ${Orange});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const WaterWheelSliderContainer = styled.div`
  --slide-w: 21vw;
  --slide-h: calc(var(--slide-w) * 2 / 3 + 40px);
  width: min(calc(var(--slide-w) + 800px), 100%);
  height: calc(var(--slide-h) + 60px);
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    --slide-w: 42vw;
  }
`;

const DetailContainer = styled.div`
  ${center}
  margin-top: 20px;
  width: min(calc(60vw + 50px), 100%);
  padding: 0 16px;
  box-sizing: border-box;

  @media (max-width: 640px) {
    width: 100%;
    padding: 0;
  }
`;

function Home() {
  const [highlight, setHighlight] = useState(0);

  const changeHighlight = useCallback((value) => {
    setHighlight(value);
  }, []);

  return (
    <Container>
      <ButtonRow>
        <ButtonLeft>NEW RELEASE</ButtonLeft>
        <ButtonRight to={"/jav/lucky-box"}>LUCKY BOX</ButtonRight>
      </ButtonRow>
      <WaterWheelSliderContainer>
        <WaterWheelSlider
          highlight={highlight}
          onSelect={changeHighlight}
          customColor={
            NEW_DVDS_RELEASE[highlight] &&
            NEW_DVDS_RELEASE[highlight].type === "Uncensored"
              ? `linear-gradient(to right, ${DarkBlue}, ${LightBlue})`
              : `linear-gradient(to right, ${Pink}, ${Orange})`
          }
        >
          {NEW_DVDS_RELEASE.map((item, index) => (
            <NewDvdReleaseCard
              key={item.idDvd}
              data={item}
              active={index === highlight}
            />
          ))}
        </WaterWheelSlider>
      </WaterWheelSliderContainer>

      <DetailContainer>
        {NEW_DVDS_RELEASE.map((item, index) => (
          <NewDvdReleaseDetail
            key={item.idDvd}
            data={item}
            active={index === highlight}
          />
        ))}
      </DetailContainer>
    </Container>
  );
}

export default Home;
