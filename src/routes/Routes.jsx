import React, { Suspense, lazy, useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { prewarm } from "../services/prewarm";

import LoadingIcon from "../assets/images/ic_loading_jav/ic_loading_jav.svg";

import {
  ContainerLoading,
  LoadingIconStyled,
  ContainerNotFound,
} from "../themes/components";
import componentLoader from "../helpers/component-loader";

function Loading() {
  return (
    <ContainerLoading>
      <LoadingIconStyled src={LoadingIcon} alt={""} />
    </ContainerLoading>
  );
}

function NotFound() {
  return (
    <ContainerNotFound>
      404
      <br />
      Not Found
    </ContainerNotFound>
  );
}

const Jav = lazy(() => componentLoader(() => import("./JRoutes")));

const Upv = lazy(() => componentLoader(() => import("./URoutes")));

const Debug = lazy(() =>
  componentLoader(() => import("../containers/Common/Debug")),
);

const Tools = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/Tools")),
);

const TopEarnings = lazy(() =>
  componentLoader(() => import("../containers/Common/TopEarnings")),
);

const GetJAVDvdDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/GetJAVDvdData")),
);

const JAVDvdDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/JAVDvdData")),
);

const JAVIdolDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/JAVIdolData")),
);

const JAVVideoDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/JAVVideoData")),
);

const UPVVideoDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/UPVVideoData")),
);

const UPVStarDataTool = lazy(() =>
  componentLoader(() => import("../containers/Common/Tools/UPVStarData")),
);

function AppRoutes() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const promise = prewarm();
    promise.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) return <Loading />;

  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Navigate to="/jav" replace />} />
        <Route path="/jav/*" element={<Jav />} />
        <Route path="/upv/*" element={<Upv />} />
        <Route path="/debug" element={<Debug />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/top-earnings" element={<TopEarnings />} />
        <Route path="/tools/get-jav-dvd-data" element={<GetJAVDvdDataTool />} />
        <Route path="/tools/jav-dvd-data" element={<JAVDvdDataTool />} />
        <Route path="/tools/jav-idol-data" element={<JAVIdolDataTool />} />
        <Route path="/tools/jav-video-data" element={<JAVVideoDataTool />} />
        <Route path="/tools/upv-video-data" element={<UPVVideoDataTool />} />
        <Route path="/tools/upv-star-data" element={<UPVStarDataTool />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
