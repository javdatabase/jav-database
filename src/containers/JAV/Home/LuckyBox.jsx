import React, { useState, useMemo, useEffect, useCallback } from "react";
import { get } from "lodash";
import { useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";

import {
  getDvdsRandom,
  getVideosRandom,
  getIdolsRandom,
  getIdolRank,
  checkBestIdol,
} from "../../../services/jav/common.service";
import WaterWheelSlider from "../../../components/UI/Slider/WaterWheelSlider/Slider";
import NewDvdReleaseCard from "../../../components/Dvds/NewDvdReleaseCard";
import NewDvdReleaseDetail from "../../../components/Dvds/NewDvdReleaseDetail";
import BestIdolCard from "../../../components/Idols/BestIdolCard";
import BestIdolDetail from "../../../components/Idols/BestIdolDetail";

import {
  Pink,
  Orange,
  Black,
  White,
  DarkBlue,
  LightBlue,
  Yellow,
  Red,
  DarkPurple,
  LightPurple,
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
  padding: 20px 0px;
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;
`;

const MobileTabBar = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    width: 100%;
    padding: 0 8px;
    box-sizing: border-box;
    gap: 8px;
    margin-bottom: 10px;
  }
`;

const TabButton = styled.div`
  flex: 1;
  ${center}
  padding: 6px 4px;
  border-radius: 6px;
  background: ${(props) =>
    props.active
      ? `linear-gradient(to right, ${Pink}, ${Orange})`
      : "transparent"};
  border: solid 1px ${(props) => (props.active ? "transparent" : White)};
  cursor: pointer;
  font-size: ${Large};
  color: ${(props) => (props.active ? Black : White)};
`;

const ButtonLeft = styled.div`
  ${center}
  padding: 5px;
  border-radius: 6px;
  background: ${(props) =>
    props.active
      ? `linear-gradient(to right, ${Pink}, ${Orange})`
      : "transparent"};
  position: absolute;
  top: 20px;
  left: 45px;
  z-index: 2;
  cursor: pointer;
  font-size: ${Large};
  color: ${(props) => (props.active ? Black : White)};

  &:hover {
    background: linear-gradient(to right, ${Pink}, ${Orange});
    color: ${Black};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const ButtonRight = styled.div`
  ${center}
  padding: 5px;
  border-radius: 6px;
  background: ${(props) =>
    props.active
      ? `linear-gradient(to right, ${Pink}, ${Orange})`
      : "transparent"};
  position: absolute;
  top: 20px;
  right: 45px;
  z-index: 2;
  cursor: pointer;
  font-size: ${Large};
  color: ${(props) => (props.active ? Black : White)};

  &:hover {
    background: linear-gradient(to right, ${Pink}, ${Orange});
    color: ${Black};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const WaterWheelSliderContainer = styled.div`
  --slide-w: ${(props) =>
    props.type === "dvds" || props.type === "videos" ? "21vw" : "14vw"};
  --slide-h: ${(props) =>
    props.type === "dvds" || props.type === "videos"
      ? "calc(14vw + 40px)"
      : "calc(19.25vw + 40px)"};
  width: min(calc(var(--slide-w) + 800px), 100%);
  height: calc(var(--slide-h) + 60px);
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    --slide-w: ${(props) =>
      props.type === "dvds" || props.type === "videos" ? "42vw" : "35vw"};
    --slide-h: ${(props) =>
      props.type === "dvds" || props.type === "videos"
        ? "calc(28vw + 40px)"
        : "calc(48.125vw + 40px)"};
  }
`;

const DetailContainer = styled.div`
  ${center}
  margin-top: 20px;
  width: calc(100vw - 40px);

  @media (max-width: 640px) {
    width: 100%;
    padding: 0;
    margin-top: 10px;
  }
`;

function LuckyBox() {
  const navigate = useNavigate();
  const location = useLocation();
  const [first, setFirst] = useState(true);
  const [highlight, setHighlight] = useState(0);
  const [data, setData] = useState([]);

  const type = useMemo(() => {
    const state = location.state;
    return get(state, "type", "dvds");
  }, [location.state]);

  const customColor = useMemo(() => {
    if (data.length) {
      if (type === "dvds") {
        return data[highlight] && data[highlight].type === "Uncensored"
          ? `linear-gradient(to right, ${DarkBlue}, ${LightBlue})`
          : `linear-gradient(to right, ${Pink}, ${Orange})`;
      } else {
        return getIdolRank(data[highlight].idIdol) === 1
          ? `linear-gradient(to right, ${Yellow}, ${Red})`
          : getIdolRank(data[highlight].idIdol) === 2
          ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
          : checkBestIdol(data[highlight].idIdol)
          ? `linear-gradient(to right,  ${DarkPurple}, ${LightPurple})`
          : `linear-gradient(to right,  ${Orange}, ${Pink})`;
      }
    } else {
      return null;
    }
  }, [type, data, highlight]);

  useEffect(() => {
    if (first) {
      if (type === "dvds") {
        setData(getDvdsRandom());
      } else if (type === "videos") {
        setData(getVideosRandom());
      } else {
        setData(getIdolsRandom());
      }
      setFirst(false);
    }
  }, [first, type]);

  const changeHighlight = useCallback((value) => {
    setHighlight(value);
  }, []);

  const changeType = useCallback(
    (value) => {
      if (value === "dvds") {
        setData(getDvdsRandom());
      } else if (value === "videos") {
        setData(getVideosRandom());
      } else {
        setData(getIdolsRandom());
      }
      navigate(location.pathname, { state: { type: value } });
    },
    [navigate, location.pathname]
  );

  const endLoop = useCallback(() => {
    if (type === "dvds") {
      setData(getDvdsRandom());
    } else if (type === "videos") {
      setData(getVideosRandom());
    } else {
      setData(getIdolsRandom());
    }
  }, [type]);

  return (
    <Container>
      <MobileTabBar>
        <TabButton active={type === "dvds"} onClick={() => changeType("dvds")}>DVDS</TabButton>
        <TabButton active={type === "videos"} onClick={() => changeType("videos")}>VIDEOS</TabButton>
        <TabButton active={type === "idols"} onClick={() => changeType("idols")}>IDOLS</TabButton>
      </MobileTabBar>
      <WaterWheelSliderContainer type={type}>
        <ButtonLeft active={type === "dvds"} onClick={() => changeType("dvds")}>
          DVDS
        </ButtonLeft>
        <ButtonLeft
          style={{ left: "125px" }}
          active={type === "videos"}
          onClick={() => changeType("videos")}
        >
          VIDEOS
        </ButtonLeft>
        <ButtonRight
          active={type === "idols"}
          onClick={() => changeType("idols")}
        >
          IDOLS
        </ButtonRight>
        <WaterWheelSlider
          highlight={highlight}
          onSelect={changeHighlight}
          endLoop={endLoop}
          customColor={customColor}
        >
          {data.map((item, index) =>
            type === "dvds" || type === "videos" ? (
              <NewDvdReleaseCard
                key={item.idDvd}
                data={item}
                active={index === highlight}
              />
            ) : (
              <BestIdolCard
                key={item.idIdol}
                data={item}
                active={index === highlight}
                customColor={
                  checkBestIdol(data[highlight].idIdol) &&
                  getIdolRank(data[highlight].idIdol) > 2
                    ? `linear-gradient(to right,  ${DarkPurple}, ${LightPurple})`
                    : null
                }
              />
            )
          )}
        </WaterWheelSlider>
      </WaterWheelSliderContainer>
      <DetailContainer>
        {data.map((item, index) =>
          type === "dvds" || type === "videos" ? (
            <NewDvdReleaseDetail
              key={item.idDvd}
              data={item}
              active={index === highlight}
            />
          ) : (
            <BestIdolDetail
              key={item.idIdol}
              data={item}
              active={index === highlight}
              customColor={
                checkBestIdol(data[highlight].idIdol) &&
                getIdolRank(data[highlight].idIdol) > 2
                  ? `linear-gradient(to right,  ${DarkPurple}, ${LightPurple})`
                  : null
              }
            />
          )
        )}
      </DetailContainer>
    </Container>
  );
}

export default LuckyBox;
