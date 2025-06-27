export const getNthKey = (object: object, n: number) => {
  const keys = Object.keys(object);
  if (n < 0 || n >= keys.length) {
    return undefined;
  }
  return keys[n];
};
