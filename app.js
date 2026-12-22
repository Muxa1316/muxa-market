const translations = {
  EN: {
    live:"LIVE MARKET",eyebrow:"DIGITAL GOODS / OPEN MARKET",hero:"FIND<br> SOMETHING<br><em>RARE.</em>",
    heroText:"A marketplace for digital collectibles, names and numbers.",scroll:"SCROLL TO EXPLORE",browse:"BROWSE",categories:"CATEGORIES",
    allItems:"ALL ITEMS",gifts:"NFT GIFTS",usernames:"USERNAMES",numbers:"+888 NUMBERS",other:"OTHER",theArchive:"THE ARCHIVE",
    marketplace:"MARKETPLACE",search:"Search the market",empty:"NOTHING FOUND. TRY ANOTHER SEARCH.",yourMove:"YOUR MOVE",
    sellTitle:"PUT IT UP.",sellText:"Have something worth finding? Create a listing. All listings in this demo are local and are not published to a live marketplace.",
    itemName:"ITEM NAME",type:"TYPE",priceTon:"PRICE (TON)",description:"DESCRIPTION",createListing:"CREATE DEMO LISTING",
    demoNote:"Demo only — no asset transfer or payment is performed.",explore:"EXPLORE",saved:"SAVED",sell:"SELL",profile:"PROFILE",
    noSaved:"NO SAVED ITEMS YET.",created:"DEMO LISTING CREATED.",profileTitle:"YOUR PROFILE",profileText:"Your Telegram account details will appear here when the app is opened inside Telegram.",
    listing:"LISTING",items:"ITEMS",savedItems:"SAVED",remove:"REMOVE",noProfile:"OPEN INSIDE TELEGRAM TO LOAD YOUR ACCOUNT."
  },
  RU: {
    live:"МАРКЕТ АКТИВЕН",eyebrow:"ЦИФРОВЫЕ ТОВАРЫ / ОТКРЫТЫЙ МАРКЕТ",hero:"НАЙДИ<br> ЧТО-ТО<br><em>РЕДКОЕ.</em>",
    heroText:"Маркетплейс цифровых коллекций, имён и номеров.",scroll:"ЛИСТАЙТЕ НИЖЕ",browse:"ОБЗОР",categories:"КАТЕГОРИИ",
    allItems:"ВСЕ ТОВАРЫ",gifts:"NFT ПОДАРКИ",usernames:"ЮЗЕРНЕЙМЫ",numbers:"НОМЕРА +888",other:"ДРУГОЕ",theArchive:"АРХИВ",
    marketplace:"МАРКЕТПЛЕЙС",search:"Поиск по маркету",empty:"НИЧЕГО НЕ НАЙДЕНО. ИЗМЕНИТЕ ЗАПРОС.",yourMove:"ТВОЙ ХОД",
    sellTitle:"ВЫСТАВЛЯЙ.",sellText:"Есть что-то интересное? Создай объявление. В демо-версии оно сохраняется только локально и не публикуется на реальном маркете.",
    itemName:"НАЗВАНИЕ ТОВАРА",type:"ТИП",priceTon:"ЦЕНА (TON)",description:"ОПИСАНИЕ",createListing:"СОЗДАТЬ ДЕМО-ОБЪЯВЛЕНИЕ",
    demoNote:"Демо-режим — передача актива и оплата не выполняются.",explore:"ГЛАВНАЯ",saved:"ИЗБРАННОЕ",sell:"ПРОДАТЬ",profile:"ПРОФИЛЬ",
    noSaved:"ПОКА НЕТ ИЗБРАННЫХ ТОВАРОВ.",created:"ДЕМО-ОБЪЯВЛЕНИЕ СОЗДАНО.",profileTitle:"ТВОЙ ПРОФИЛЬ",profileText:"Данные Telegram-аккаунта появятся здесь при открытии приложения внутри Telegram.",
    listing:"ОБЪЯВЛЕНИЕ",items:"ТОВАРОВ",savedItems:"ИЗБРАНО",remove:"УБРАТЬ",noProfile:"ОТКРОЙТЕ MINI APP В TELEGRAM, ЧТОБЫ ЗАГРУЗИТЬ ПРОФИЛЬ."
  }
};

