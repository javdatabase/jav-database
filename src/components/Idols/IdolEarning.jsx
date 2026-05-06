import React, { Fragment, memo, useState, useMemo, useCallback } from "react";
import { get } from "lodash";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

import { priceCurrency } from "../../helpers/render-price";
import { checkBestIdol } from "../../services/jav/common.service";
import { getPriceOneNight } from "../../services/jav/earnings.service";
import Image from "../Image/Image";
import IdolCup from "./IdolCup";
import IdolStyle from "./IdolStyle";
import IdolPicture from "./IdolPicture";

import {
  Black,
  White,
  Grey,
  Red,
  Pink,
  Orange,
  Yellow,
  DarkBlue,
  LightBlue,
  LightPurple,
  DarkPurple,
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
  background: linear-gradient(to right, ${White}, ${Grey});
`;

const PositionIdol = styled.div`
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
  color: ${Pink};
  font-size: ${XXLarge};

  @media (max-width: 640px) {
    font-size: ${XLarge};
  }
`;

const InformationIdol = styled.div`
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
    background: linear-gradient(to right, ${LightBlue}, ${DarkBlue});
    color: ${White};
    font-size: ${Regular};
    cursor: pointer;
    margin-top: 8px;
  }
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
    border: solid 5px ${Pink};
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

const PriceIdol = styled.div`
  border: solid 6px ${White};
  padding: 10px 20px;
  border-radius: 12px;
  background: linear-gradient(to right, ${LightBlue}, ${DarkBlue});
  color: ${White};
  font-size: ${Large};
  -webkit-text-stroke-width: 2px;
  -webkit-text-stroke-color: ${Black};
  overflow-wrap: break-word;
`;

const BonusContainer = styled.div`
  color: transparent;
  font-size: ${Large};
  -webkit-text-stroke-width: 2px;
  -webkit-text-stroke-color: ${Black};
  overflow-wrap: break-word;
`;

const BonusIdol = styled(PriceIdol)`
  border: solid 6px ${White};
  background: linear-gradient(to right, ${LightPurple}, ${DarkPurple});
  color: ${White};
  margin-top: 10px;
  font-size: ${Large};
  -webkit-text-stroke-width: 2px;
  -webkit-text-stroke-color: ${Black};
  overflow-wrap: break-word;
`;

const TotalIdol = styled(BonusIdol)`
  border: solid 6px ${Red};
  background: linear-gradient(to right, ${Yellow}, ${Orange});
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
  background: linear-gradient(to right, ${White}, ${Grey});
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

function IdolEarning({ data, overall }) {
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [picture, setPicture] = useState(null);

  const price = useMemo(() => {
    return getPriceOneNight(data.earnings);
  }, [data.earnings]);

  const total = useMemo(() => {
    return data.bonus * 4 + data.earnings;
  }, [data.bonus, data.earnings]);

  const fee = useMemo(() => {
    return getPriceOneNight(total);
  }, [total]);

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
    [toggleModal]
  );

  return (
    <Fragment>
      <Container>
        <PositionIdol>{data.position}</PositionIdol>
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
            <ViewProfile to={`/jav/idol/${data.idIdol}`}>View</ViewProfile>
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
            {data.album.length > 0 && (
              <MobilePhotosBtn
                onClick={() => handleModal(data.album[0].picture)}
              >
                Photos ({Math.min(data.album.length, 10)})
              </MobilePhotosBtn>
            )}
          </IdolInformationContainer>
          <PicturesContainer>
            {data.album
              .filter((_item, index) => index < 10)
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
            {overall ? (
              <PriceIdol>
                {priceCurrency(total)} ({priceCurrency(fee)}) ❂
              </PriceIdol>
            ) : (
              <>
                {!get(location.state, "bonus", false) && (
                  <PriceIdol>
                    {priceCurrency(data.earnings)} ({priceCurrency(price)}) ❂
                  </PriceIdol>
                )}
                {!!data.bonus &&
                  (!get(location.state, "original", false) ||
                    !!get(location.state, "bonus", false)) &&
                  (!!get(location.state, "bonus", false) ? (
                    <BonusIdol>{priceCurrency(data.bonus)} ❂</BonusIdol>
                  ) : (
                    <BonusContainer>
                      +<BonusIdol>{priceCurrency(data.bonus)} ❂</BonusIdol> * 4
                      =
                      <TotalIdol>
                        {priceCurrency(total)} ({priceCurrency(fee)}) ❂
                      </TotalIdol>
                    </BonusContainer>
                  ))}
              </>
            )}
          </EarningContainer>
        </InfoWrapper>
      </Container>
      <IdolPicture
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

const MemoIdolEarning = memo(IdolEarning);

export default MemoIdolEarning;
