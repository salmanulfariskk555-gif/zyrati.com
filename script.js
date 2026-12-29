(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const menuButton=$('.menu-toggle'), mobileNav=$('.mobile-nav');
  menuButton?.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
  $$('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
  $$('.tab').forEach(tab=>tab.addEventListener('click',()=>{$$('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');const filter=tab.dataset.filter;$$('.product-card').forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);}));
  const drawer=$('.cart-drawer'), overlay=$('.overlay'), toast=$('.toast');
  const quick=$('.quick-modal'), search=$('.search-modal');
  let toastTimer;
  function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
  function openCart(){drawer?.classList.add('open');overlay?.classList.add('show');overlay?.setAttribute('aria-hidden','false');}
  function closeCart(){drawer?.classList.remove('open');overlay?.classList.remove('show');overlay?.setAttribute('aria-hidden','true');}
  $('.cart-open')?.addEventListener('click',openCart);$('.cart-close')?.addEventListener('click',closeCart);overlay?.addEventListener('click',closeCart);
  function openModal(el){el?.classList.add('open');el?.setAttribute('aria-hidden','false');}
  function closeModal(el){el?.classList.remove('open');el?.setAttribute('aria-hidden','true');}
  $$('.quick-view').forEach(b=>b.addEventListener('click',()=>openModal(quick)));
  $('.quick-close')?.addEventListener('click',()=>closeModal(quick));
  quick?.addEventListener('click',e=>{if(e.target===quick)closeModal(quick);});
  $('.search-open')?.addEventListener('click',()=>openModal(search));
  $('.search-close')?.addEventListener('click',()=>closeModal(search));
  search?.addEventListener('click',e=>{if(e.target===search)closeModal(search);});
  $('.search-input')?.addEventListener('input',e=>{const result=$('.search-result');result.hidden=!/hair|oil|herb|rosemary|amla|hibiscus|bhringraj|peppermint|coconut/i.test(e.target.value);});
  const KEY='zyrati-shopping-bag-v1';
  let bag=[];
  try{bag=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(bag))bag=[];}catch{bag=[];}
  const product={id:'hair-oil',name:'ZYRATI Herbs Herbal Hair Oil',size:'50 ml sample',price:null};
  function save(){try{localStorage.setItem(KEY,JSON.stringify(bag));}catch{}renderBag();}
  function add(id){if(id!=='hair-oil')return;const item=bag.find(x=>x.id===id);if(item)item.qty+=1;else bag.push({...product,qty:1});save();notify('Herbal Hair Oil added to your bag.');openCart();}
  $$('[data-add]').forEach(b=>b.addEventListener('click',()=>add(b.dataset.add)));
  function renderBag(){
    const count=bag.reduce((n,x)=>n+x.qty,0);$$('.cart-count').forEach(el=>el.textContent=count);
    const items=$('.cart-items'),empty=$('.cart-empty');if(!items)return;
    if(!bag.length){items.innerHTML='';if(empty)empty.hidden=false;return;}
    if(empty)empty.hidden=true;
    items.innerHTML=bag.map(x=>'<div class="bag-row"><div><b>'+x.name+'</b><small>'+x.size+'</small><small>Price to be confirmed</small></div><div class="bag-qty"><button data-qty="-1" data-id="'+x.id+'" aria-label="Decrease quantity">−</button><b>'+x.qty+'</b><button data-qty="1" data-id="'+x.id+'" aria-label="Increase quantity">+</button></div><button class="bag-remove" data-remove="'+x.id+'">Remove</button></div>').join('');
    $$('.bag-row [data-qty]').forEach(b=>b.addEventListener('click',()=>{const item=bag.find(x=>x.id===b.dataset.id);if(item){item.qty+=Number(b.dataset.qty);if(item.qty<1)bag=bag.filter(x=>x.id!==item.id);save();}}));
    $$('.bag-remove').forEach(b=>b.addEventListener('click',()=>{bag=bag.filter(x=>x.id!==b.dataset.remove);save();}));
  }
  renderBag();
  const drawerContent=$('.cart-drawer');
  if(drawerContent&&!$('.bag-checkout-note')){const note=document.createElement('div');note.className='bag-checkout-note';note.innerHTML='<p>Retail price and availability must be confirmed before an order can be placed. This sample pack is marked NOT FOR SALE.</p><button type="button" class="bag-enquire">ENQUIRY DETAILS</button>';drawerContent.append(note);}
  $('.bag-enquire')?.addEventListener('click',()=>notify('Please confirm retail pack, price and order contact details with ZYRATI.'));
  $$('.product-link:not(.quick-view)').forEach(b=>b.addEventListener('click',()=>openModal(quick)));
  $('.newsletter-form')?.addEventListener('submit',e=>{e.preventDefault();notify('Thank you. Newsletter signup will be activated when email service is connected.');e.target.reset();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal(quick);closeModal(search);}});
  const year=$('#year');if(year)year.textContent=new Date().getFullYear();
})();