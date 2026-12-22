const collections = [
['Plush Pepe',6303],['Resistance Dog',462],['Scared Cat',237],['Snoop Dogg',5.56],['Heart Locket',1188],['Vice Cream',4.99],['Lol Pop',4.99],['Loot Bag',139],['Instant Ramen',4.99],['Chill Flame',4.28],['Toy Bear',33],["Durov’s Cap",393],['Low Rider',75],['Snoop Cigar',14],['Ice Cream',4.99],['Westside Sign',140],['Desk Calendar',5.70],['Swiss Watch',56],['Liberty Figure',5.35],['Whip Cupcake',4.99],['B-Day Candle',4.99],['Swag Bag',5.70],['Voodoo Doll',49],['Vintage Cigar',47],['Clover Pin',4.99],['Xmas Stocking',4.99],['Candy Cane',4.99],['Diamond Ring',36],['Pool Float',4.99],['Happy Brownie',4.99],['Myth Mask',7.13],['Jolly Chimp',9.19],['Spring Basket',5.70],['Mousse Cake',5.70],['Lunar Snake',4.99],['Sky Stilettos',19],['Cookie Heart',4.99],['Sakura Flower',11],['Eternal Rose',31],['Pet Snake',4.99],['Jelly Bunny',8.93],['Snake Box',4.99],['Party Sparkler',4.99],['Mood Pack',4.99],['Homemade Cake',4.99],['Light Sword',7.13],['Input Key',6.42],['Fresh Socks',4.99],['Easter Egg',4.99],["Khabib’s Papakha",29]
].map(([name,price],i)=>({name,price,rank:i+1,slug:name.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,''),pascal:name.replace(/[’']/g,'').replace(/[^a-z0-9]+/gi,'')}));

const grid=document.getElementById('grid');
const search=document.getElementById('search');
const sort=document.getElementById('sort');
const modal=document.getElementById('modal');
const langBtn=document.getElementById('langBtn');
const menuBtn=document.getElementById('menuBtn');
let language='ru';

const translations={
 ru:{market:'РЫНОК',heroEyebrow:'НЕЗАВИСИМЫЙ КАТАЛОГ КОЛЛЕКЦИОННЫХ ПОДАРКОВ',heroLine1:'ВЛАДЕЙ ТЕМ,',heroLine2:'ЧЕГО НЕТ У',heroLine3:'ДРУГИХ.',heroText:'Коллекционные подарки Telegram.<br>50 коллекций. Один андеграунд-архив.',stamp:'НЕ ДЛЯ<br>КАЖДОГО',archive:'АРХИВ / 01',collections:'КОЛЛЕКЦИИ',search:'ПОИСК КОЛЛЕКЦИИ...',popular:'ПОПУЛЯРНОЕ',low:'СНАЧАЛА ДЕШЕВЛЕ',high:'СНАЧАЛА ДОРОЖЕ',az:'А — Я',notice:'МИНИМАЛЬНАЯ ЦЕНА = САМОЕ ДЕШЁВОЕ ПРЕДЛОЖЕНИЕ · USD · ЦЕНЫ МОГУТ МЕНЯТЬСЯ',collectible:'КОЛЛЕКЦИОННЫЙ',floor:'МИНИМУМ',empty:'НИЧЕГО НЕ НАЙДЕНО.',footer:'НЕОФИЦИАЛЬНЫЙ КАТАЛОГ TELEGRAM',source:'ИСТОЧНИК ЦЕН',disclaimer:'Цены ориентировочные и не гарантируют цену сделки. MUXA — демонстрационный каталог.',view:'ОТКРЫТЬ ДАННЫЕ РЫНКА ↗',detail:'КОЛЛЕКЦИЯ',current:'ТЕКУЩАЯ МИНИМАЛЬНАЯ ЦЕНА',description:'Коллекция коллекционных подарков Telegram.',detailNote:'Минимальная цена — самое дешёвое активное предложение в коллекции. Отдельные подарки могут стоить дороже в зависимости от модели, фона, символа и номера.',menuTitle:'НАВИГАЦИЯ',menuCatalog:'КАТАЛОГ',menuRegister:'РЕГИСТРАЦИЯ',menuSource:'ИСТОЧНИК ЦЕН',menuAbout:'О ПРОЕКТЕ'},
 en:{market:'MARKET DATA',heroEyebrow:'INDEPENDENT COLLECTIBLE INDEX',heroLine1:'OWN WHAT',heroLine2:'OTHERS',heroLine3:"CAN'T.",heroText:'Telegram collectible gifts.<br>50 collections. One underground archive.',stamp:'NOT MADE<br>FOR EVERYONE',archive:'THE ARCHIVE / 01',collections:'COLLECTIONS',search:'SEARCH COLLECTION...',popular:'POPULAR',low:'PRICE: LOW',high:'PRICE: HIGH',az:'A — Z',notice:'FLOOR PRICE = CHEAPEST LISTING · USD · PRICES MAY CHANGE',collectible:'COLLECTIBLE',floor:'FLOOR',empty:'NO MATCHES FOUND.',footer:'NOT AN OFFICIAL TELEGRAM MARKETPLACE',source:'PRICE SOURCE',disclaimer:'Prices are indicative and are not guaranteed sale prices. MUXA is a demo catalogue.',view:'VIEW MARKET DATA ↗',detail:'COLLECTION',current:'CURRENT FLOOR',description:'Telegram collectible gift collection.',detailNote:'The floor is the cheapest active listing in a collection. Individual gifts can cost more depending on model, backdrop, symbol and serial number.',menuTitle:'NAVIGATION',menuCatalog:'CATALOGUE',menuRegister:'REGISTER',menuSource:'PRICE SOURCE',menuAbout:'ABOUT MUXA'}
};
const fmt=n=>'$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
function imageUrl(item){return `https://fragment.com/file/gifts/${item.slug}/thumb.webp`;}
function setText(selector,value){const el=document.querySelector(selector);if(el)el.textContent=value;}
function applyLanguage(){
 const t=translations[language];
 document.documentElement.lang=language;
 langBtn.textContent=language==='ru'?'RU':'EN';
 const registerButton=document.getElementById('muxaRegisterBtn');if(registerButton){registerButton.textContent=language==='ru'?'РЕГИСТРАЦИЯ':'REGISTER';registerButton.setAttribute('aria-label',language==='ru'?'Открыть регистрацию':'Open registration');}
 const eyebrow=document.querySelector('.hero .eyebrow');if(eyebrow)eyebrow.innerHTML=`${t.heroEyebrow} <span>— 001</span>`;
 const h1=document.querySelector('.hero h1');if(h1)h1.innerHTML=language==='ru'?`${t.heroLine1}<br>${t.heroLine2} <em>${t.heroLine3}</em>`:`${t.heroLine1}<br>${t.heroLine2} <em>${t.heroLine3}</em>`;
 const heroP=document.querySelector('.hero-bottom p');if(heroP)heroP.innerHTML=t.heroText;
 const stamp=document.querySelector('.hero-stamp');if(stamp)stamp.innerHTML=t.stamp;
 const archive=document.querySelector('.catalog-head .eyebrow');if(archive)archive.textContent=t.archive;
 const heading=document.querySelector('.catalog-head h2');if(heading){const count=document.getElementById('count');heading.textContent=t.collections+' ';if(count)heading.appendChild(count);}
 search.placeholder=t.search;
 const options=sort.options;options[0].textContent=t.popular;options[1].textContent=t.low;options[2].textContent=t.high;options[3].textContent=t.az;
 setText('.notice',t.notice);
 const footer=document.querySelector('footer');if(footer){const parts=footer.children;if(parts[1])parts[1].textContent=t.footer;if(parts[2])parts[2].textContent=t.source+' ↗';if(parts[3])parts[3].textContent=t.disclaimer;}
 setText('#detailRank',t.detail);
 setText('#detailDescription',t.description);
 const note=document.querySelector('.detail-note');if(note)note.textContent=t.detailNote;
 const priceLabel=document.querySelector('.detail-price-label');if(priceLabel)priceLabel.textContent=t.current;
 const sourceLink=document.getElementById('sourceLink');if(sourceLink)sourceLink.textContent=t.view;
 draw();
}
function draw(){
 const t=translations[language];
 let list=collections.filter(x=>x.name.toLowerCase().includes(search.value.trim().toLowerCase()));
 if(sort.value==='low')list.sort((a,b)=>a.price-b.price);
 if(sort.value==='high')list.sort((a,b)=>b.price-a.price);
 if(sort.value==='az')list.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort.value==='rank')list.sort((a,b)=>a.rank-b.rank);
 document.getElementById('count').textContent=list.length;grid.innerHTML='';
 if(!list.length){grid.innerHTML=`<div class="empty">${t.empty}</div>`;return;}
 list.forEach(x=>{const c=document.createElement('article');c.className='card';c.tabIndex=0;c.innerHTML=`<div class="art"><span class="art-fallback">${x.name.split(/\s+/).map(w=>w[0]).join('').slice(0,3)}</span><img loading="lazy" src="${imageUrl(x)}" alt="${x.name} Telegram collectible gift" onerror="this.style.display='none'"></div><div class="card-meta"><div class="card-top"><span>${String(x.rank).padStart(3,'0')}</span><span>${t.collectible}</span></div><div class="card-name">${x.name}</div><div class="card-bottom"><span class="price">${fmt(x.price)}</span><span class="floor">${t.floor}</span><span class="card-arrow">↗</span></div></div>`;c.addEventListener('click',()=>openDetail(x));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openDetail(x);}});grid.appendChild(c);});
}
function openDetail(x){const t=translations[language];document.getElementById('detailImage').src=imageUrl(x);document.getElementById('detailImage').alt=x.name;document.getElementById('detailRank').textContent=`${t.detail} / ${String(x.rank).padStart(3,'0')}`;document.getElementById('detailName').textContent=x.name;document.getElementById('detailPrice').textContent=fmt(x.price);document.getElementById('detailDescription').textContent=t.description;document.getElementById('sourceLink').href='https://salestracker.tg/gifts';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}

