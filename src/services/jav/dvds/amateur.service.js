import AmateurDvds from "../../../data/jav/dvds/amateur";

const SIZE_AMATEUR_DVDS = AmateurDvds.length;

const ALL_DVDS_AMATEUR_BY_PAGE = (page, pageSize) => {
  const temp = AmateurDvds.filter((item, index) => {
    return (
      index < SIZE_AMATEUR_DVDS - (page - 1) * pageSize &&
      index > SIZE_AMATEUR_DVDS - 1 - page * pageSize
    );
  });
  return temp.reverse();
};

export { SIZE_AMATEUR_DVDS, ALL_DVDS_AMATEUR_BY_PAGE };
