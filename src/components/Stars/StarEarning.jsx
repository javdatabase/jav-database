import React, { Fragment, memo, useState, useMemo, useCallback } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

import { priceCurrency } from "../../helpers/render-price";
import { getPriceOneNight } from "../../services/upv/salary.service";
import Image from "../Image/Image";
import StarCup from "./StarCup";
import StarPicture from "./StarPicture";

import {
  Black,
  White,
  Blue,
  LightBlue,
  Yellow,
  Red,
  Pink,
  Grey,
} from "../../themes/colors";
import { center } from "../../themes/styled";
import { Regular, Large, XLarge, XXLarge } from "../../themes/font";

const Container = styled.div`
  width: 100%;
  display: flex;
  border-radius: 18px;
  padding: 10px;
  margin: 20px 0px;
  box-sizing: border-box;
  background: ${(props) =>
    props.overall === "true"
      ? `linear-gradient(to right, ${White}, ${Grey})`
      : `linear-gradient(to right, ${Yellow}, ${LightBlue})`};
`;

const PositionStar = styled.div`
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

const AvatarStar = styled(Image)`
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

const InfoWrapper = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  overflow: hidden;

  @media (max-width: 640px) {
    flex-wrap: wrap;
    align-items: flex-start;
  }
`;

const StarInformationContainer = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 450px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-left: 10px;
  gap: 10px;
`;

const NameStar = styled.div`
  color: ${Blue};
  font-size: ${XXLarge};

  @media (max-width: 640px) {
    font-size: ${XLarge};
  }
`;

const InformationStar = styled.div`
  color: ${Black};

  @media (max-width: 640px) {
    font-size: 13px;
    line-height: 1.4;
  }
`;

const MobilePhotosBtn = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-self: flex-start;
    padding: 4px 12px;
    border-radius: 8px;
    background: linear-gradient(to right, ${Yellow}, ${LightBlue});
    color: ${Black};
    font-size: ${Regular};
    cursor: pointer;
    margin-top: 8px;
  }
`;

const DesktopEmpty = styled.div`
  height: 46px;

  @media (max-width: 768px) {
    display: none;
    height: 0px;
  }
`;

const PicturesContainer = styled.div`
  width: calc(25vw + 50px);
  min-width: calc(25vw + 50px);
  height: calc(2 * (7.5vw + 10px));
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

const PictureBorder = styled.div`
  ${center}
  padding: 0px;
  border-radius: 12px;
  border: solid 5px transparent;
  overflow: hidden;
  cursor: pointer;
  transition: border 0.3s ease-in-out;

  &:hover {
    border: solid 5px ${Blue};
  }
`;

const Picture = styled(Image)`
  width: 5vw;
  min-width: 5vw;
  height: 7.5vw;
  object-fit: cover;
`;

const EarningContainer = styled.div`
  flex: 1;
  min-width: 0;
  padding-left: clamp(8px, 3vw, 50px);
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 640px) {
    flex: none;
    width: 100%;
    padding-left: 0;
    padding-top: 8px;
  }
`;

const PriceStar = styled.div`
  border: solid 6px ${White};
  padding: 10px 20px;
  border-radius: 12px;
  background: linear-gradient(to right, ${Pink}, ${Red});
  color: ${White};
  font-size: ${Large};
  -webkit-text-stroke-width: 2px;
  -webkit-text-stroke-color: ${Black};
  overflow-wrap: break-word;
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
    props.overall === "true"
      ? `linear-gradient(to right, ${White}, ${Grey})`
      : `linear-gradient(to right, ${Yellow}, ${LightBlue})`};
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

function StarEarning({ data, overall }) {
  const [show, setShow] = useState(false);
  const [picture, setPicture] = useState(null);

  const price = useMemo(() => {
    return getPriceOneNight(data.earnings);
  }, [data.earnings]);

  const toggleModal = useCallback(() => {
    setShow(!show);
  }, [show]);

  const handleChangePicture = useCallback((value) => {
    setPicture(value);
  }, []);

  const handleModal = useCallback(
    (value) => {
      if (value) {
        setPicture(value);
      } else {
        setPicture(null);
      }
      toggleModal();
    },
    [toggleModal],
  );

  return (
    <Fragment>
      <Container overall={overall}>
        <PositionStar>{data.position}</PositionStar>
        <InfoWrapper>
          <AvatarContainer>
            <AvatarStar src={data.avatar} />
            <ViewProfile to={`/upv/star/${data.idStar}`} overall={overall}>
              View
            </ViewProfile>
          </AvatarContainer>
          <StarInformationContainer>
            <NameStar>
              {data.name} {data.other ? `(${data.other})` : ""}
            </NameStar>
            <InformationStar>
              ● Born: {data.born} ({data.age} year olds)
              <br />● Height: {data.height}
              <br />● Breast: {data.breast}{" "}
              <StarCup cup={data.cup}>({data.cup})</StarCup>
              <br />● Waist: {data.waist}
              <br />● Hips: {data.hips}
            </InformationStar>
            {data.album.length > 0 && (
              <MobilePhotosBtn
                onClick={() => handleModal(data.album[0].picture)}
              >
                Photos ({Math.min(data.album.length, 10)})
              </MobilePhotosBtn>
            )}
            <DesktopEmpty />
          </StarInformationContainer>
          <PicturesContainer>
            {data.album
              .filter((item, index) => index < 10)
              .map((item) => (
                <PictureBorder key={item.picture}>
                  <Picture
                    src={item.picture}
                    onClick={() => handleModal(item.picture)}
                    alt={""}
                  />
                </PictureBorder>
              ))}
          </PicturesContainer>
          <EarningContainer>
            <PriceStar>
              {priceCurrency(data.earnings)} ({priceCurrency(price)}) ❂
            </PriceStar>
          </EarningContainer>
        </InfoWrapper>
      </Container>
      <StarPicture
        show={show}
        toggleModal={toggleModal}
        listData={data.album
          .filter((item, index) => index < 10)
          .map((item) => item.picture)}
        data={picture}
        setData={handleChangePicture}
      />
    </Fragment>
  );
}

const MemoStarEarning = memo(StarEarning);

export default MemoStarEarning;
