import React, { Fragment, useState, useMemo, useCallback } from "react";
import { get } from "lodash";
import styled from "styled-components";
import { Link, useLocation, useParams } from "react-router-dom";

import { priceCurrency } from "../../../helpers/render-price";
import {
  checkBestIdol,
  checkVideo,
} from "../../../services/jav/common.service";
import {
  getEarningIdol,
  getPriceOneNight,
  getBonusEarnings,
} from "../../../services/jav/earnings.service";
import { IDOL_PROFILE } from "../../../services/jav/idols.service";
import Tabs from "../../../components/UI/Tabs/Tabs";
import Checkbox from "../../../components/UI/Checkbox/Checkbox";
import Image from "../../../components/Image/Image";
import IdolCup from "../../../components/Idols/IdolCup";
import IdolStyle from "../../../components/Idols/IdolStyle";
import IdolPicture from "../../../components/Idols/IdolPicture";
import DvdPoster from "../../../components/Dvds/DvdPoster";
import DvdDetail from "../../../components/Dvds/DvdDetail";

import {
  Orange,
  Pink,
  White,
  DarkBlue,
  LightBlue,
  Yellow,
  Red,
  Black,
  LightPurple,
  DarkPurple,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Large, XLarge, XXLarge } from "../../../themes/font";

const Container = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  height: calc(var(--full-h) - var(--header-h));
  overflow: auto;
  padding: clamp(12px, 3vw, 30px);
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;

  @media (max-width: 640px) {
    display: block;
    padding: 8px 4px;
  }

  &::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(${Orange}, ${Pink});
    border-radius: 10px;
  }
`;

const ProfileContainer = styled.div`
  flex: 1;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  margin: clamp(8px, 2vw, 20px);

  @media (max-width: 640px) {
    margin: 4px 0;
  }
`;

const InformationContainer = styled.div`
  display: flex;
  margin-bottom: 10px;
`;

const AvatarContainer = styled.div`
  position: relative;
  ${center}
  width: clamp(140px, 18vw, 280px);
  height: clamp(194px, 25vw, 388px);
  border-radius: 18px;
  border: solid 5px transparent;
  overflow: hidden;
  flex-shrink: 0;
  transition: border 0.3s ease-in-out;

  &:hover {
    border: solid 5px ${Pink};
  }
`;

const BadgeIdol = styled(Link)`
  position: absolute;
  top: -5px;
  left: -35px;
  ${center}
  width: 100px;
  height: 40px;
  background: linear-gradient(to right, ${LightPurple}, ${DarkPurple});
  transform: rotate(135deg);
  text-align: center;
  text-decoration: none;
  font-size: ${XLarge};
  color: ${White};
`;

const AvatarIdol = styled(Image)`
  width: clamp(140px, 18vw, 280px);
  height: clamp(194px, 25vw, 388px);
  object-fit: cover;
`;

const RankIdol = styled.div`
  position: absolute;
  bottom: 0px;
  ${center}
  width: 100%;
  height: 50px;
  border-radius: 0px 0px 12px 12px;
  background: ${(props) =>
    props.queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runnerUp
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right, ${Orange}, ${Pink})`};
  color: ${Black};
  font-size: ${XLarge};
`;

const Information = styled.div`
  flex: 1;
  min-width: 0;
  margin-left: 10px;
  color: ${White};
  font-size: ${Large};
  line-height: clamp(24px, 3.5vh, 35px);
  overflow: hidden;
`;

const NameIdol = styled.div`
  font-size: ${XXLarge};
  background: ${(props) =>
    props.queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runnerUp
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right, ${Orange}, ${Pink})`};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const PointsIdol = styled.div`
  ${center}
  width: 150px;
  margin-top: 10px;
  margin-bottom: clamp(12px, 4vh, 50px);
  border-radius: 18px;

  @media (max-width: 640px) {
    margin-bottom: 8px;
  }
  background: ${(props) =>
    props.queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runnerUp
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right, ${Orange}, ${Pink})`};
  color: ${Black};
  font-size: ${XLarge};
`;

const StylesIdolContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const ProductContainer = styled(ProfileContainer)`
  align-items: center;

  @media (max-width: 640px) {
    align-items: stretch;
  }
`;

const TabContent = styled.div`
  max-height: calc(var(--full-h) - 204px);
  margin-top: 5px;
  overflow: auto;

  @media (max-width: 640px) {
    max-height: none;
    overflow: visible;
  }

  &::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(${Orange}, ${Pink});
    border-radius: 10px;
  }
