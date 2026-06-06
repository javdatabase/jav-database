import React, {
  Fragment,
  memo,
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";

import RollingIcon from "../../assets/images/ic_rolling/ic_rolling.svg";
import SexyShadowBackground from "../../assets/images/bg_sexy_shadow/bg_sexy_shadow.jpg";

import { White } from "../../themes/colors";
import { center } from "../../themes/styled";

// URLs that loaded successfully this session — skip spinner on remount.
const imageCache = new Set();

const Dummy = styled.div`
  ${center}
  border: solid 1px ${White};
  border-radius: inherit;
  box-sizing: border-box;

  img {
    width: 50%;
  }
`;

function DvdPoster({ src, ...props }) {
  const resolvedSrc = src || SexyShadowBackground;
  const [source, setSource] = useState(resolvedSrc);
  const [dummy, setDummy] = useState(() => !imageCache.has(resolvedSrc));
  const [reload, setReload] = useState(false);
  const [loadKey, setLoadKey] = useState(0);
  const timer = useRef();

  useEffect(() => {
    const newSource = src || SexyShadowBackground;

    // Already cached this session — show immediately, no spinner.
    if (imageCache.has(newSource)) {
      setSource(newSource);
      setDummy(false);
      return;
    }

    setDummy(true);
    setReload(false);
    timer.current = setTimeout(() => {
      setSource(newSource);
      // Force <img> remount so onLoad always fires even when src is unchanged.
      setLoadKey((k) => k + 1);
    }, 500);

    return () => {
      timer.current && clearTimeout(timer.current);
    };
  }, [src]);

  const handleLoad = useCallback(() => {
    // Cancel any pending remount timer — image already loaded.
    timer.current && clearTimeout(timer.current);
    if (source && source === (src || SexyShadowBackground)) imageCache.add(source);
    setDummy(false);
  }, [source, src]);

  const handleError = useCallback(() => {
    if (reload) {
      setSource(SexyShadowBackground);
      setLoadKey((k) => k + 1);
    } else {
      timer.current && clearTimeout(timer.current);
      setSource("");
      setDummy(true);
      setReload(true);
      timer.current = setTimeout(() => {
        setSource(src || SexyShadowBackground);
        setLoadKey((k) => k + 1);
      }, 500);
    }
  }, [reload, src]);

  return (
    <Fragment>
      {dummy && (
        <Dummy className={props.className} style={props.style}>
          <img src={RollingIcon} alt={"error"} onClick={props.onClick} />
        </Dummy>
      )}
      <img
        key={loadKey}
        src={source}
        alt={"error"}
        onLoad={handleLoad}
        onError={handleError}
        style={dummy ? { display: "none", ...props.style } : { ...props.style }}
        {...props}
      />
    </Fragment>
  );
}

const MemoDvdPoster = memo(DvdPoster);

export default MemoDvdPoster;