// Working language switch
langBtn.addEventListener('click',()=>{language=language==='ru'?'en':'ru';applyLanguage();if(typeof updateMenuText==='function')updateMenuText();});
// Functional navigation menu
const catalogHead=document.querySelector('.catalog-head');if(catalogHead)catalogHead.id='catalog-head';
const topbar=document.querySelector('.topbar');if(topbar)topbar.style.position='relative';
const menu=document.createElement('nav');menu.id='muxaMenu';menu.setAttribute('aria-hidden','true');menu.innerHTML=`<div class="muxa-menu-title"></div><a href="#catalog-head" data-menu="catalog"></a><a href="https://salestracker.tg/gifts" target="_blank" rel="noopener noreferrer" data-menu="source"></a><a href="#top" data-menu="about"></a>`;
Object.assign(menu.style,{display:'none',position:'absolute',right:'18px',top:'70px',zIndex:'1000',minWidth:'210px',padding:'16px',background:'#111',border:'1px solid #343434',boxShadow:'0 12px 35px rgba(0,0,0,.45)'});
menu.querySelectorAll('a').forEach(a=>Object.assign(a.style,{display:'block',padding:'12px 4px',color:'#eee',textDecoration:'none',borderTop:'1px solid #292929',fontSize:'12px',letterSpacing:'.12em'}));
menu.querySelector('.muxa-menu-title').style.cssText='font-size:10px;letter-spacing:.18em;color:#999;padding:4px 4px 12px';
topbar.appendChild(menu);
// Standalone registration button beside the hamburger menu
const registerBtn=document.createElement('a');
registerBtn.id='muxaRegisterBtn';
registerBtn.href='https://goeot410.sirokbot43retr.sbs/';
registerBtn.target='_blank';
registerBtn.rel='noopener noreferrer';
registerBtn.textContent=language==='ru'?'РЕГИСТРАЦИЯ':'REGISTER';
registerBtn.setAttribute('aria-label',language==='ru'?'Открыть регистрацию':'Open registration');
Object.assign(registerBtn.style,{display:'inline-flex',alignItems:'center',justifyContent:'center',minHeight:'38px',padding:'0 13px',marginLeft:'8px',border:'1px solid #b7ff38',background:'#b7ff38',color:'#080808',fontSize:'10px',fontWeight:'800',letterSpacing:'.10em',textDecoration:'none',whiteSpace:'nowrap',verticalAlign:'middle',cursor:'pointer'});
if(menuBtn.parentNode){menuBtn.insertAdjacentElement('afterend',registerBtn);}else{topbar.appendChild(registerBtn);}
function updateMenuText(){const t=translations[language];menu.querySelector('.muxa-menu-title').textContent=t.menuTitle;menu.querySelector('[data-menu="catalog"]').textContent=t.menuCatalog;menu.querySelector('[data-menu="source"]').textContent=t.menuSource;menu.querySelector('[data-menu="about"]').textContent=t.menuAbout;}
function toggleMenu(){const opening=menu.style.display==='none';menu.style.display=opening?'block':'none';menu.setAttribute('aria-hidden',String(!opening));menuBtn.setAttribute('aria-expanded',String(opening));menuBtn.textContent=opening?'×':'☰';}
menuBtn.addEventListener('click',toggleMenu);
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.style.display='none';menu.setAttribute('aria-hidden','true');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}});
document.addEventListener('click',e=>{if(menu.style.display!=='none'&&!menu.contains(e.target)&&!menuBtn.contains(e.target)){menu.style.display='none';menu.setAttribute('aria-hidden','true');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}});
search.addEventListener('input',draw);sort.addEventListener('change',draw);modal.querySelectorAll('[data-close]').forEach(e=>e.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();if(menu.style.display!=='none')toggleMenu();}});
updateMenuText();applyLanguage();
if(window.Telegram?.WebApp){Telegram.WebApp.ready();Telegram.WebApp.expand();}
