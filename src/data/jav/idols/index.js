import File1 from "./json/file-1";
import File2 from "./json/file-2";
import File3 from "./json/file-3";
import File4 from "./json/file-4";
import File5 from "./json/file-5";

function calcAge(dateStr) {
  const [d, m, y] = dateStr.split("/");
  const birth = new Date(+y, +m - 1, +d);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate()))
    age--;
  return age;
}

const response = [].concat(File1, File2, File3, File4, File5).map((item) => ({
  ...item,
  age: item.born === "--/--/----" ? "??" : calcAge(item.born),
}));

export default response;
