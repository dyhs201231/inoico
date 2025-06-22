export const getRandomIndex = (length: number) => {
  const items = Array.from({ length }, (_, i) => i + 1);

  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const seed = year * 10000 + month * 100 + day;
  const randomIndex = seed % items.length;

  return items[randomIndex];
};
