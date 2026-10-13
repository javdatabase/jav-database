import {
  MonthEarnings,
  StableEarnings,
  OneNightRatio,
  WeekEarnings,
  TokenRate,
  ActiveEarnings,
} from "../../helpers/earning-values";

const STAR_IDOL_ID = "jai041";
const SWEET_NIGHT_IDS = [
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai001",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai002",
  "jai041",
  "jai041",
  "jai041",
  "jai041",
  "jai041",
  "jai076",
  "jai076",
  "jai076",
  "jai076",
  "jai078",
  "jai078",
  "jai078",
  "jai078",
  "jai158",
  "jai158",
  "jai158",
  "jai158",
  "jai190",
  "jai190",
  "jai190",
  "jai190",
  "jai190",
  "jai190",
  "jai237",
  "jai237",
  "jai237",
  "jai237",
  "jai245",
  "jai245",
  "jai245",
  "jai250",
];
const BEST_DVD_IDS = new Set([
  "jai001",
  "jai008",
  "jai009",
  "jai016",
  "jai026",
  "jai031",
  "jai041",
  "jai048",
  "jai056",
  "jai067",
  "jai076",
  "jai078",
  "jai113",
  "jai133",
  "jai139",
  "jai144",
  "jai148",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai184",
  "jai185",
  "jai195",
  "jai196",
  "jai199",
  "jai205",
  "jai207",
  "jai210",
  "jai213",
  "jai215",
  "jai216",
  "jai219",
  "jai225",
  "jai226",
  "jai227",
  "jai231",
  "jai232",
  "jai233",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai245",
  "jai246",
  "jai247",
  "jai248",
  "jai249",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
  "jai256",
]);
const BEST_IDOL_IDS = new Set([
  "jai001",
  "jai008",
  "jai009",
  "jai016",
  "jai026",
  "jai031",
  "jai041",
  "jai048",
  "jai056",
  "jai067",
  "jai076",
  "jai078",
  "jai113",
  "jai133",
  "jai139",
  "jai144",
  "jai148",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai184",
  "jai185",
  "jai195",
  "jai196",
  "jai199",
  "jai205",
  "jai207",
  "jai210",
  "jai213",
  "jai215",
  "jai216",
  "jai219",
  "jai225",
  "jai226",
  "jai227",
  "jai231",
  "jai232",
  "jai233",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai245",
  "jai246",
  "jai247",
  "jai248",
  "jai249",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
  "jai256",
]);
const TOP_POINT_GROWTH_IDS = new Set([
  "jai001",
  "jai016",
  "jai048",
  "jai056",
  "jai144",
  "jai148",
  "jai195",
  "jai196",
  "jai199",
  "jai205",
  "jai219",
  "jai233",
  "jai239",
  "jai243",
  "jai245",
  "jai246",
  "jai249",
  "jai251",
  "jai256",
]);
const TOP_IDOL_IDS = new Set([
  "jai230",
  "jai237",
  "jai243",
  "jai246",
  "jai251",
  "jai256",
]);
const HAS_DVD_IDS = new Set([
  "jai001",
  "jai008",
  "jai009",
  "jai016",
  "jai026",
  "jai031",
  "jai041",
  "jai048",
  "jai056",
  "jai067",
  "jai076",
  "jai078",
  "jai113",
  "jai133",
  "jai139",
  "jai144",
  "jai148",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai184",
  "jai185",
  "jai195",
  "jai196",
  "jai199",
  "jai205",
  "jai207",
  "jai210",
  "jai213",
  "jai215",
  "jai216",
  "jai219",
  "jai225",
  "jai226",
  "jai227",
  "jai231",
  "jai232",
  "jai233",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai245",
  "jai246",
  "jai247",
  "jai248",
  "jai249",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
  "jai256",
]);
const NEWBIE_IDS = new Set(["jai256"]);

function getStableEarningIdol(id) {
  const STABLE_IDS = new Set();
  return STABLE_IDS.has(id) ? StableEarnings : 0;
}

