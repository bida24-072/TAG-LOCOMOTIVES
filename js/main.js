// ---------- Fitment cascading dropdowns ----------
const MODELS = {
  Toyota: ['Hilux','Corolla','Land Cruiser','Fortuner','Yaris'],
  Nissan: ['Navara','NP200','X-Trail','Almera','Patrol'],
  Volkswagen: ['Polo','Golf','Amarok','Caddy','Tiguan'],
  'Mercedes-Benz': ['C-Class','E-Class','Sprinter','Actros','Vito'],
  Isuzu: ['D-Max','KB','N-Series','F-Series','MU-X'],
  Ford: ['Ranger','Everest','Transit','F-150','Focus']
};
const YEARS = Array.from({length:25},(_,i)=>2025-i);

function initFinder(){
  const make = document.getElementById('make');
  const model = document.getElementById('model');
  const year = document.getElementById('year');
  if(!make || !model || !year) return;

  YEARS.forEach(y=>{
    const o=document.createElement('option'); o.textContent=y; year.appendChild(o);
  });

  make.addEventListener('change',()=>{
    model.innerHTML='<option value="">Select model</option>';
    (MODELS[make.value]||[]).forEach(m=>{
      const o=document.createElement('option'); o.textContent=m; model.appendChild(o);
    });
  });

  const btn=document.querySelector('.search-btn');
  if(btn) btn.addEventListener('click',()=>{
    const q = [make.value, model.value, year.value, document.getElementById('keyword')?.value]
      .filter(Boolean).join(' ');
    window.location.href = 'catalog.html?q=' + encodeURIComponent(q);
  });
}

// ---------- Catalog filter ----------
function initCatalog(){
  const grid=document.getElementById('catalog-grid');
  if(!grid) return;

  const params=new URLSearchParams(window.location.search);
  const qParam=(params.get('q')||'').toLowerCase();
  const searchBox=document.getElementById('catalog-search');
  if(searchBox && qParam) searchBox.value=qParam;

  const cards=Array.from(grid.querySelectorAll('.product'));
  const catBoxes=document.querySelectorAll('.filter-category');
  const brandBoxes=document.querySelectorAll('.filter-brand');
  const priceSelect=document.getElementById('filter-price');
  const resultCount=document.getElementById('result-count');

  function apply(){
    const text=(searchBox?.value||'').toLowerCase();
    const cats=[...catBoxes].filter(b=>b.checked).map(b=>b.value);
    const brands=[...brandBoxes].filter(b=>b.checked).map(b=>b.value);
    const maxPrice=priceSelect?.value?parseFloat(priceSelect.value):Infinity;
    let visible=0;
    cards.forEach(c=>{
      const matchText = !text || c.dataset.name.toLowerCase().includes(text);
      const matchCat = !cats.length || cats.includes(c.dataset.category);
      const matchBrand = !brands.length || brands.includes(c.dataset.brand);
      const matchPrice = parseFloat(c.dataset.price) <= maxPrice;
      const show = matchText && matchCat && matchBrand && matchPrice;
      c.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    if(resultCount) resultCount.textContent = visible + ' parts found';
  }

  searchBox?.addEventListener('input',apply);
  catBoxes.forEach(b=>b.addEventListener('change',apply));
  brandBoxes.forEach(b=>b.addEventListener('change',apply));
  priceSelect?.addEventListener('change',apply);
  apply();
}

// ---------- Contact + trade forms ----------
function initForms(){
  document.querySelectorAll('form[data-fake-submit]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('Thank you — your request has been received. Our team will contact you shortly.');
      form.reset();
    });
  });
}

// ---------- Active nav link ----------
function markActiveNav(){
  const page=location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.getAttribute('href')===page) a.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  initFinder();
  initCatalog();
  initForms();
  markActiveNav();
});
