import {
  MonthEarnings,
  StableEarnings,
  OneNightRatio,
  WeekEarnings,
  TokenRate,
  ActiveEarnings,
} from "../../helpers/earning-values";

const STAR_IDOL_ID = "jai237";
const SWEET_NIGHT_IDS = [
  "jai001",
  "jai001",
  "jai076",
  "jai076",
  "jai157",
  "jai157",
  "jai158",
  "jai158",
  "jai158",
  "jai232",
  "jai232",
  "jai237",
  "jai237",
  "jai237",
  "jai237",
  "jai237",
  "jai237",
  "jai246",
  "jai246",
  "jai246",
  "jai250",
  "jai250",
  "jai250",
  "jai250",
  "jai250",
  "jai255",
  "jai255",
  "jai255",
];
const BEST_DVD_IDS = new Set([
  "jai001",
  "jai002",
  "jai009",
  "jai016",
  "jai021",
  "jai026",
  "jai041",
  "jai057",
  "jai067",
  "jai076",
  "jai113",
  "jai140",
  "jai144",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai168",
  "jai170",
  "jai185",
  "jai188",
  "jai190",
  "jai196",
  "jai200",
  "jai208",
  "jai210",
  "jai213",
  "jai215",
  "jai219",
  "jai226",
  "jai227",
  "jai230",
  "jai231",
  "jai232",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai246",
  "jai247",
  "jai249",
  "jai250",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
]);
const BEST_IDOL_IDS = new Set([
  "jai001",
  "jai002",
  "jai009",
  "jai016",
  "jai021",
  "jai026",
  "jai041",
  "jai048",
  "jai057",
  "jai067",
  "jai076",
  "jai113",
  "jai140",
  "jai144",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai168",
  "jai170",
  "jai185",
  "jai188",
  "jai190",
  "jai195",
  "jai196",
  "jai200",
  "jai208",
  "jai210",
  "jai213",
  "jai215",
  "jai216",
  "jai219",
  "jai222",
  "jai226",
  "jai227",
  "jai230",
  "jai231",
  "jai232",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai246",
  "jai247",
  "jai249",
  "jai250",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
]);
const TOP_POINT_GROWTH_IDS = new Set([
  "jai001",
  "jai016",
  "jai021",
  "jai026",
  "jai144",
  "jai157",
  "jai188",
  "jai195",
  "jai196",
  "jai200",
  "jai216",
  "jai219",
  "jai227",
  "jai230",
  "jai238",
  "jai239",
  "jai240",
  "jai249",
  "jai250",
  "jai255",
]);
const TOP_IDOL_IDS = new Set([
  "jai196",
  "jai230",
  "jai237",
  "jai243",
  "jai246",
  "jai249",
  "jai251",
  "jai252",
  "jai255",
]);
const HAS_DVD_IDS = new Set([
  "jai001",
  "jai002",
  "jai009",
  "jai016",
  "jai021",
  "jai026",
  "jai041",
  "jai048",
  "jai053",
  "jai057",
  "jai067",
  "jai076",
  "jai113",
  "jai140",
  "jai144",
  "jai151",
  "jai157",
  "jai158",
  "jai166",
  "jai168",
  "jai170",
  "jai185",
  "jai188",
  "jai190",
  "jai195",
  "jai196",
  "jai200",
  "jai202",
  "jai208",
  "jai210",
  "jai213",
  "jai215",
  "jai216",
  "jai219",
  "jai222",
  "jai226",
  "jai227",
  "jai230",
  "jai231",
  "jai232",
  "jai234",
  "jai236",
  "jai237",
  "jai238",
  "jai239",
  "jai240",
  "jai242",
  "jai243",
  "jai246",
  "jai247",
  "jai249",
  "jai250",
  "jai251",
  "jai252",
  "jai254",
  "jai255",
]);
const NEWBIE_IDS = new Set(["jai255"]);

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
