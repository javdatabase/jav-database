const rand = (n) => Math.floor(Math.random() * (n + 1));
const uniqByKey = (arr, key) => [...new Map(arr.map((item) => [item[key], item])).values()];

import Stars from "../../data/upv/stars";
import Videos from "../../data/upv/videos";

import { getAllEarningStars, SIZE_STARS } from "./stars.service";
import { SIZE_VIDEOS } from "./videos.service";

function findStarById(id) {
  const earningStars = getAllEarningStars();
  let detail = undefined;
  for (let i = 0; i < earningStars.length; i++) {
    if (earningStars[i].idStar === id) {
      detail = earningStars[i];
    }
  }
  return detail;
}

function getStarName(id) {
  const detail = findStarById(id);
  return detail?.name ?? "";
}

function getStarRank(id) {
  const detail = findStarById(id);
  return detail?.position ?? "";
}

function sortStars(stars) {
  const response = [...stars].sort((a, b) => {
    let x = a.name.toUpperCase();
    let y = b.name.toUpperCase();
    if (x < y) return -1;
    else if (x > y) return 1;
    else return 0;
  });
  return response.reverse();
}

function getPicturesRandom(album, size = 10) {
  function generateNewPicture(array, temp) {
    if (
      album.length >= size &&
      !!array.find((item) => item.picture === temp.picture)
    ) {
      return generateNewPicture(array, album[rand(album.length - 1)]);
    }
    return temp;
  }

  function randomPictures() {
    let pictures = Array(size).fill(0);
    for (let i = 0; i < pictures.length; i++) {
      pictures[i] = generateNewPicture(
        pictures,
        album[rand(album.length - 1)]
      );
    }
    return uniqByKey(pictures, "picture");
  }

  return randomPictures();
}

function getRandomNumber(size) {
  let result = Math.abs(
    Math.floor(
      (rand(size) * rand(83) - rand(47) + rand(13)) /
        rand(69 - size) +
        rand(size + 27)
    )
  );

  while (result < 0 || result > size) {
    result = Math.abs(
      Math.floor(
        (rand(size) * rand(83) - rand(47) + rand(13)) /
          rand(69 - size) +
          rand(size + 27)
      )
    );
  }
  return result;
}

function getVideoRandom() {
  const index = getRandomNumber(SIZE_VIDEOS - 1);
  return Videos[rand(index)];
}

function getStarsRandom() {
  function generateNewStar(array, temp) {
    if (!!array.find((item) => item.idStar === temp.idStar)) {
      const index = getRandomNumber(SIZE_STARS - 1);
      return generateNewStar(array, Stars[index]);
    }
    return {
      ...temp,
      position: getStarRank(temp.idStar),
      album: getPicturesRandom(temp.album, 20),
    };
  }

  function randomStars() {
    let stars = Array(10).fill(0);
    for (let i = 0; i < stars.length; i++) {
      const index = getRandomNumber(SIZE_STARS - 1);
      stars[i] = generateNewStar(stars, Stars[index]);
    }
    return stars;
  }

  return randomStars();
}

export {
  findStarById,
  getStarName,
  getStarRank,
  sortStars,
  getPicturesRandom,
  getVideoRandom,
  getStarsRandom,
};
