import { renderHomePage } from './renderers/home-renderer.js';
import { getState, updateState } from './state/store.js';

const initializeApp = () => {
  updateState({
    currentPage: 'home',
    shouldResetScroll: true
  });

  renderHomePage();
  console.info('App initialized:', getState().currentPage);
};

initializeApp();
