import React, { Fragment, memo, useState, useMemo, useCallback } from "react";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

import { dvdPoints } from "../../helpers/render-color";
import { checkBestIdol } from "../../services/jav/common.service";
import Image from "../Image/Image";
import IdolCup from "./IdolCup";
import IdolStyle from "./IdolStyle";
import DvdPoster from "../Dvds/DvdPoster";
import DvdDetail from "../Dvds/DvdDetail";

import {
  Black,
  Pink,
  Orange,
  White,
  Yellow,
  LightBlue,
  Red,
  LightPurple,
  DarkPurple,
} from "../../themes/colors";
import { center } from "../../themes/styled";
import { Regular, XLarge, XXLarge } from "../../themes/font";

const Container = styled.div`
  width: 100%;
  display: flex;
  border-radius: 18px;
  padding: 10px;
  margin: 20px 0px;
  box-sizing: border-box;
  background: ${(props) =>
    props.queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runnerUp
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right,  ${Orange}, ${Pink})`};
`;

const RankingIdol = styled.div`
  ${center}
  align-self: center;
  width: 50px;
  min-width: 50px;
  height: 50px;
  border: solid 3px ${Black};
  border-radius: 50px;
  margin-right: 10px;
  box-sizing: border-box;
  background: ${White};
  color: ${Black};
  font-size: ${XXLarge};

  @media (max-width: 640px) {
    width: 30px;
    min-width: 30px;
    height: 30px;
    border-width: 2px;
    font-size: ${Regular};
    align-self: flex-start;
    margin-top: 10px;
  }
`;

const AvatarContainer = styled.div`
  position: relative;
  width: max(10vw, 70px);
  min-width: max(10vw, 70px);
  height: max(15vw, 105px);
  border-radius: 18px;
  overflow: hidden;

  @media (max-width: 640px) {
    width: max(22vw, 90px);
    min-width: max(22vw, 90px);
    height: max(30vw, 125px);
  }
`;

const BadgeIdol = styled(Link)`
  position: absolute;
  top: -4px;
  left: -28px;
  ${center}
  width: 80px;
  height: 26px;
  background: linear-gradient(to right, ${LightPurple}, ${DarkPurple});
  transform: rotate(135deg);
  text-align: center;
  text-decoration: none;
  font-size: ${Regular};
  color: ${White};
`;

const AvatarIdol = styled(Image)`
  width: max(10vw, 70px);
  min-width: max(10vw, 70px);
  height: max(15vw, 105px);
  border-radius: 18px;
  object-fit: cover;

  @media (max-width: 640px) {
    width: max(22vw, 90px);
    min-width: max(22vw, 90px);
    height: max(30vw, 125px);
  }
`;

const IdolInformationContainer = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 450px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-left: 10px;
`;

const NameIdol = styled.div`
  color: ${Black};
  font-size: ${XXLarge};

  @media (max-width: 640px) {
    font-size: ${XLarge};
  }
`;

const InformationIdol = styled.div`
  color: ${White};

  @media (max-width: 640px) {
    font-size: 13px;
    line-height: 1.4;
  }
`;

const MobileDvdsBtn = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-self: flex-start;
    padding: 4px 12px;
    border-radius: 8px;
    background: linear-gradient(to right, ${Orange}, ${Pink});
    color: ${Black};
    font-size: ${Regular};
    cursor: pointer;
    margin-top: 8px;
  }
`;

const DvdsSheetBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 510;
  background: rgba(0, 0, 0, 0.5);
`;

const DvdsSheet = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 520;
  background: ${(props) => props.sheetBg || `linear-gradient(to right, ${Orange}, ${Pink})`};
  max-height: 60vh;
  padding: 16px;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
  border-top: solid 3px ${Pink};
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  overflow-y: auto;
`;

const SheetDvdItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
`;

const SheetPosterDvd = styled(DvdPoster)`
  width: min(25vw, 120px);
  height: min(17vw, 80px);
`;

const StylesIdolContainer = styled.div`
  display: flex;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    display: none;
  }
`;

const StyleIdol = styled(IdolStyle)`
  border: solid 2px ${Black};
  margin-top: 10px;
`;

const InfoWrapper = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  overflow: hidden;
`;

const DvdsContainer = styled.div`
  flex: 1;
  min-width: 0;
  height: calc(2 * (5vw + 10px));
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  align-content: flex-start;
  flex-wrap: wrap;
  overflow: hidden;
  margin-right: 10px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const DvdItem = styled.div`
  ${center}
  flex-direction: column;
  margin: 5px;
  cursor: pointer;
  transform: translateY(0px);
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: translateY(-10px);
  }

  @media (max-width: 768px) {
    &:hover {
      transform: translateY(0);
    }
  }
`;

const PosterDvd = styled(DvdPoster)`
  width: 7.5vw;
  max-width: 7.5vw;
  height: 5vw;
  max-height: 5vw;
`;

const CodeDvd = styled.div`
  margin-top: 5px;
  font-size: ${Regular};
  color: ${Black};
`;

