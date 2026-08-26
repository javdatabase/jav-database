const rand = (n) => Math.floor(Math.random() * (n + 1));

import Idols from "../../data/jav/idols";
import MainDvds from "../../data/jav/dvds/main";
import Videos from "../../data/jav/videos";
import { BEST_IDOL_IDS } from "../../helpers/best-idol-ids";
import { createLazy } from "../../utils/lazy";


const idolByIdMap = new Map(Idols.map((idol) => [idol.idIdol, idol]));

const dvdsByIdolMap = MainDvds.reduce((map, dvd) => {
  dvd.idols.forEach(({ idIdol }) => {
    if (!map.has(idIdol)) map.set(idIdol, []);
    map.get(idIdol).push(dvd);
  });
  return map;
}, new Map());

const videoCodeSet = new Set(Videos.map((v) => v.code));

function findIdolById(id) {
  return idolByIdMap.get(id);
}

function getIdolDetail(id) {
  const { album: _album, ...rest } = findIdolById(id);
  return rest;
}

function getIdolName(id) {
  const detail = findIdolById(id);
  return detail?.name ?? "";
}

function findIdolDetail(id) {
  const allIdols = getAllIdolsDetail();
  let detail = undefined;
  for (let i = 0; i < allIdols.length; i++) {
    if (allIdols[i].idIdol === id) {
      detail = allIdols[i];
    }
  }
  return detail;
}

function getIdolRank(id) {
  const detail = findIdolDetail(id);
  return detail?.rank ?? "";
}

function checkBestIdol(id) {
  return BEST_IDOL_IDS.has(id);
}

function checkUncensoredIdol(id) {
  let response = false;
  const { dvds } = getDvdsByIdol(id);
  dvds.every((item) => {
    if (item.type === "Uncensored") {
      response = true;
      return false;
    } else {
      return true;
    }
  });
  return response;
}

function getAllIdolsDetailImpl() {
  const idols = Idols.map((item) => {
    const { dvds, size } = getDvdsByIdol(item.idIdol);
    return {
      ...item,
      dvds: dvds,
      points: size,
    };
  });
  const response = [...idols]
    .sort((a, b) => b.points - a.points)
    .map((item, index) => ({ ...item, rank: index + 1 }));
  return response;
}

const getAllIdolsDetail = createLazy(() => getAllIdolsDetailImpl());

function getIdolSortValue(item, field) {
  if (field === "age") return item.age === "??" ? -1 : item.age;
  if (field === "height") return Number(item.height.replace(" cm", ""));
  if (field === "breast") return Number(item.breast.replace(" cm", ""));
  if (field === "hips") return Number(item.hips.replace(" cm", ""));
  if (field === "idIdol") return item.idIdol;
  return item.name.toUpperCase();
}

function sortIdols(idols, sortBy = "idIdol_desc") {
  const [field, order] = sortBy.split("_");
  const response = [...idols].sort((a, b) => {
    let x = getIdolSortValue(a, field);
    let y = getIdolSortValue(b, field);
    if (x < y) return -1;
    else if (x > y) return 1;
    else return 0;
  });
  return order === "asc" ? response.reverse() : response;
}

function getDvdsByIdol(id) {
  const dvds = dvdsByIdolMap.get(id) ?? [];
  return {
    size: dvds.length,
    dvds: dvds,
  };
}

function getDvdsRandom() {
  const splitSize = Math.floor(MainDvds.length / 10);
  function generateNewDvd(index) {
    let a = MainDvds.slice(index * splitSize, splitSize * (index + 1) - 1);
    let n = rand(splitSize - 1);
    while (n > a.length - 1) {
      n = rand(splitSize - 1);
    }
    return a[n];
  }

  function randomDvds() {
    return Array(10)
      .fill(0)
      .map((_item, index) => generateNewDvd(index));
  }

  return randomDvds();
}

function getVideosRandom() {
  const videos = MainDvds.filter((item) => checkVideo(item.code));
  const splitSize = Math.floor(videos.length / 10);

  function generateNewVideo(index) {
    let a = videos.slice(index * splitSize, splitSize * (index + 1) - 1);
    let n = rand(splitSize - 1);
    while (n > a.length - 1) {
      n = rand(splitSize - 1);
    }
    return a[n];
  }

  function randomVideos() {
    return Array(10)
      .fill(0)
      .map((_item, index) => generateNewVideo(index));
  }

  return randomVideos();
}

function getIdolsRandom() {
  const allIdolsDetail = getAllIdolsDetail();
  const splitSize = Math.floor(Idols.length / 10);

  function generateNewIdol(index) {
    let a = allIdolsDetail.slice(
      index * splitSize,
      splitSize * (index + 1) - 1,
    );
    let n = rand(splitSize - 1);
    while (n > a.length - 1) {
      n = rand(splitSize - 1);
    }
    return a[n];
  }

  function randomIdols() {
    return Array(10)
      .fill(0)
      .map((_item, index) => generateNewIdol(index));
  }

  return randomIdols();
}

function sortDvds(dvds) {
  const response = [...dvds].sort((a, b) => {
    let x = a.code.toUpperCase();
    let y = b.code.toUpperCase();
    if (x < y) return -1;
    else if (x > y) return 1;
    else return 0;
  });
  return response;
}

function checkVideo(code) {
  return videoCodeSet.has(code);
}

export {
  findIdolDetail,
  getIdolDetail,
  getIdolName,
  getIdolRank,
  checkBestIdol,
  checkUncensoredIdol,
  getAllIdolsDetail,
  getAllIdolsDetailImpl,
  sortIdols,
  getDvdsByIdol,
  getDvdsRandom,
  getVideosRandom,
  getIdolsRandom,
  sortDvds,
  checkVideo,
};
