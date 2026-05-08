import React, { Fragment, memo, useEffect, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { get } from "lodash";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

import { getIdolRank, checkBestIdol } from "../../services/jav/common.service";
import { IDOL_PROFILE } from "../../services/jav/idols.service";
import Backdrop from "../UI/Backdrop/Backdrop";
import Image from "../Image/Image";
import IdolCup from "./IdolCup";
import IdolStyle from "./IdolStyle";
import DvdPoster from "../Dvds/DvdPoster";

import {
  Pink,
  Orange,
  Black,
  White,
  Yellow,
  LightBlue,
  Red,
  DarkPurple,
  LightPurple,
} from "../../themes/colors";
import { center, fadeIn } from "../../themes/styled";
import { Regular, Large, XLarge, XXLarge } from "../../themes/font";

const Container = styled.div`
  position: fixed;
  z-index: 520;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: ${(props) => (props.show ? "block" : "none")};
  padding: 10px;
  border-radius: 18px;
  max-width: 95vw;
  max-height: 90vh;
  overflow-y: auto;
  box-sizing: border-box;
  background: ${(props) =>
    props.queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.runnerUp
        ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
        : `linear-gradient(to right,  ${Orange}, ${Pink})`};
  animation: ${fadeIn} 0.3s ease-in-out;
`;

const Wrapper = styled.div`
  display: flex;
  margin-bottom: 10px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`;

const AvatarContainer = styled.div`
  position: relative;
  width: clamp(180px, 16vw, 280px);
  aspect-ratio: 8 / 11;
  border-radius: 18px;
  overflow: hidden;

  @media (max-width: 600px) {
    width: min(80vw, 280px);
    height: calc(min(80vw, 280px) * 11 / 8);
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
  width: 100%;
  height: 100%;
  border-radius: 18px;
  object-fit: cover;
`;

const DetailContainer = styled.div`
  width: clamp(180px, 28vw, 450px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 10px 10px 20px;
  box-sizing: border-box;

  @media (max-width: 600px) {
    width: min(80vw, 280px);
    padding: 10px 5px;
    min-height: 180px;
  }
`;

const NameIdol = styled.div`
  color: ${Black};
  font-size: ${XXLarge};
`;

const InformationIdol = styled.div`
  color: ${White};
  font-size: ${Large};
  line-height: 30px;
`;

const StylesIdolContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const StyleIdol = styled(IdolStyle)`
  border: solid 2px ${Black};
  margin-top: 10px;
`;

const DvdWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 10px 2px 5px;
  gap: 10px;

  @media (max-width: 600px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    padding: 10px;
  }
`;

const DvdItem = styled.div`
  ${center}
  flex-direction: column;
`;

const PosterDvd = styled(DvdPoster)`
  width: clamp(60px, 7.5vw, 120px);
  aspect-ratio: 3 / 2;
  height: auto;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const CodeDvd = styled.div`
  margin-top: 5px;
  font-size: ${Regular};
  color: ${Black};
  cursor: pointer;
`;

const ViewProfile = styled(Link)`
  position: absolute;
  bottom: 0px;
  ${center}
  width: 100%;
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
  font-size: ${Large};
  transition: height 0.3s ease-in-out;

  ${Container}:hover & {
    height: 50px;
    border: solid 1px ${Black};
  }
`;

function IdolDetail({ show, toggleModal, data }) {
  const location = useLocation();

  const dvds = useMemo(
    () =>
      data
        ? IDOL_PROFILE(data.idIdol, false).dvds.filter(
            (_item, index) => index < 6,
          )
        : [],
    [data],
  );

  const controlModal = useCallback(
    (event) => {
      if (event.key === "Escape") {
        toggleModal();
      }
    },
    [toggleModal],
  );

  useEffect(() => {
    if (show) {
      window.addEventListener("keyup", controlModal);
    } else {
      window.removeEventListener("keyup", controlModal);
    }

    return () => {
      window.removeEventListener("keyup", controlModal);
    };
  }, [show, controlModal]);

  const copyToClipboard = useCallback((code) => {
    const textarea = document.createElement("textarea");
    textarea.style.position = "fixed";
    textarea.style.left = "0";
    textarea.style.top = "0";
    textarea.style.opacity = "0";
    textarea.value = code;
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }, []);

  return createPortal(
    <Fragment>
      <Backdrop show={show} hiddenModal={toggleModal} />
      <Container
        queen={getIdolRank(get(data, "idIdol", "")) === 1}
        runnerUp={getIdolRank(get(data, "idIdol", "")) === 2}
        show={show}
      >
        <Wrapper>
          <AvatarContainer>
            {checkBestIdol(get(data, "idIdol", "")) && (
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
            <AvatarIdol src={get(data, "avatar", null)} />
            <ViewProfile
              to={`/jav/idol/${get(data, "idIdol", "")}`}
              queen={(getIdolRank(get(data, "idIdol", "")) === 1).toString()}
              runner={(getIdolRank(get(data, "idIdol", "")) === 2).toString()}
            >
              View
            </ViewProfile>
          </AvatarContainer>
          <DetailContainer>
            <NameIdol>
              {get(data, "name", "")}{" "}
              {get(data, "other", "") ? `(${get(data, "other")})` : ""}
            </NameIdol>
            <InformationIdol>
              ● Born: {get(data, "born", "")} ({get(data, "age", "")} year olds)
              <br />● Height: {get(data, "height", "")}
              <br />● Breast: {get(data, "breast", "")}{" "}
              <IdolCup cup={get(data, "cup", "")}>
                ({get(data, "cup", "")})
              </IdolCup>
              <br />● Waist: {get(data, "waist", "")}
              <br />● Hips: {get(data, "hips", "")}
            </InformationIdol>
            <StylesIdolContainer>
              {get(data, "styles", []).map((item) => (
                <StyleIdol key={item.tag} tag={item.tag} />
              ))}
            </StylesIdolContainer>
          </DetailContainer>
        </Wrapper>
        <DvdWrapper>
          {dvds.map((item) => (
            <DvdItem key={item.idDvd}>
              <PosterDvd src={item.poster} />
              <CodeDvd onClick={() => copyToClipboard(item.code)}>
                {item.code}
              </CodeDvd>
            </DvdItem>
          ))}
        </DvdWrapper>
      </Container>
    </Fragment>,
    document.body,
  );
}

const MemoIdolDetail = memo(IdolDetail);

export default MemoIdolDetail;
