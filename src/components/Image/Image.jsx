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
import SexyShadowImage from "../../assets/images/img_sexy_shadow/img_sexy_shadow.jpg";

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

function Avatar({ src, lazy, ...props }) {
  const resolvedSrc = src || SexyShadowImage;
  // Initialize source to null when not cached — prevents immediate network fetch for all
  // off-screen images on mount. Source is only set once IntersectionObserver fires.
  const [source, setSource] = useState(() => imageCache.has(resolvedSrc) ? resolvedSrc : null);
  const [dummy, setDummy] = useState(() => !imageCache.has(resolvedSrc));
  const [reload, setReload] = useState(false);
  const [loadKey, setLoadKey] = useState(0);
  const timer = useRef(null);
  const dummyRef = useRef(null);

  // Effect 1: reset state when src prop changes
  useEffect(() => {
    const newSource = src || SexyShadowImage;

    if (imageCache.has(newSource)) {
      setSource(newSource);
      setDummy(false);
      return;
    }

    timer.current && clearTimeout(timer.current);
    timer.current = null;
    setSource(null);
    setDummy(true);
    setReload(false);
  }, [src]);

  // Effect 2: watch the Dummy spinner with IntersectionObserver; start loading only
  // when the placeholder enters (or is near) the viewport — prevents the thundering herd
  // of simultaneous network requests that caused first-load jank.
  useEffect(() => {
    if (!dummy) return;

    const newSource = src || SexyShadowImage;
    if (imageCache.has(newSource)) return;

    const el = dummyRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Skip if a retry timer from handleError is already pending
        if (timer.current) return;
        timer.current = setTimeout(() => {
          timer.current = null;
          setSource(newSource);
          setLoadKey((k) => k + 1);
        }, 500);
      },
      { rootMargin: "300px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      timer.current && clearTimeout(timer.current);
      timer.current = null;
    };
  }, [src, dummy]);

  const handleLoad = useCallback(() => {
    timer.current && clearTimeout(timer.current);
    timer.current = null;
    if (source && source === (src || SexyShadowImage)) imageCache.add(source);
    setDummy(false);
  }, [source, src]);

  const handleError = useCallback(() => {
    if (reload) {
      setSource(SexyShadowImage);
      setLoadKey((k) => k + 1);
    } else {
      timer.current && clearTimeout(timer.current);
      setSource(null);
      setDummy(true);
      setReload(true);
      timer.current = setTimeout(() => {
        timer.current = null;
        setSource(src || SexyShadowImage);
        setLoadKey((k) => k + 1);
      }, 500);
    }
  }, [reload, src]);

  return (
    <Fragment>
      {dummy && (
        <Dummy ref={dummyRef} className={props.className} style={props.style}>
          <img src={RollingIcon} alt={"error"} onClick={props.onClick} />
        </Dummy>
      )}
      {source && (
        <img
          key={loadKey}
          src={source}
          alt={"error"}
          onLoad={handleLoad}
          onError={handleError}
          style={dummy ? { display: "none", ...props.style } : { ...props.style }}
          {...props}
        />
      )}
    </Fragment>
  );
}

const MemoAvatar = memo(Avatar);

export default MemoAvatar;
