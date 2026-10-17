import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LoadingIcon from "../assets/images/ic_loading_upv/ic_loading_upv.svg";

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
  componentLoader(() => import("../containers/UPV/Home/Home")),
);

const LuckyBox = lazy(() =>
  componentLoader(() => import("../containers/UPV/Home/LuckyBox")),
);

const Spin = lazy(() =>
  componentLoader(() => import("../containers/UPV/Home/Spin")),
);

const Stars = lazy(() =>
  componentLoader(() => import("../containers/UPV/Stars/Stars")),
);

const Star = lazy(() =>
  componentLoader(() => import("../containers/UPV/Stars/Star")),
);

const TopEarnings = lazy(() =>
  componentLoader(() => import("../containers/UPV/Stars/TopEarnings")),
);

function URoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route index element={<Navigate to="/upv/home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="lucky-box" element={<LuckyBox />} />
        <Route path="spin" element={<Spin />} />
        <Route path="top-earnings" element={<TopEarnings />} />
        <Route path="stars" element={<Stars />} />
        <Route path="star/:id/*" element={<Star />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default URoutes;
