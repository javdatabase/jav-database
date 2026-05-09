import PreReleaseDvds from "../../../data/jav/dvds/pre-release";

const SIZE_PRE_RELEASE_DVDS = PreReleaseDvds.length;

const ALL_DVDS_PRE_RELEASE_BY_PAGE = (page, pageSize) => {
  const temp = PreReleaseDvds.filter((item, index) => {
    return (
      index < SIZE_PRE_RELEASE_DVDS - (page - 1) * pageSize &&
      index > SIZE_PRE_RELEASE_DVDS - 1 - page * pageSize
    );
  });
  return temp.reverse();
};

export { SIZE_PRE_RELEASE_DVDS, ALL_DVDS_PRE_RELEASE_BY_PAGE };
