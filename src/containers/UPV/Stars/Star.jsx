import React, { Fragment, useState, useMemo, useCallback } from "react";
import { get } from "lodash";
import styled from "styled-components";
import { useParams } from "react-router-dom";

import { priceCurrency } from "../../../helpers/render-price";
import {
  getSalaryStar,
  getPriceOneNight,
} from "../../../services/upv/salary.service";
import { STAR_PROFILE } from "../../../services/upv/stars.service";
import Tabs from "../../../components/UI/Tabs/Tabs";
import Image from "../../../components/Image/Image";
import StarCup from "../../../components/Stars/StarCup";
import StarPicture from "../../../components/Stars/StarPicture";

import { Black, Grey, Blue } from "../../../themes/colors";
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
    background: linear-gradient(${Grey}, ${Blue});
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
    min-width: 0;
    width: 100%;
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
    border: solid 5px ${Blue};
  }
`;

const AvatarStar = styled(Image)`
  width: clamp(140px, 18vw, 280px);
  height: clamp(194px, 25vw, 388px);
  object-fit: cover;
`;

const Information = styled.div`
  flex: 1;
  min-width: 0;
  margin-left: 10px;
  color: ${Grey};
  font-size: ${Large};
  line-height: clamp(24px, 3.5vh, 35px);
  overflow: hidden;
`;

const NameStar = styled.div`
  font-size: ${XXLarge};
  background: linear-gradient(to right, ${Grey}, ${Blue});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const PointsStar = styled.div`
  ${center}
  width: 150px;
  margin-top: 10px;
  margin-bottom: clamp(12px, 4vh, 50px);
  border-radius: 18px;

  @media (max-width: 640px) {
    margin-bottom: 8px;
  }
  background: linear-gradient(to right, ${Grey}, ${Blue});
  color: ${Black};
  font-size: ${XLarge};
`;

const ProductContainer = styled(ProfileContainer)`
  align-items: center;

  @media (max-width: 640px) {
    align-items: stretch;
  }
`;

const Content = styled.div`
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
    background: ${Blue};
    border-radius: 10px;
  }
`;

const TabContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: center;
  padding: 15px 0px;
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
    border: solid 5px ${Blue};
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

const PriceStar = styled.div`
  padding: 5px 10px;
  border-radius: 12px;
  background: ${Grey};
  color: ${Black};
  font-size: ${Large};
`;

function Star() {
  const { id } = useParams();
  const [tab, setTab] = useState(0);
  const [showPicture, setShowPicture] = useState(false);
  const [picture, setPicture] = useState(null);

  const data = useMemo(() => {
    return STAR_PROFILE(id);
  }, [id]);

  const listImages = useMemo(() => {
    return [get(data, "avatar", "")].concat(
      get(data, "album", []).map((item) => item.picture)
    );
  }, [data]);

  const earnings = useMemo(() => {
    return getSalaryStar(id, get(data, "points", 0));
  }, [id, data]);

  const price = useMemo(() => {
    return getPriceOneNight(earnings);
  }, [earnings]);

  const tabs = useMemo(() => {
    return [`Pictures (${get(data, "album.length", 0)})`];
  }, [data]);

  const handleChangeTab = useCallback((value) => {
    setTab(value);
  }, []);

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

  return (
    <Fragment>
      <Container>
        <ProfileContainer>
          <InformationContainer>
            <AvatarContainer>
              <AvatarStar
                src={get(data, "avatar", "")}
                onClick={() => handleModalPicture(get(data, "avatar", ""))}
              />
            </AvatarContainer>
            <Information>
              <NameStar>{get(data, "name", "")}</NameStar>
              <PointsStar>{get(data, "points", 0)} points</PointsStar>● Born:{" "}
              {get(data, "born", "")} ({get(data, "age", "")} year olds)
              <br />● Height: {get(data, "height", "")}
              <br />● Breast: {get(data, "breast", "")}{" "}
              <StarCup cup={get(data, "cup", "")}>
                ({get(data, "cup", "")})
              </StarCup>
              <br />● Waist: {get(data, "waist", "")}
              <br />● Hips: {get(data, "hips", "")}
            </Information>
          </InformationContainer>
        </ProfileContainer>
        <ProductContainer>
          <div style={{ width: "100%" }}>
            <Tabs
              data={tabs}
              active={tab}
              tabColor={`linear-gradient(${Blue}, ${Grey})`}
              barColor={`linear-gradient(${Grey}, ${Blue})`}
              onChange={handleChangeTab}
            />
            <Content>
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
            </Content>
          </div>
        </ProductContainer>
        <EarningContainer>
          <PriceStar>
            {priceCurrency(earnings)} ({priceCurrency(price)}) ❂
          </PriceStar>
        </EarningContainer>
      </Container>
      <StarPicture
        show={showPicture}
        toggleModal={toggleModalPicture}
        listData={listImages}
        data={picture}
        setData={handleChangePicture}
      />
    </Fragment>
  );
}

export default Star;
