import { getState, updateState } from './state/store.js';

const initializeApp = () => {
  updateState({
    currentPage: 'home',
    shouldResetScroll: true
  });

  console.info('App initialized:', getState().currentPage);
};

initializeApp();