const seedListings = [
  {id:1,category:"gifts",title:"Collectible Gift",description:"Telegram collectible · demo item",price:"12",symbol:"gift",tag:"GIFT"},
  {id:2,category:"usernames",title:"@muxa.archive",description:"Collectible username · demo item",price:"85",symbol:"name",tag:"NAME"},
  {id:3,category:"numbers",title:"+888 000 0123",description:"Anonymous number · demo item",price:"240",symbol:"number",tag:"NUMBER"}
];
let listings = [...seedListings];
let saved = new Set();
let category = "all";
let view = "explore";
let language = "EN";
const $ = s => document.querySelector(s);
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

function t(key){ return translations[language][key] || key; }
function toast(message){ const el=$("#toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2100); }
function applyLanguage(){
  document.documentElement.lang=language.toLowerCase();
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[language][key]) el.innerHTML=translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $("#langSwitch").textContent=language;
  render();
}
function art(item){
  if(item.symbol==="gift") return '<span class="art-gift">✳</span>';
  if(item.symbol==="name") return '<span class="art-name">.mx</span>';
  if(item.symbol==="number") return '<span class="art-number">+888</span>';
  return '<span class="art-other">MX</span>';
}
function render(){
  let list=listings.filter(x=>(category==="all"||x.category===category));
  const q=$("#searchInput").value.trim().toLowerCase();
  if(q) list=list.filter(x=>(x.title+" "+x.description).toLowerCase().includes(q));
  if(view==="saved") list=list.filter(x=>saved.has(x.id));
  if(view==="profile"){
    $("#listingGrid").innerHTML=`<div class="profile-card"><div class="eyebrow">MUXA / ACCOUNT</div><h2>${t("profileTitle")}</h2><p>${t("profileText")}</p><p class="micro">${tg?.initDataUnsafe?.user?.username ? "@"+tg.initDataUnsafe.user.username : t("noProfile")}</p></div>`;
    $("#emptyState").classList.add("hidden");$("#itemCount").textContent=`${listings.length} ${t("items")}`;return;
  }
  $("#listingGrid").innerHTML=list.map(item=>`
    <article class="listing-card">
      <div class="item-art">${art(item)}<button class="save-btn ${saved.has(item.id)?"saved":""}" data-save="${item.id}" aria-label="Save item">${saved.has(item.id)?"♥":"♡"}</button></div>
      <div class="listing-info">
        <div class="listing-meta"><span>${item.tag||"ITEM"}</span><span>#${String(item.id).padStart(4,"0")}</span></div>
        <div class="listing-title">${escapeHtml(item.title)}</div>
        <div class="listing-description">${escapeHtml(item.description||"")}</div>
        <div class="listing-price"><span>${t("priceTon")}</span><span>${escapeHtml(item.price)} TON</span></div>
      </div>
    </article>`).join("");
  $("#emptyState").classList.toggle("hidden",list.length!==0);
  if(view==="saved" && list.length===0) $("#emptyState").textContent=t("noSaved");
  else $("#emptyState").textContent=t("empty");
  $("#itemCount").textContent=`${list.length} ${t("items")}`;
  document.querySelectorAll(".category").forEach(b=>b.classList.toggle("active",b.dataset.category===category));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

$("#langSwitch").addEventListener("click",()=>{language=language==="EN"?"RU":"EN";applyLanguage();});
$("#categoryGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-category]");if(!b)return;
  category=b.dataset.category;view="explore";setNav("explore");render();
});
$("#searchInput").addEventListener("input",render);
$("#listingGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-save]");if(!b)return;
  const id=Number(b.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);render();
});
function setNav(v){
  view=v;
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("selected",b.dataset.view===v));
  if(v==="sell") $("#sellPanel").scrollIntoView({behavior:"smooth",block:"start"});
  else if(v==="explore"||v==="saved") document.querySelector(".listings-section").scrollIntoView({behavior:"smooth",block:"start"});
  else if(v==="profile") document.querySelector(".listings-section").scrollIntoView({behavior:"smooth",block:"start"});
  render();
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>setNav(b.dataset.view)));
$("#listingForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("#itemName").value.trim(), price=Number($("#itemPrice").value);
  if(!name||!Number.isFinite(price)||price<=0)return;
  listings.unshift({id:Date.now(),category:$("#itemCategory").value,title:name,description:$("#itemDescription").value.trim()||"User demo listing",price:price.toFixed(2),symbol:"other",tag:"DEMO"});
  $("#listingForm").reset();category="all";view="explore";setNav("explore");toast(t("created"));
});
applyLanguage();
