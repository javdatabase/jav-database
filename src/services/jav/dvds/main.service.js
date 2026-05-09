import MainDvds from "../../../data/jav/dvds/main";

const SIZE_MAIN_DVDS = MainDvds.length;

const NEW_DVDS_RELEASE = [
  MainDvds[SIZE_MAIN_DVDS - 1],
  MainDvds[SIZE_MAIN_DVDS - 2],
  MainDvds[SIZE_MAIN_DVDS - 3],
  MainDvds[SIZE_MAIN_DVDS - 4],
  MainDvds[SIZE_MAIN_DVDS - 5],
  MainDvds[SIZE_MAIN_DVDS - 6],
  MainDvds[SIZE_MAIN_DVDS - 7],
  MainDvds[SIZE_MAIN_DVDS - 8],
  MainDvds[SIZE_MAIN_DVDS - 9],
  MainDvds[SIZE_MAIN_DVDS - 10],
  MainDvds[SIZE_MAIN_DVDS - 11],
  MainDvds[SIZE_MAIN_DVDS - 12],
  MainDvds[SIZE_MAIN_DVDS - 13],
  MainDvds[SIZE_MAIN_DVDS - 14],
  MainDvds[SIZE_MAIN_DVDS - 15],
];

const ALL_DVDS_RELEASE_BY_PAGE = (code, type, idols, page, pageSize) => {
  let temp = MainDvds;
  if (code) {
    temp = temp.filter((item) =>
      item.code.replace("-", "").trim().toUpperCase().includes(
        code.replace("-", "").trim().toUpperCase()
      )
    );
  }
  if (type) {
    temp = temp.filter((item) => item.type === type.value);
  }
  if (idols && idols.length > 0) {
    temp = temp.filter((item) => {
      const result = item.idols.filter(
        (idol) => !!idols.find((filter) => filter.value === idol.idIdol)
      );
      return result.length >= idols.length;
    });
  }
  const size = temp.length;
  temp = temp.filter((item, index) => {
    return (
      index < size - (page - 1) * pageSize && index > size - 1 - page * pageSize
    );
  });
  return { data: temp.reverse(), size };
};

export { SIZE_MAIN_DVDS, NEW_DVDS_RELEASE, ALL_DVDS_RELEASE_BY_PAGE };
