export async function loadSettings(){
  try {
    const s = await fetch('/content/settings.json').then(r=>r.json());
    return s;
  } catch {
    return { brand:"Mi Catálogo", tagline:"Catálogo editable desde CMS" };
  }
}

export async function loadCategories(){
  try {
    const c = await fetch('/content/categories.json').then(r=>r.json());
    return c;
  } catch {
    return [{name:"General",slug:"general"}];
  }
}

export async function loadProducts(){
  const files = import.meta.glob('/content/products/*.json',{eager:true,import:'default'});
  return Object.values(files);
}