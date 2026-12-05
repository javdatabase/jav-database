import React, { useState, useEffect, useSyncExternalStore } from "react";
import { Link, matchPath, useLocation } from "react-router-dom";
import styled from "styled-components";

import { posterScan, idolScan } from "../../utils/scan-store";
import RollingIcon from "../../assets/images/ic_rolling/ic_rolling.svg";

import { ScanChip } from "../../themes/components";
import {
  Black,
  White,
  Orange,
  Pink,
  Red,
  Blue,
  Green,
} from "../../themes/colors";
import { fadeIn } from "../../themes/styled";
import { Small, Regular } from "../../themes/font";

const Stack = styled.div`
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 500;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  max-width: calc(100vw - 160px);
`;

const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 100%;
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

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const Stats = styled.small`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${({ $size }) => $size || Small};
  font-weight: normal;
  color: rgba(255, 255, 255, 0.6);

  b {
    font-weight: normal;
    color: ${Red};
  }
`;

// Done count turns from blue to green once it reaches the total
const Count = styled.span`
  color: ${({ $complete }) => ($complete ? Green : Blue)};
`;

const Total = styled.span`
  color: ${Green};
`;

// Shared with the Debug page so progress reads the same everywhere
function ScanStats({ scan, size }) {
  const percent = scan.total ? Math.floor((scan.done / scan.total) * 100) : 0;
  const errorCount = scan.errors.length;
  const complete = scan.total > 0 && scan.done === scan.total;
  return (
    <Stats $size={size}>
      {percent}% · <Count $complete={complete}>{scan.done}</Count>/
      <Total>{scan.total}</Total> ·{" "}
      <b>
        {errorCount} error{errorCount === 1 ? "" : "s"}
      </b>
    </Stats>
  );
}

// How long the final result stays visible after a scan ends
const FINISHED_VISIBLE_MS = 4000;

function ScanBadgeItem({ store }) {
  const scan = useSyncExternalStore(store.subscribe, store.getState);
  const [, setNow] = useState(0);

  // based on the store's finish time, so remounting (e.g. leaving /debug) doesn't show it again
  const remaining = scan.finished
    ? scan.finishedAt + FINISHED_VISIBLE_MS - Date.now()
    : 0;

  useEffect(() => {
    if (!scan.finished) return;
    const left = scan.finishedAt + FINISHED_VISIBLE_MS - Date.now();
    if (left <= 0) return;
    const timer = setTimeout(() => setNow(Date.now()), left);
    return () => clearTimeout(timer);
  }, [scan.finished, scan.finishedAt]);

  if (!scan.running && remaining <= 0) return null;

  const percent = scan.total ? Math.floor((scan.done / scan.total) * 100) : 0;

  return (
    <Container>
      {scan.running && <Spinner src={RollingIcon} alt={""} />}
      <Info to={"/debug"}>
        <span>
          {scan.running ? `Scanning ${store.label}` : `Scan ${store.label}`}
        </span>
        <ScanStats scan={scan} />
      </Info>
      {scan.running && <ScanChip onClick={store.stop}>Stop</ScanChip>}
      <Bar $percent={percent} />
    </Container>
  );
}

function ScanBadge() {
  const { pathname } = useLocation();
  if (matchPath({ path: "/debug" }, pathname)) return null;

  return (
    <Stack>
      <ScanBadgeItem store={posterScan} />
      <ScanBadgeItem store={idolScan} />
    </Stack>
  );
}

export { ScanStats };
export default ScanBadge;
