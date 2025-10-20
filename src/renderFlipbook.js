export async function renderFlipbook({settings,categories,products}){
  const el=document.getElementById('flipbook');
  el.innerHTML="";
  const perPage=2;
  const pages=[];
  pages.push({html:`<div class="page"><h1>${settings.brand}</h1><p>${settings.tagline}</p></div>`});
  for(let i=0;i<products.length;i+=perPage){
    const chunk=products.slice(i,i+perPage);
    pages.push({html:`<div class="page">${chunk.map(p=>`
      <div class="product-item">
        <img src="${p.image||''}" alt="">
        <div>
          <h2>${p.title}</h2>
          <p>${p.description||''}</p>
          ${p.price?`<p><b>Precio:</b> ${p.price}</p>`:''}
        </div>
      </div>`).join('')}</div>`});
  }
  for(const p of pages){
    const d=document.createElement('div');
    d.innerHTML=p.html;
    el.appendChild(d);
  }
  const flip=new St.PageFlip(el,{width:550,height:700,showCover:true});
  flip.loadFromHTML(el.querySelectorAll('.page'));
}