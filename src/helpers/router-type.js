const SwitchPages = [
  { jav: "home", upv: "home" },
  { jav: "lucky-box", upv: "lucky-box" },
  { jav: "spin", upv: "spin" },
  { jav: "top-earnings", upv: "top-earnings" },
  { jav: "idols", upv: "stars" },
];

function isNotMain(path) {
  return path.includes("upv");
}

function getSwitchPath(path) {
  const [, , page = ""] = path.split("/");
  const from = isNotMain(path) ? "upv" : "jav";
  const to = from === "upv" ? "jav" : "upv";
  const match = SwitchPages.find((item) => item[from] === page);
  return `/${to}/${match ? match[to] : "home"}`;
}

export { isNotMain, getSwitchPath };
