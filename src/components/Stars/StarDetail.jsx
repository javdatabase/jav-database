import React, { Fragment, memo, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { get } from "lodash";
import styled from "styled-components";
import { Link } from "react-router-dom";

import Backdrop from "../UI/Backdrop/Backdrop";
import Image from "../Image/Image";
import StarCup from "./StarCup";

import { Black, White, Grey, Blue } from "../../themes/colors";
import { center, fadeIn } from "../../themes/styled";
import { Large, XXLarge } from "../../themes/font";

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
  background: linear-gradient(to right, ${Grey}, ${Blue});
  animation: ${fadeIn} 0.3s ease-in-out;
`;

const Wrapper = styled.div`
  display: flex;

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

const AvatarStar = styled(Image)`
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

const NameStar = styled.div`
  color: ${Black};
  font-size: ${XXLarge};
`;

const InformationStar = styled.div`
  color: ${White};
  font-size: ${Large};
  line-height: 30px;
`;

const DesktopEmpty = styled.div`
  height: 46px;

  @media (max-width: 768px) {
    display: none;
    height: 0px;
  }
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
  background: linear-gradient(to right, ${Grey}, ${Blue});
  text-decoration: none;
  color: ${Black};
  font-size: ${Large};
  transition: height 0.3s ease-in-out;

  ${Container}:hover & {
    height: 50px;
    border: solid 1px ${Black};
  }
`;

function StarDetail({ show, toggleModal, data }) {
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

  return createPortal(
    <Fragment>
      <Backdrop show={show} hiddenModal={toggleModal} />
      <Container show={show}>
        <Wrapper>
          <AvatarContainer>
            <AvatarStar src={get(data, "avatar", null)} />
            <ViewProfile to={`/upv/star/${get(data, "idStar", "")}`}>
              View
            </ViewProfile>
          </AvatarContainer>
          <DetailContainer>
            <NameStar>
              {get(data, "name", "")}{" "}
              {get(data, "other", "") ? `(${get(data, "other")})` : ""}
            </NameStar>
            <InformationStar>
              ● Born: {get(data, "born", "")} ({get(data, "age", "")} year olds)
              <br />● Height: {get(data, "height", "")}
              <br />● Breast: {get(data, "breast", "")}{" "}
              <StarCup cup={get(data, "cup", "")}>
                ({get(data, "cup", "")})
              </StarCup>
              <br />● Waist: {get(data, "waist", "")}
              <br />● Hips: {get(data, "hips", "")}
            </InformationStar>
            <DesktopEmpty />
          </DetailContainer>
        </Wrapper>
      </Container>
    </Fragment>,
    document.body,
  );
}

const MemoStarDetail = memo(StarDetail);

export default MemoStarDetail;
