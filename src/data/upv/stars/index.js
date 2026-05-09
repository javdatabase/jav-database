import File1 from "./json/file-1";
import File2 from "./json/file-2";

function calcAge(dateStr) {
  const [d, m, y] = dateStr.split("/");
  const birth = new Date(+y, +m - 1, +d);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate())) age--;
  return age;
}

const response = [].concat(File1, File2).map((item) => ({
  ...item,
  age: item.born === "--/--/----" ? "??" : calcAge(item.born),
}));

export default response;
