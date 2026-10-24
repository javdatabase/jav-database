import React, { useState, useEffect, useSyncExternalStore } from "react";
import styled from "styled-components";

import {
  debugDvds,
  debugIdols,
  debugVideos,
  debugIdolsLowPictures,
  debugIdolsIncompleteInfo,
} from "../../utils/debug-data";
import {
  subscribePosterScan,
  getPosterScanState,
  startPosterScan,
  stopPosterScan,
} from "../../utils/poster-scan-store";

import { White, Orange, Pink, Yellow, Green } from "../../themes/colors";
import { center, fadeIn } from "../../themes/styled";
import { Regular, Large, XXLarge } from "../../themes/font";

const Container = styled.div`
  width: 100%;
  height: calc(var(--full-h) - var(--header-h));
  display: flex;
  flex-direction: column;
  padding: 35px clamp(16px, 4vw, 60px);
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
  color: ${Yellow};
  margin-bottom: 40px;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  &:last-child {
    border-bottom: none;
  }
`;

const Label = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: ${Large};
  font-weight: bold;
  color: ${White};
  margin-bottom: 10px;
  white-space: nowrap;
`;

const ScanButton = styled.button`
  font-size: ${Regular};
  font-weight: normal;
  color: ${Yellow};
  background: transparent;
  border: 1px solid ${Yellow};
  padding: 4px 12px;
  border-radius: 20px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

const Progress = styled.span`
  font-size: ${Regular};
  font-weight: normal;
  color: ${Green};
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Tag = styled.div`
  font-size: ${Regular};
  color: ${({ $copied }) => ($copied ? Green : Orange)};
  background: ${({ $copied }) =>
    $copied ? "rgba(23, 191, 68, 0.15)" : "rgba(252, 103, 103, 0.1)"};
  border: 1px solid
    ${({ $copied }) =>
      $copied ? "rgba(23, 191, 68, 0.5)" : "rgba(252, 103, 103, 0.35)"};
  padding: 4px 12px;
  border-radius: 20px;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    background 0.15s,
    border-color 0.15s,
    color 0.15s;

  &:hover {
    background: ${({ $copied }) =>
      $copied ? "rgba(23, 191, 68, 0.25)" : "rgba(252, 103, 103, 0.25)"};
    border-color: ${({ $copied }) => ($copied ? Green : Orange)};
  }

  &:active {
    background: ${({ $copied }) =>
      $copied ? "rgba(23, 191, 68, 0.4)" : "rgba(252, 103, 103, 0.45)"};
  }
`;

const None = styled.div`
  font-size: ${Large};
  color: ${Orange};
  font-style: italic;
`;

function DebugRow({ label, data, action }) {
  const [copied, setCopied] = useState(null);
  const isEmpty = typeof data === "string";

  function handleCopy(text, i) {
    navigator.clipboard.writeText(text);
    setCopied(i);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <Section>
      <Label>
        ● {label}
        {action}
      </Label>
      {isEmpty ? (
        <None>{data}</None>
      ) : (
        <TagList>
          {data.map((item, i) => (
            <Tag key={i} $copied={copied === i} onClick={() => handleCopy(item, i)}>
              {item}
            </Tag>
          ))}
        </TagList>
      )}
    </Section>
  );
}

function Debug() {
  const [alreadyExistDvds, setAlreadyExistDvds] = useState("");
  const [alreadyExistPoster, setAlreadyExistPoster] = useState("");
  const [posterIsFalsy, setPosterIsFalsy] = useState("");
  const [alreadyExistIdIdols, setAlreadyExistIdIdols] = useState("");
  const [alreadyExistVideos, setAlreadyExistVideos] = useState("");
  const [videoIsFalsy, setVideoIsFalsy] = useState("");
  const [lowPictures, setLowPictures] = useState("");
  const [incompleteInfo, setIncompleteInfo] = useState("");
  const posterScan = useSyncExternalStore(
    subscribePosterScan,
    getPosterScanState
  );
  const scanStarted = posterScan.running || posterScan.finished;

  function handleScanPosters() {
    posterScan.running ? stopPosterScan() : startPosterScan();
  }

  const posterErrors = [
    ...(Array.isArray(posterIsFalsy) ? posterIsFalsy : []),
    ...posterScan.errors,
  ];

  useEffect(() => {
    setTimeout(() => {
      const dvds = debugDvds();
      setAlreadyExistDvds(dvds.alreadyExistDvd);
      setAlreadyExistPoster(dvds.alreadyExistPoster);
      setPosterIsFalsy(dvds.posterIsFalsy);
      const idols = debugIdols();
      setAlreadyExistIdIdols(idols);
      const videos = debugVideos();
      setAlreadyExistVideos(videos.alreadyExistVideo);
      setVideoIsFalsy(videos.videoIsFalsy);
      setLowPictures(debugIdolsLowPictures());
      setIncompleteInfo(debugIdolsIncompleteInfo());
    }, 0);
  }, []);

  return (
    <Container>
      <Title>WARNING DATA</Title>
      <DebugRow label="Dvds Already Exists" data={alreadyExistDvds} />
      <DebugRow label="Poster Already Exists" data={alreadyExistPoster} />
      <DebugRow
        label="Poster Error"
        data={
          posterErrors.length ? posterErrors : posterIsFalsy && "* none *"
        }
        action={
          <>
            <ScanButton onClick={handleScanPosters}>
              {posterScan.running ? "Stop scan" : "Scan posters"}
            </ScanButton>
            {scanStarted && (
              <Progress>
                {posterScan.done}/{posterScan.total}
                {posterScan.finished && " done"}
              </Progress>
            )}
          </>
        }
      />
      <DebugRow label="ID Idols Already Exists" data={alreadyExistIdIdols} />
      <DebugRow label="Videos Already Exists" data={alreadyExistVideos} />
      <DebugRow label="Videos Error" data={videoIsFalsy} />
      <DebugRow label="Idols/Stars Low Pictures" data={lowPictures} />
      <DebugRow label="Idols/Stars Incomplete Info" data={incompleteInfo} />
    </Container>
  );
}

export default Debug;
