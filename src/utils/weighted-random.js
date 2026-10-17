export function pickWeighted(items) {
  if (!items.length) return null;
  const total = items.reduce((acc, item) => acc + item.spinRate, 0);
  let draw = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    draw -= items[i].spinRate;
    if (draw < 0) return items[i];
  }
  return items[items.length - 1];
}
