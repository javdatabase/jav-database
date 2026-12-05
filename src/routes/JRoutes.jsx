import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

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

const Home = lazy(() =>
  componentLoader(() => import("../containers/JAV/Home/Home")),
);

const LuckyBox = lazy(() =>
  componentLoader(() => import("../containers/JAV/Home/LuckyBox")),
);

const Spin = lazy(() =>
  componentLoader(() => import("../containers/JAV/Home/Spin")),
);

const BestIdols = lazy(() =>
  componentLoader(() => import("../containers/JAV/Idols/BestIdols")),
);

const TopEarnings = lazy(() =>
  componentLoader(() => import("../containers/JAV/Idols/TopEarnings")),
);

const Ranking = lazy(() =>
  componentLoader(() => import("../containers/JAV/Idols/Ranking")),
);

const Idols = lazy(() =>
  componentLoader(() => import("../containers/JAV/Idols/Idols")),
);

const Idol = lazy(() =>
  componentLoader(() => import("../containers/JAV/Idols/Idol")),
);

const Dvds = lazy(() =>
  componentLoader(() => import("../containers/JAV/Dvds/Dvds")),
);

const PreReleaseDvds = lazy(() =>
  componentLoader(() => import("../containers/JAV/Dvds/PreReleaseDvds")),
);

const AmateurDvds = lazy(() =>
  componentLoader(() => import("../containers/JAV/Dvds/AmateurDvds")),
);

const Videos = lazy(() =>
  componentLoader(() => import("../containers/JAV/Videos/Videos")),
);

const Video = lazy(() =>
  componentLoader(() => import("../containers/JAV/Videos/Video")),
);

function JRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route index element={<Navigate to="/jav/home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="lucky-box" element={<LuckyBox />} />
        <Route path="spin" element={<Spin />} />
        <Route path="best-idols" element={<BestIdols />} />
        <Route path="top-earnings" element={<TopEarnings />} />
        <Route path="ranking" element={<Ranking />} />
        <Route path="idols" element={<Idols />} />
        <Route path="idol/:id/*" element={<Idol />} />
        <Route path="dvds" element={<Dvds />} />
        <Route path="pre-release-dvds" element={<PreReleaseDvds />} />
        <Route path="amateur-dvds" element={<AmateurDvds />} />
        <Route path="videos" element={<Videos />} />
        <Route path="video/:code" element={<Video />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default JRoutes;
