import { BEST_IDOL_IDS } from "../../helpers/best-idol-ids";
import { SpinRates, SpinTopRank } from "../../helpers/spin-rates";
import { createLazy } from "../../utils/lazy";

import { getAllIdolsDetail } from "./common.service";

function getIdolSpinRate(item) {
  const rates = [];
  if (BEST_IDOL_IDS.has(item.idIdol)) rates.push(SpinRates.best);
  if (item.styles.some((style) => style.tag === "Pretty")) {
    rates.push(SpinRates.pretty);
  }
  if (item.rank <= SpinTopRank) rates.push(SpinRates.top);
  if (!rates.length) return SpinRates.idol;
  return rates.reduce((acc, rate) => acc + rate, 0) / rates.length;
}

const getAllSpinIdols = createLazy(() =>
  getAllIdolsDetail().map((item) => ({
    ...item,
    spinRate: getIdolSpinRate(item),
  })),
);

const SPIN_IDOLS = (styles, breast, waist, hips) => {
  let temp = getAllSpinIdols();
  if (styles && styles.length > 0) {
    temp = temp.filter((item) =>
      styles.every((filter) =>
        item.styles.some((style) => style.tag === filter.value),
      ),
    );
  }
  if (breast) {
    temp = temp.filter(
      (item) => Number(item.breast.replace(" cm", "")) >= breast,
    );
  }
  if (waist) {
    temp = temp.filter(
      (item) => Number(item.waist.replace(" cm", "")) <= waist,
    );
  }
  if (hips) {
    temp = temp.filter((item) => Number(item.hips.replace(" cm", "")) >= hips);
  }
  return temp;
};

const findSpinIdol = (id) =>
  getAllSpinIdols().find((item) => item.idIdol === id) ?? null;

export { SPIN_IDOLS, findSpinIdol };
