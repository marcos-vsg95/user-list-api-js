const simularDelay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

export default simularDelay;