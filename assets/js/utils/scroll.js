export const resetScrollPosition = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'auto'
  });
};

export const preserveScrollPosition = (callback) => {
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  const result = callback();

  window.scrollTo({
    top: scrollY,
    left: scrollX,
    behavior: 'auto'
  });

  return result;
};
