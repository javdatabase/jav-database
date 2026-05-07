import {
  getAllIdolsDetail,
  getBestIdols,
  getAllEarningIdols,
  getAllBonusIdols,
  getAllOriginalIdols,
  getTotalOriginalEarnings,
  getTotalBonusEarnings,
  getTotalIdolEarnings,
} from "./jav/idols.service";
import { getAllIdolsDetail as getAllIdolsDetailCommon } from "./jav/common.service";
import { getVideosFullDetail } from "./jav/videos.service";
import { getAllEarningStars, getTotalStarEarnings } from "./upv/stars.service";

if (!window.__PREWARM__) {
  window.__PREWARM__ = {
    ready: false,
    prewarming: false,
    resolve: null,
    promise: null,
  };
  window.__PREWARM__.promise = new Promise((resolve) => {
    window.__PREWARM__.resolve = resolve;
  });
}

const state = window.__PREWARM__;

export function prewarm() {
  if (!state.ready && !state.prewarming) {
    state.prewarming = true;
    setTimeout(async () => {
      // Start all data fetching (fire and forget — results are cached by the service layer)
      getAllIdolsDetail();
      getAllIdolsDetailCommon();
      getBestIdols();
      getAllEarningIdols();
      getAllBonusIdols();
      getAllOriginalIdols();
      getTotalOriginalEarnings();
      getTotalBonusEarnings();
      getTotalIdolEarnings();
      getVideosFullDetail();
      getAllEarningStars();
      getTotalStarEarnings();

      // Preload all lazy route modules in a fixed order so styled-components counter
      // positions are always the same regardless of which page the user navigates to first.
      // Without this, visiting different pages in different orders gives different counter
      // values → different CSS class names → CSS rules not found for the new class.
      await import("../routes/JRoutes");
      await import("../routes/URoutes");
      await import("../containers/JAV/Home/Home");
      await import("../containers/JAV/Home/LuckyBox");
      await import("../containers/JAV/Idols/BestIdols");
      await import("../containers/JAV/Idols/TopEarnings");
      await import("../containers/JAV/Idols/Ranking");
      await import("../containers/JAV/Idols/Idols");
      await import("../containers/JAV/Idols/Idol");
      await import("../containers/JAV/Dvds/Dvds");
      await import("../containers/JAV/Dvds/PreReleaseDvds");
      await import("../containers/JAV/Dvds/AmateurDvds");
      await import("../containers/JAV/Videos/Videos");
      await import("../containers/JAV/Videos/Video");
      await import("../containers/UPV/Home/Home");
      await import("../containers/UPV/Home/LuckyBox");
      await import("../containers/UPV/Stars/TopEarnings");
      await import("../containers/UPV/Stars/Stars");
      await import("../containers/UPV/Stars/Star");
      await import("../containers/Common/TopEarnings");

      state.ready = true;
      state.resolve();
    }, 0);
  }
  return state.promise;
}
