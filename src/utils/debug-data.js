import MainDvds from "../data/jav/dvds/main";
import PreReleaseDvds from "../data/jav/dvds/pre-release";
import AmateurDvds from "../data/jav/dvds/amateur";
import Videos from "../data/jav/videos";
import Idols from "../data/jav/idols";
import Stars from "../data/upv/stars";

const Dvds = MainDvds.concat(PreReleaseDvds, AmateurDvds);

const IdolsStars = Idols.concat(Stars);

function debugDvds() {
  const response = {
    alreadyExistDvd: [],
    alreadyExistPoster: [],
    posterIsFalsy: [],
  };
  for (let i = 1; i < Dvds.length; i++) {
    if (Dvds[i].poster === "" && Dvds[i].code !== "") {
      response.posterIsFalsy.push(Dvds[i].code);
    }
    for (let j = 0; j < i; j++) {
      if (Dvds[i].code === Dvds[j].code && Dvds[i].code !== "") {
        response.alreadyExistDvd.push(Dvds[i].code);
      }
      if (Dvds[i].poster === Dvds[j].poster && Dvds[i].poster !== "") {
        response.alreadyExistPoster.push(Dvds[i].code);
      }
    }
  }
  if (response.alreadyExistDvd.length === 0) {
    response.alreadyExistDvd = "* none *";
  }
  if (response.alreadyExistPoster.length === 0) {
    response.alreadyExistPoster = "* none *";
  }
  if (response.posterIsFalsy.length === 0) {
    response.posterIsFalsy = "* none *";
  }
  return response;
}

// Placeholders hosts serve instead of missing images
const FALLBACK_IMAGE_SIZES = [
  { width: 90, height: 122 }, // DMM /mono/noimage/now_printing.jpg
  { width: 257, height: 126 }, // pixhost.to /image/removed.png
];
const IMAGE_TIMEOUT = 20000;
const isExternal = (src) => typeof src === "string" && /^https?:\/\//.test(src);

// Query param keeps scan requests out of the service worker image cache
function withScanParam(src) {
  return src + (src.includes("?") ? "&" : "?") + "debug-scan=1";
}

// Fragment also skips the service worker route, but isn't sent to the server,
// so the request warms the same CDN cache entry the app uses
function withScanFragment(src) {
  return src.split("#")[0] + "#debug-scan";
}

function checkImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    const timer = setTimeout(() => finish("error"), IMAGE_TIMEOUT);
    function finish(status) {
      clearTimeout(timer);
      img.onload = img.onerror = null;
      img.src = "";
      resolve(status);
    }
    img.onload = () =>
      finish(
        FALLBACK_IMAGE_SIZES.some(
          ({ width, height }) =>
            img.naturalWidth === width && img.naturalHeight === height
        )
          ? "fallback"
          : "ok"
      );
    img.onerror = () => finish("error");
    try {
      img.src = src;
    } catch {
      finish("error");
    }
  });
}

// Reports in batches so a scan of thousands of images doesn't re-render per image
async function scanImages(
  targets,
  { onProgress, signal, concurrency = 8, flushInterval = 500 } = {}
) {
  let index = 0;
  let done = 0;
  let pending = [];

  function flush() {
    if (signal?.aborted) return;
    const errors = pending;
    pending = [];
    try {
      onProgress?.({ done, total: targets.length, errors });
    } catch (e) {
      console.error("scanImages: onProgress failed", e);
    }
  }

  async function worker() {
    while (index < targets.length && !signal?.aborted) {
      const { code, src } = targets[index++];
      let status;
      try {
        status = await checkImage(src);
      } catch {
        status = "error";
      }
      if (signal?.aborted) return;
      if (status !== "ok") pending.push({ code, status });
      done++;
    }
  }

  flush();
  const timer = setInterval(flush, flushInterval);
  try {
    await Promise.all(Array.from({ length: concurrency }, worker));
  } finally {
    clearInterval(timer);
    flush();
  }
}

