import MainDvds from "../../../data/jav/dvds/main";
import AmateurDvds from "../../../data/jav/dvds/amateur";

// Pre-release DVDs are excluded because they get moved into main once released
const normalizeCode = (code) =>
  String(code || "")
    .replaceAll("-", "")
    .trim()
    .toUpperCase();

let EXISTED_DVD_CODES;

const IS_DVD_CODE_EXIST = (code) => {
  if (!code) return false;
  if (!EXISTED_DVD_CODES) {
    EXISTED_DVD_CODES = new Set(
      [...MainDvds, ...AmateurDvds].map((item) => normalizeCode(item.code)),
    );
  }
  return EXISTED_DVD_CODES.has(normalizeCode(code));
};

export { IS_DVD_CODE_EXIST };
