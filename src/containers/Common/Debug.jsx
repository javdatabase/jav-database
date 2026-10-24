import React, { useState, useEffect, useSyncExternalStore } from "react";
import styled from "styled-components";

import {
  debugDvds,
  debugIdols,
  debugVideos,
  debugIdolsLowPictures,
  debugIdolsIncompleteInfo,
} from "../../utils/debug-data";
import { posterScan, idolScan } from "../../utils/scan-store";
import { ScanStats } from "../../components/ScanBadge/ScanBadge";
import { ScanChip } from "../../themes/components";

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

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TAG_TONES = {
  default: { color: Orange, rgb: "252, 103, 103" },
  loadError: { color: Yellow, rgb: "247, 255, 0" },
  copied: { color: Green, rgb: "23, 191, 68" },
};

const tone = (props) =>
  TAG_TONES[props.$copied ? "copied" : props.$tone] || TAG_TONES.default;

const Tag = styled.div`
  font-size: ${Regular};
  color: ${(props) => tone(props).color};
  background: rgba(${(props) => tone(props).rgb}, 0.1);
  border: 1px solid rgba(${(props) => tone(props).rgb}, 0.35);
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
    background: rgba(${(props) => tone(props).rgb}, 0.25);
    border-color: ${(props) => tone(props).color};
  }

  &:active {
    background: rgba(${(props) => tone(props).rgb}, 0.45);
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
          {data.map((item, i) => {
            // scan results are { code, status }; other rows are plain strings
            const text = typeof item === "string" ? item : item.code;
            const loadError = item.status === "error";
            return (
              <Tag
                key={i}
                $copied={copied === i}
                $tone={loadError ? "loadError" : "default"}
                title={loadError ? "Load error" : undefined}
                onClick={() => handleCopy(text, i)}
              >
                {text}
              </Tag>
            );
          })}
        </TagList>
      )}
    </Section>
  );
}

function ScanAction({ store, scan, idleLabel }) {
  return (
    <>
      <ScanChip onClick={scan.running ? store.stop : store.start}>
        {scan.running ? "Stop scan" : idleLabel}
      </ScanChip>
      {(scan.running || scan.finished) && (
        <ScanStats scan={scan} size={Regular} />
      )}
    </>
  );
}

// One tag per idol; a load error on any of their images wins over a placeholder
function groupByCode(errors) {
  const byCode = new Map();
  for (const error of errors) {
    if (byCode.get(error.code)?.status !== "error") {
      byCode.set(error.code, error);
    }
  }
  return [...byCode.values()];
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
  const posterScanState = useSyncExternalStore(
    posterScan.subscribe,
    posterScan.getState
  );
  const idolScanState = useSyncExternalStore(
    idolScan.subscribe,
    idolScan.getState
  );

  const posterErrors = [
    ...(Array.isArray(posterIsFalsy) ? posterIsFalsy : []),
    ...posterScanState.errors,
  ];
  const idolImageErrors = groupByCode(idolScanState.errors);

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
          <ScanAction
            store={posterScan}
            scan={posterScanState}
            idleLabel="Scan posters"
          />
        }
      />
      <DebugRow label="ID Idols Already Exists" data={alreadyExistIdIdols} />
      <DebugRow label="Videos Already Exists" data={alreadyExistVideos} />
      <DebugRow label="Videos Error" data={videoIsFalsy} />
      <DebugRow label="Idols/Stars Low Pictures" data={lowPictures} />
      <DebugRow label="Idols/Stars Incomplete Info" data={incompleteInfo} />
      <DebugRow
        label="Idols/Stars Image Error"
        data={idolImageErrors.length ? idolImageErrors : "* none *"}
        action={
          <ScanAction
            store={idolScan}
            scan={idolScanState}
            idleLabel="Scan idol images"
          />
        }
      />
    </Container>
  );
}

export default Debug;