function scanDvdPosters(options) {
  const targets = Dvds.filter(
    (item) => item.code && isExternal(item.poster)
  ).map((item) => ({ code: item.code, src: withScanParam(item.poster) }));
  return scanImages(targets, options);
}

function scanIdolImages(options) {
  const targets = [];
  for (const item of IdolsStars) {
    const sources = [item.avatar, ...(item.album || []).map((p) => p.picture)];
    for (const src of sources.filter(isExternal)) {
      targets.push({ code: item.name, src: withScanFragment(src) });
    }
  }
  // gentler than the poster scan: one origin serves most idol images
  return scanImages(targets, { concurrency: 4, ...options });
}

function debugIdols() {
  let response = [];
  for (let i = 1; i < IdolsStars.length; i++) {
    for (let j = 0; j < i; j++) {
      if (
        IdolsStars[i].idIdol &&
        IdolsStars[i].idIdol === IdolsStars[j].idIdol
      ) {
        response.push(IdolsStars[i].idIdol);
      }
      if (
        IdolsStars[i].idStar &&
        IdolsStars[i].idStar === IdolsStars[j].idStar
      ) {
        response.push(IdolsStars[j].idStar);
      }
    }
  }
  if (response.length !== 0) {
    return response;
  } else {
    return "* none *";
  }
}

function debugIdolsLowPictures() {
  const response = [];
  for (const item of IdolsStars) {
    const count = item.album ? item.album.length : 0;
    if (count < 10) {
      response.push(item.name);
    }
  }
  return response.length !== 0 ? response : "* none *";
}

function debugIdolsIncompleteInfo() {
  const response = [];
  const PLACEHOLDER_VALUES = ["--/--/----", "", "??", "-- cm", "-- in"];
  const BROKEN_IMAGE_HOSTS = ["warashi-asian-pornstars.fr"];
  const placeholder = (val) => !val || PLACEHOLDER_VALUES.includes(val);
  const brokenImage = (src) =>
    typeof src === "string" &&
    BROKEN_IMAGE_HOSTS.some((host) => src.includes(host));
  for (const item of IdolsStars) {
    const missing = [];
    if (placeholder(item.born)) missing.push("dob");
    if (placeholder(item.breast)) missing.push("breast");
    if (placeholder(item.hips)) missing.push("hips");
    if (placeholder(item.waist)) missing.push("waist");
    if (placeholder(item.height)) missing.push("height");
    if (
      brokenImage(item.avatar) ||
      item.album?.some((photo) => brokenImage(photo.picture))
    ) {
      missing.push("image");
    }
    if (missing.length > 0) {
      response.push(item.name);
    }
  }
  return response.length !== 0 ? response : "* none *";
}

function debugVideos() {
  const response = {
    alreadyExistVideo: [],
    videoIsFalsy: [],
  };
  for (let i = 1; i < Videos.length; i++) {
    if (!Dvds.find((item) => item.code === Videos[i].code)) {
      response.videoIsFalsy.push(Videos[i].code);
    }
    for (let j = 0; j < i; j++) {
      if (Videos[i].xid && Videos[i].xid === Videos[j].xid) {
        response.alreadyExistVideo.push(Videos[i].code);
      }
      if (Videos[i].code && Videos[i].code === Videos[j].code) {
        response.alreadyExistVideo.push(Videos[j].code);
      }
    }
  }
  if (response.alreadyExistVideo.length === 0) {
    response.alreadyExistVideo = "* none *";
  }
  if (response.videoIsFalsy.length === 0) {
    response.videoIsFalsy = "* none *";
  }
  return response;
}

export {
  debugDvds,
  debugIdols,
  debugVideos,
  debugIdolsLowPictures,
  debugIdolsIncompleteInfo,
  scanDvdPosters,
  scanIdolImages,
};