`;

const TabContainer = styled.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  padding: 15px 0px;

  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 8px 0;
    gap: 4px;
  }
`;

const DvdItem = styled.div`
  ${center}
  flex-direction: column;
  cursor: pointer;
  transform: translateY(0px);
  transition: transform 0.3s ease-in-out;
  animation: ${fadeIn} 0.8s ease-in-out;

  &:hover {
    transform: translateY(-10px);
  }

  @media (max-width: 640px) {
    padding: 2px;
  }
`;

const PosterDvd = styled(DvdPoster)`
  width: clamp(80px, 12vw, 180px);
  height: clamp(53px, 8vw, 120px);
  object-fit: cover;

  @media (max-width: 640px) {
    width: 100%;
    height: auto;
    aspect-ratio: 3 / 2;
  }
`;

const CodeDvd = styled.div`
  margin-top: 5px;
  font-size: ${Large};
  background: ${(props) =>
    props.uncensored
      ? `linear-gradient(to right, ${DarkBlue}, ${LightBlue})`
      : `linear-gradient(to right, ${Pink}, ${Orange})`};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const PictureBorder = styled.div`
  ${center}
  width: clamp(120px, 18vw, 260px);
  padding: 0px;
  border-radius: 12px;
  border: solid 5px transparent;
  overflow: hidden;
  cursor: pointer;
  transition: border 0.3s ease-in-out;
  animation: ${fadeIn} 0.8s ease-in-out;

  &:hover {
    border: solid 5px ${Pink};
  }
`;

const Picture = styled(Image)`
  width: clamp(120px, 18vw, 260px);
  object-fit: cover;
`;

const EarningContainer = styled.div`
  position: absolute;
  left: clamp(15px, 3vw, 50px);
  bottom: clamp(20px, 8vh, 100px);
  display: flex;
  flex-direction: column;

  @media (max-width: 640px) {
    position: static;
    width: 100%;
    padding: 8px 4px;
    box-sizing: border-box;
    margin-top: 8px;
  }
`;

const PriceIdol = styled.div`
  padding: 5px 10px;
  border-radius: 12px;
  background: ${White};
  color: ${Black};
  font-size: ${Large};
`;

const BonusIdol = styled(PriceIdol)`
  background: linear-gradient(to right, ${LightPurple}, ${DarkPurple});
  color: ${White};
  margin-top: 10px;
`;

const TotalIdol = styled(BonusIdol)`
  background: linear-gradient(to right, ${Orange}, ${Pink});
  color: ${White};
