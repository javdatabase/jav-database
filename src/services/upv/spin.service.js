import Stars from "../../data/upv/stars";
import { SpinRates } from "../../helpers/spin-rates";
import { createLazy } from "../../utils/lazy";

const getAllSpinStars = createLazy(() =>
  Stars.map((item) => ({ ...item, spinRate: SpinRates.idol })),
);

const SPIN_STARS = (breast, waist, hips) => {
  let temp = getAllSpinStars();
  if (breast) {
    temp = temp.filter(
      (item) => Number(item.breast.replace(" in", "")) >= breast,
    );
  }
  if (waist) {
    temp = temp.filter(
      (item) => Number(item.waist.replace(" in", "")) <= waist,
    );
  }
  if (hips) {
    temp = temp.filter((item) => Number(item.hips.replace(" in", "")) >= hips);
  }
  return temp;
};

const findSpinStar = (id) =>
  getAllSpinStars().find((item) => item.idStar === id) ?? null;

export { SPIN_STARS, findSpinStar };