const Points = styled.div`
  ${center}
  width: 90px;
  min-width: 90px;
  height: auto;
  margin: -10px -10px -10px 0px;
  border-radius: 0px 18px 18px 0px;
  box-sizing: border-box;
  background: ${White};
  color: ${(props) => props.color};
  font-size: ${XXLarge};
  -webkit-text-stroke-width: 2px;
  -webkit-text-stroke-color: ${Black};

  @media (max-width: 640px) {
    width: 46px;
    min-width: 46px;
    margin: -10px -10px -10px 0px;
    font-size: 12px;
    -webkit-text-stroke-width: 1px;
  }
`;

const ViewProfile = styled(Link)`
  position: absolute;
  bottom: 0px;
  ${center}
  width: max(10vw, 70px);
  height: 0px;
  overflow: hidden;
  border-radius: 0px 0px 18px 18px;
  box-sizing: border-box;
  background: ${(props) =>
    props.queen === "true"
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runner === "true"
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right,  ${Orange}, ${Pink})`};
  text-decoration: none;
  color: ${Black};
  font-size: ${Regular};
  transition: height 0.3s ease-in-out;

  @media (max-width: 640px) {
    width: max(22vw, 90px);
  }

  ${Container}:hover & {
    height: 30px;
    border: solid 1px ${Black};
  }
`;

function IdolRanking({ data }) {
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [dvd, setDvd] = useState(null);
  const [showDvds, setShowDvds] = useState(false);

  const toggleDvds = useCallback(() => setShowDvds((prev) => !prev), []);

  const dvds = useMemo(
    () =>
      data.dvds
        .filter((item, index) => index > data.dvds.length - 13)
        .reverse(),
    [data.dvds]
  );

  const color = useMemo(() => dvdPoints(data.points), [data.points]);

  const sheetBg =
    data.rank === 1
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : data.rank === 2
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right, ${Orange}, ${Pink})`;

  const toggleModal = useCallback(() => {
    setShow(!show);
  }, [show]);

  const handleChangeDvd = useCallback(
    (value) => {
      if (value) {
        setDvd(value);
      } else {
        setDvd(null);
      }
      toggleModal();
    },
    [toggleModal]
  );

  return (
    <Fragment>
      <Container queen={data.rank === 1} runnerUp={data.rank === 2}>
        <RankingIdol>{data.rank}</RankingIdol>
        <InfoWrapper>
          <AvatarContainer>
            {checkBestIdol(data.idIdol) && (
              <BadgeIdol
                to={{
                  pathname: "/jav/idols",
                  state: {
                    ...location.state,
                    best: true,
                    page: 1,
                  },
                }}
              >
                ☿
              </BadgeIdol>
            )}
            <AvatarIdol src={data.avatar} />
            <ViewProfile
              to={`/jav/idol/${data.idIdol}`}
              queen={(data.rank === 1).toString()}
              runner={(data.rank === 2).toString()}
            >
              View
            </ViewProfile>
          </AvatarContainer>
          <IdolInformationContainer>
            <NameIdol>
              {data.name} {data.other ? `(${data.other})` : ""}
            </NameIdol>
            <InformationIdol>
              ● Born: {data.born} ({data.age} year olds)
              <br />● Height: {data.height}
              <br />● Breast: {data.breast}{" "}
              <IdolCup cup={data.cup}>({data.cup})</IdolCup>
              <br />● Waist: {data.waist}
              <br />● Hips: {data.hips}
            </InformationIdol>
            <StylesIdolContainer>
              {data.styles.map((item) => (
                <StyleIdol key={item.tag} tag={item.tag} />
              ))}
            </StylesIdolContainer>
            <MobileDvdsBtn onClick={toggleDvds}>DVDs ({dvds.length})</MobileDvdsBtn>
          </IdolInformationContainer>
          <DvdsContainer>
            {dvds.map((item) => (
              <DvdItem key={item.idDvd} onClick={() => handleChangeDvd(item)}>
                <PosterDvd src={item.poster} />
                <CodeDvd uncensored={item.type === "Uncensored"}>
                  {item.code}
                </CodeDvd>
              </DvdItem>
            ))}
          </DvdsContainer>
        </InfoWrapper>
        <Points color={color}>{data.points}p</Points>
      </Container>
      {showDvds && (
        <>
          <DvdsSheetBackdrop onClick={toggleDvds} />
          <DvdsSheet sheetBg={sheetBg}>
            {dvds.map((item) => (
              <SheetDvdItem
                key={item.idDvd}
                onClick={() => {
                  setShowDvds(false);
                  handleChangeDvd(item);
                }}
              >
                <SheetPosterDvd src={item.poster} />
                <CodeDvd>{item.code}</CodeDvd>
              </SheetDvdItem>
            ))}
          </DvdsSheet>
        </>
      )}
      <DvdDetail show={show} toggleModal={toggleModal} data={dvd} />
    </Fragment>
  );
}

const MemoIdolRanking = memo(IdolRanking);

export default MemoIdolRanking;
