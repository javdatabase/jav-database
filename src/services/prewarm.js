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

let _ready = false;
let _resolve;
const _promise = new Promise((resolve) => {
  _resolve = resolve;
});

export function checkPrewarmed() {
  if (!_ready) throw _promise;
}

export function prewarm() {
  setTimeout(() => {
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
    _ready = true;
    _resolve();
  }, 0);
}
