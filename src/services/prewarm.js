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
    setTimeout(() => {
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

      state.ready = true;
      state.resolve();
    }, 0);
  }
  return state.promise;
}
