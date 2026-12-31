import React, {
  Fragment,
  memo,
  useState,
  useRef,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

import {
  checkVideo,
  getIdolDetail,
  getIdolRank,
} from "../../services/jav/common.service";
import { VIDEO_CONTENT } from "../../services/jav/videos.service";
import DvdPoster from "./DvdPoster";
import IdolTag from "../Idols/IdolTag";
import IdolDetail from "../Idols/IdolDetail";
import ClipboardPurpleIcon from "../../assets/images/ic_clipboard_purple/ic_clipboard_purple.svg";
import ClipboardGreenIcon from "../../assets/images/ic_clipboard_green/ic_clipboard_green.svg";

import {
  Black,
  White,
  Pink,
  Orange,
  DarkBlue,
  LightBlue,
  Yellow,
  Red,
  Green,
} from "../../themes/colors";
import { center, fadeIn } from "../../themes/styled";
import { Regular, XLarge } from "../../themes/font";

const Container = styled.div`
  position: relative;
  ${center}
  animation: ${fadeIn} 1s linear;
`;

const PosterDvdContainer = styled.div`
  ${center}
  width: calc(clamp(200px, 36vw, 520px) + 6px);
  height: calc(clamp(133px, 24vw, 347px) + 6px);
  flex-shrink: 0;
  background: ${(props) =>
    props.$uncensored
      ? `linear-gradient(to right, ${DarkBlue}, ${LightBlue})`
      : `linear-gradient(to right, ${Pink}, ${Orange})`};

  @media (max-width: 640px) {
    width: calc(min(40vw, 160px) + 6px);
    height: calc(min(27vw, 107px) + 6px);
  }
`;

const PosterDvd = styled(DvdPoster)`
  width: clamp(200px, 36vw, 520px);
  aspect-ratio: 3 / 2;
  height: auto;

  @media (max-width: 640px) {
    width: min(40vw, 160px);
    height: min(27vw, 107px);
  }
`;

const DetailContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  height: calc(clamp(133px, 24vw, 347px) + 6px);
  gap: 10px;

  @media (max-width: 640px) {
    padding: 10px;
    height: calc(min(27vw, 107px) + 6px);
  }
`;

const CodeDvdContainer = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;

  &:hover img {
    display: unset;
  }
`;

const CodeDvd = styled.p`
  font-size: ${XLarge};
  background: ${(props) =>
    props.$uncensored
      ? `linear-gradient(to right, ${DarkBlue}, ${LightBlue})`
      : `linear-gradient(to right, ${Pink}, ${Orange})`};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0px;
`;

const ButtonImage = styled.img`
  display: none;
  width: 15px;
  height: 15px;
  margin-left: 5px;
`;

const Title = styled.div`
  color: ${White};
  font-size: ${Regular};
`;

const IdolsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

const TagIdol = styled(IdolTag)`
  cursor: pointer;
  margin-top: 10px;
  background: ${(props) =>
    props.$queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.$runnerUp
        ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
        : `linear-gradient(to right,  ${Orange}, ${Pink})`};
`;

const VideoButtonLink = styled(Link)`
  position: absolute;
  right: 0px;
  top: 1px;
  z-index: 500;
  ${center};
  width: 25px;
  height: 25px;
  border-radius: 25px;
  background: ${Yellow};

  @media (max-width: 640px) {
    top: auto;
    bottom: 0px;
    right: 30px;
  }
`;

const WebVideoButtonLink = styled.a`
  position: absolute;
  right: 0px;
  top: 36px;
  z-index: 500;
  ${center};
  width: 25px;
  height: 25px;
  border-radius: 25px;
  background: ${Green};

  @media (max-width: 640px) {
    top: auto;
    bottom: 0px;
    right: 0px;
  }
`;

const Dot = styled.span`
  width: 0;
  height: 0;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-left: 10px solid ${Black};
  margin-left: 3px;
`;

function NewDvdReleaseDetail({ data, active }) {
  const [show, setShow] = useState(false);
  const [idol, setIdol] = useState(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  const link = useMemo(() => {
    return `https://vlxx.luxe/${VIDEO_CONTENT(data?.code ?? "")?.xid ?? ""}`;
  }, [data]);

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  const toggleModal = useCallback(() => {
    setShow(!show);
  }, [show]);

  const handleChangeIdol = useCallback(
    (value) => {
      if (value) {
        const response = getIdolDetail(value.idIdol);
        setIdol(response);
      } else {
        setIdol(null);
      }
      toggleModal();
    },
    [toggleModal],
  );

  const copyToClipboard = useCallback(() => {
    if (data.code && !copied) {
      const textarea = document.createElement("textarea");
      textarea.style.position = "fixed";
      textarea.style.left = "0";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      textarea.value = data.code;
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      if (timer.current) {
        clearTimeout(timer.current);
      }
      timer.current = setTimeout(() => {
        setCopied(false);
      }, 1000);
    }
  }, [data, copied]);

  return (
    <Fragment>
      {active && (
        <Container>
          <PosterDvdContainer $uncensored={data.type === "Uncensored"}>
            <PosterDvd src={data.poster} />
          </PosterDvdContainer>
          <DetailContainer>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              <CodeDvdContainer onClick={copyToClipboard}>
                <CodeDvd $uncensored={data.type === "Uncensored"}>
                  {data.code}
                </CodeDvd>
                <ButtonImage
                  src={copied ? ClipboardGreenIcon : ClipboardPurpleIcon}
                />
              </CodeDvdContainer>
              {checkVideo(data.code) && (
                <Fragment>
                  <VideoButtonLink to={`/jav/video/${data.code}`}>
                    <Dot />
                  </VideoButtonLink>
                  <WebVideoButtonLink
                    href={link}
                    target={"_blank"}
                    rel={"noreferrer noopener"}
                  >
                    <Dot style={{ borderLeft: `10px solid ${White}` }} />
                  </WebVideoButtonLink>
                </Fragment>
              )}
            </div>
            <Title>{data.title}</Title>
            <IdolsContainer>
              {data.idols.map((item) => (
                <TagIdol
                  key={item.idIdol}
                  $queen={getIdolRank(item.idIdol) === 1}
                  $runnerUp={getIdolRank(item.idIdol) === 2}
                  name={item.name}
                  onClick={() => handleChangeIdol(item)}
                />
              ))}
            </IdolsContainer>
          </DetailContainer>
        </Container>
      )}
      {show && <IdolDetail show={show} toggleModal={toggleModal} data={idol} />}
    </Fragment>
  );
}

const MemoNewDvdReleaseDetail = memo(NewDvdReleaseDetail);

export default MemoNewDvdReleaseDetail;
