import React, {
  useState,
  useRef,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";

import Input from "../../../components/UI/Input/Input";
import { jsString } from "../../../helpers/js-literal";
import Textarea from "../../../components/UI/Textarea/Textarea";

import {
  White,
  Black,
  Grey,
  Orange,
  Pink,
  LightPurple,
  DarkBlue,
  LightBlue,
  Green,
  Red,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Regular, Large, XLarge, XXLarge } from "../../../themes/font";
import { ALL_DVDS_RELEASE_BY_PAGE } from "../../../services/jav/dvds/main.service";
import { ALL_VIDEOS_BY_PAGE } from "../../../services/jav/videos.service";
import usePersistedTool from "../../../hooks/usePersistedTool";

const Container = styled.div`
  width: 100%;
  height: calc(var(--full-h) - var(--header-h));
  display: flex;
  flex-direction: column;
  padding: 35px clamp(20px, 8vw, 160px);
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;
  overflow: auto;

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

const Title = styled.div`
  ${center}
  font-size: ${XXLarge};
  font-weight: bold;
  color: ${LightPurple};
  margin-bottom: 80px;
`;

const Row = styled.div`
  flex: 1;
  display: flex;
  margin: 0px -30px;

  @media (max-width: 640px) {
    flex-direction: column;
    margin: 0;
  }
`;

const Column = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  margin: 0px 30px;

  @media (max-width: 640px) {
    margin: 0;
    margin-bottom: 20px;
  }
`;

const Content = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  margin-bottom: 30px;
`;

const Label = styled.div`
  font-size: ${XLarge};
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
`;

const Error = styled.div`
  color: ${(props) => (props.valid ? Green : Red)};
  font-size: ${Regular};
  font-weight: bold;
  margin-top: 10px;
`;

const TextareaCustom = styled(Textarea)`
  width: 100%;
`;

const InputCustom = styled(Input)`
  width: 100%;
`;

const ButtonCopy = styled.div`
  ${center};
  background: ${(props) =>
    props.$disabled ? Grey : props.$active ? DarkBlue : LightBlue};
  padding: 10px 30px;
  border-radius: 6px;
  box-shadow: none;
  white-space: nowrap;
  color: ${White};
  font-size: ${Large};
  text-align: center;
  cursor: ${(props) => (props.$disabled ? "not-allowed" : "pointer")};
  transition: background 0.3s ease-in-out;

  &:hover {
    background: ${(props) =>
      props.$disabled ? Grey : props.$active ? Green : LightBlue};
  }
`;

const ButtonReset = styled(ButtonCopy)`
  margin-top: 30px;
  background: ${Grey};
  color: ${Black};

  &:hover {
    background: ${Grey};
  }
`;

const STORAGE_KEY = "tool-jav-video-data";

function JAVVideoDataTool() {
  const { cache, markCopied, clearStorage } = usePersistedTool(STORAGE_KEY);

  const [code, setCode] = useState(cache.code ?? "");
  const [error, setError] = useState("");
  const [xid, setXid] = useState(cache.xid ?? "");
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ code, xid }));
  }, [code, xid]);

  const result = useMemo(() => {
    if (!code && !xid) {
      return "";
    }

    return `{ code: ${jsString(code)}, xid: ${jsString(xid)} },`;
  }, [code, xid]);

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (code) {
      const noDvds = !ALL_DVDS_RELEASE_BY_PAGE(code).size;
      const hasVideos = !!ALL_VIDEOS_BY_PAGE(code).size;
      setError(
        noDvds
          ? "Code is not exist"
          : hasVideos
            ? "Code is exist"
            : "Code is valid",
      );
    } else {
      setError("");
    }
  }, [code]);

  const copyToClipboard = useCallback(() => {
    if (result && !copied) {
      const textarea = document.createElement("textarea");
      textarea.style.position = "fixed";
      textarea.style.left = "0";
      textarea.style.top = "0";
      textarea.style.opacity = "0";
      textarea.value = result;
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      markCopied();
      setCopied(true);
      if (timer.current) {
        clearTimeout(timer.current);
      }
      timer.current = setTimeout(() => {
        setCopied(false);
      }, 1000);
    }
  }, [result, copied, markCopied]);

  return (
    <Container>
      <Title>JAV VIDEO DATA TOOL</Title>
      <Row>
        <Column>
          <Label style={{ color: DarkBlue }}>FORM</Label>
          <Content>
            <InputCustom
              placeholder={"Code..."}
              value={code}
              onChange={(e) => setCode(e.target.value.trim().toUpperCase())}
            />
            {error && <Error valid={error === "Code is valid"}>{error}</Error>}
          </Content>
          <Content>
            <InputCustom
              placeholder={"Xid..."}
              value={xid}
              onChange={(e) => setXid(e.target.value.trim())}
            />
          </Content>
        </Column>
        <Column>
          <Label style={{ color: LightBlue }}>RESULT</Label>
          <Content>
            <TextareaCustom
              readOnly={true}
              rows={12}
              placeholder={"Result..."}
              value={result}
            />
          </Content>
          <ButtonCopy
            $disabled={!result}
            $active={copied}
            type="button"
            onClick={copyToClipboard}
          >
            {copied ? "Copied To Clipboard" : "Copy To Clipboard"}
          </ButtonCopy>
          <ButtonReset
            $disabled={!result}
            type="button"
            onClick={() => {
              clearStorage();
              setCode("");
              setXid("");
            }}
          >
            Reset
          </ButtonReset>
        </Column>
      </Row>
    </Container>
  );
}

export default JAVVideoDataTool;
