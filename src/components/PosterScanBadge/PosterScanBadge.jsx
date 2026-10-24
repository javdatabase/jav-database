import React, { useState, useEffect, useSyncExternalStore } from "react";
import { Link, matchPath, useLocation } from "react-router-dom";
import styled from "styled-components";

import {
  subscribePosterScan,
  getPosterScanState,
  stopPosterScan,
} from "../../utils/poster-scan-store";
import RollingIcon from "../../assets/images/ic_rolling/ic_rolling.svg";

import { Black, White, Grey, Orange, Pink, Green } from "../../themes/colors";
import { fadeIn } from "../../themes/styled";
import { Small, Regular } from "../../themes/font";

const Container = styled.div`
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 500;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: calc(100vw - 160px);
  padding: 8px 10px 8px 14px;
  box-sizing: border-box;
  border-radius: 30px;
  background: ${Black};
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0px 0px 20px 0px ${Black};
  overflow: hidden;
  animation: ${fadeIn} 0.3s ease-in-out;
`;

const Bar = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  height: 3px;
  width: ${({ $percent }) => $percent}%;
  background: linear-gradient(to right, ${Orange}, ${Pink});
  transition: width 0.5s linear;
`;

const Spinner = styled.img`
  width: 18px;
  height: 18px;
  flex-shrink: 0;
`;

const Info = styled(Link)`
  display: flex;
  flex-direction: column;
  min-width: 0;
  text-decoration: none;
  color: ${White};
  font-size: ${Regular};
  line-height: 1.3;

  span,
  small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  small {
    font-size: ${Small};
    color: ${({ $hasErrors }) => ($hasErrors ? Orange : Grey)};
  }
`;

const Action = styled.button`
  flex-shrink: 0;
  font-size: ${Regular};
  color: ${({ $done }) => ($done ? Green : Orange)};
  background: transparent;
  border: 1px solid currentColor;
  border-radius: 20px;
  padding: 2px 10px;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

function PosterScanBadge() {
  const scan = useSyncExternalStore(subscribePosterScan, getPosterScanState);
  const { pathname } = useLocation();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (scan.running) setDismissed(false);
  }, [scan.running]);

  const onDebug = matchPath({ path: "/debug" }, pathname);
  if (onDebug || dismissed || !(scan.running || scan.finished)) return null;

  const percent = scan.total ? Math.floor((scan.done / scan.total) * 100) : 0;
  const errorCount = scan.errors.length;

  return (
    <Container>
      {scan.running && <Spinner src={RollingIcon} alt={""} />}
      <Info to={"/debug"} $hasErrors={errorCount > 0}>
        <span>{scan.running ? "Scanning posters" : "Poster scan done"}</span>
        <small>
          {percent}% · {scan.done}/{scan.total} · {errorCount} error
          {errorCount === 1 ? "" : "s"}
        </small>
      </Info>
      {scan.running ? (
        <Action onClick={stopPosterScan}>Stop</Action>
      ) : (
        <Action $done onClick={() => setDismissed(true)}>
          ✕
        </Action>
      )}
      <Bar $percent={percent} />
    </Container>
  );
}

export default PosterScanBadge;