function getEarningIdol(id, rank, points, styles, uncensored, best, video) {
  const rankEarnings = Math.ceil(
    MonthEarnings.ranking / (rank > 1 ? rank * 0.6 : rank),
  );

  let pointEarnings = MonthEarnings.censoredDvds * points;
  if (points >= 1000) {
    pointEarnings = pointEarnings + MonthEarnings.point1000;
  } else if (points < 1000 && points >= 500) {
    pointEarnings = pointEarnings + MonthEarnings.point500;
  } else if (points < 500 && points >= 200) {
    pointEarnings = pointEarnings + MonthEarnings.point200;
  } else if (points < 200 && points >= 100) {
    pointEarnings = pointEarnings + MonthEarnings.point100;
  } else if (points < 100 && points >= 50) {
    pointEarnings = pointEarnings + MonthEarnings.point50;
  } else if (points < 50 && points >= 20) {
    pointEarnings = pointEarnings + MonthEarnings.point20;
  } else if (points < 20 && points >= 10) {
    pointEarnings = pointEarnings + MonthEarnings.point10;
  } else if (points < 10 && points >= 5) {
    pointEarnings = pointEarnings + MonthEarnings.point5;
  } else {
    pointEarnings = pointEarnings + MonthEarnings.point0;
  }

  let styleEarning = 0;
  if (styles.find((item) => item.tag === "Pretty")) {
    styleEarning = styleEarning + MonthEarnings.veryPretty;
  }
  if (styles.find((item) => item.tag === "6 Stars JAV")) {
    styleEarning = styleEarning + MonthEarnings.sixStar;
  }
  if (styles.find((item) => item.tag === "Killer Tits")) {
    styleEarning = styleEarning + MonthEarnings.killerTits;
  }
  if (styles.find((item) => item.tag === "Beautiful Breasts")) {
    styleEarning = styleEarning + MonthEarnings.beautifulBreasts;
  }
  if (styles.find((item) => item.tag === "NFT")) {
    styleEarning = styleEarning + MonthEarnings.nft;
  }
  if (styles.find((item) => item.tag === "1000")) {
    styleEarning = styleEarning + MonthEarnings[1000];
  }

  if (styles.find((item) => item.tag === "Retired")) {
    styleEarning = styleEarning / 2 - getStableEarningIdol(id);
  } else {
    styleEarning = styleEarning + ActiveEarnings;
  }

  const uncensoredEarnings = MonthEarnings.uncensoredDvds * uncensored;

  let bestEarnings = 0;

  if (best) {
    bestEarnings = MonthEarnings.best;
  }

  const videoEarnings = MonthEarnings.video * video;

  return (
    (rankEarnings +
      pointEarnings +
      styleEarning +
      uncensoredEarnings +
      bestEarnings +
      videoEarnings +
      getStableEarningIdol(id)) /
    TokenRate
  );
}

function getPriceOneNight(earnings) {
  return Math.ceil(earnings / OneNightRatio);
}

function getBonusEarnings(id) {
  let bonus = 0;

  if (STAR_IDOL_ID === id) {
    bonus = bonus + WeekEarnings.starIdol;
  }
  const count = SWEET_NIGHT_IDS.reduce(
    (acc, v) => (v === id ? acc + 1 : acc),
    0,
  );
  if (count > 0) {
    bonus = bonus + WeekEarnings.sweetNight * count;
  }
  if (BEST_DVD_IDS.has(id)) {
    bonus = bonus + WeekEarnings.bestDvd;
  }
  if (BEST_IDOL_IDS.has(id)) {
    bonus = bonus + WeekEarnings.bestIdol;
  }
  if (TOP_POINT_GROWTH_IDS.has(id)) {
    bonus = bonus + WeekEarnings.topGrowth;
  }
  if (TOP_IDOL_IDS.has(id)) {
    bonus = bonus + WeekEarnings.topIdol;
  }
  if (HAS_DVD_IDS.has(id)) {
    bonus = bonus + WeekEarnings.hasDvd;
  }
  if (NEWBIE_IDS.has(id)) {
    bonus = bonus + WeekEarnings.newbie;
  }

  return bonus / TokenRate;
}

export { getEarningIdol, getPriceOneNight, getBonusEarnings };