`;

function Idol() {
  const location = useLocation();
  const { id } = useParams();
  const [tab, setTab] = useState(0);
  const [showPicture, setShowPicture] = useState(false);
  const [picture, setPicture] = useState(null);
  const [showDvd, setShowDvd] = useState(false);
  const [dvd, setDvd] = useState(null);
  const [sort, setSort] = useState(false);

  const data = useMemo(() => {
    return IDOL_PROFILE(id, sort);
  }, [id, sort]);

  const listImages = useMemo(() => {
    return [get(data, "avatar", "")].concat(
      get(data, "album", []).map((item) => item.picture)
    );
  }, [data]);

  const earnings = useMemo(() => {
    const uncensored = get(data, "dvds", []).filter(
      (item) => item.type === "Uncensored"
    );
    return getEarningIdol(
      id,
      get(data, "rank", 1000000),
      get(data, "points", 0),
      get(data, "styles", []),
      uncensored.length,
      checkBestIdol(get(data, "idIdol", "")),
      get(data, "dvds", []).filter((item) => checkVideo(item.code)).length
    );
  }, [id, data]);

  const price = useMemo(() => {
    return getPriceOneNight(earnings);
  }, [earnings]);

  const bonus = useMemo(() => {
    return getBonusEarnings(id) * 4;
  }, [id]);

  const total = useMemo(() => {
    return bonus + earnings;
  }, [bonus, earnings]);

  const fee = useMemo(() => {
    return getPriceOneNight(total);
  }, [total]);

  const tabs = useMemo(() => {
    return [
      `Pictures (${get(data, "album.length", 0)})`,
      `Dvds (${get(data, "dvds.length", 0)})`,
    ];
  }, [data]);

  const handleChangeTab = useCallback((value) => {
    setTab(value);
  }, []);

  const toggleModalDvd = useCallback(() => {
    setShowDvd(!showDvd);
  }, [showDvd]);

  const handleChangeDvd = useCallback(
    (value) => {
      if (value) {
        setDvd(value);
      } else {
        setDvd(null);
      }
      toggleModalDvd();
    },
    [toggleModalDvd]
  );

  const toggleModalPicture = useCallback(() => {
    setShowPicture(!showPicture);
  }, [showPicture]);

  const handleChangePicture = useCallback((value) => {
    setPicture(value);
  }, []);

  const handleModalPicture = useCallback(
    (value) => {
      if (value) {
        setPicture(value);
      } else {
        setPicture(null);
      }
      toggleModalPicture();
    },
    [toggleModalPicture]
  );

  const handleChangeSort = useCallback(() => {
    setSort((prev) => !prev);
  }, []);

  const renderTabContent = useCallback(() => {
    switch (tab) {
      case 0:
        return (
          <TabContainer>
            {get(data, "album", []).map((item) => (
              <PictureBorder key={item.picture}>
                <Picture
                  src={item.picture}
                  onClick={() => handleModalPicture(item.picture)}
                  alt={""}
                />
              </PictureBorder>
            ))}
          </TabContainer>
        );

      case 1:
        return (
          <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingTop: 16,
                paddingRight: 32,
                paddingBottom: 8,
              }}
            >
              <Checkbox
                label={"Sort"}
                value={sort}
                onChange={handleChangeSort}
              />
            </div>
            <TabContainer>
              {get(data, "dvds", []).map((dvd) => (
                <DvdItem key={dvd.idDvd} onClick={() => handleChangeDvd(dvd)}>
                  <PosterDvd src={dvd.poster} />
                  <CodeDvd uncensored={dvd.type === "Uncensored"}>
                    {dvd.code}
                  </CodeDvd>
                </DvdItem>
              ))}
            </TabContainer>
          </>
        );

      default:
        return null;
    }
  }, [tab, sort, data, handleModalPicture, handleChangeDvd, handleChangeSort]);

  return (
    <Fragment>
      <Container>
        <ProfileContainer>
          <InformationContainer>
            <AvatarContainer>
              {checkBestIdol(id) && (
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
              <AvatarIdol
                src={get(data, "avatar", "")}
                onClick={() => handleModalPicture(get(data, "avatar", ""))}
              />
              <RankIdol
                queen={get(data, "rank", "") === 1}
                runnerUp={get(data, "rank", "") === 2}
              >
                #{get(data, "rank", 0)}
              </RankIdol>
            </AvatarContainer>
            <Information>
              <NameIdol
                queen={get(data, "rank", "") === 1}
                runnerUp={get(data, "rank", "") === 2}
              >
                {get(data, "name", "")}{" "}
                {get(data, "other", "") ? `(${get(data, "other")})` : ""}
              </NameIdol>
              <PointsIdol
                queen={get(data, "rank", "") === 1}
                runnerUp={get(data, "rank", "") === 2}
              >
                {get(data, "points", 0)} points
              </PointsIdol>
              ● Born: {get(data, "born", "")} ({get(data, "age", "")} year olds)
              <br />● Height: {get(data, "height", "")}
              <br />● Breast: {get(data, "breast", "")}{" "}
              <IdolCup cup={get(data, "cup", "")}>
                ({get(data, "cup", "")})
              </IdolCup>
              <br />● Waist: {get(data, "waist", "")}
              <br />● Hips: {get(data, "hips", "")}
            </Information>
          </InformationContainer>
          <StylesIdolContainer>
            {get(data, "styles", []).map((item) => (
              <IdolStyle
                key={item.tag}
                tag={item.tag}
                style={{ marginTop: "10px" }}
              />
            ))}
          </StylesIdolContainer>
        </ProfileContainer>
        <ProductContainer>
          <div style={{ width: "100%" }}>
            <Tabs data={tabs} active={tab} onChange={handleChangeTab} />
            <TabContent>{renderTabContent()}</TabContent>
          </div>
        </ProductContainer>
        <EarningContainer>
          <PriceIdol>
            {priceCurrency(earnings)} ({priceCurrency(price)}) ❂
          </PriceIdol>
          {!!bonus && (
            <Fragment>
              <BonusIdol>{priceCurrency(bonus)} ❂</BonusIdol>
              <TotalIdol>
                {priceCurrency(total)} ({priceCurrency(fee)}) ❂
              </TotalIdol>
            </Fragment>
          )}
        </EarningContainer>
      </Container>
      <IdolPicture
        show={showPicture}
        toggleModal={toggleModalPicture}
        listData={listImages}
        data={picture}
        setData={handleChangePicture}
      />
      <DvdDetail show={showDvd} toggleModal={toggleModalDvd} data={dvd} />
    </Fragment>
  );
}

export default Idol;
