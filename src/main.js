import { loadSettings, loadCategories, loadProducts } from './store.js';
import { renderFlipbook } from './renderFlipbook.js';

async function init(){
  const settings = await loadSettings();
  const categories = await loadCategories();
  const products = await loadProducts();
  await renderFlipbook({settings,categories,products});
}
init();