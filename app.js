const PHONE = "0560511063";
const categories = ["Tous","Tacos","Burger","Burger double","Panini","Gratiné","Pizza","Libanais","Sandwich"];
const products = [
  ["Tacos M","Tacos",450,"Poulet, Nuggets, Viande ou Merguez"],
  ["Tacos L","Tacos",580,"Choisissez 2 viandes au choix"],
  ["Tacos XL","Tacos",800,"Triple viande"],
  ["Tacos XXL","Tacos",1200,"Format XXL"],
  ["Burger Poulet","Burger",250,"Burger au poulet"],
  ["Burger Viande","Burger",250,"Burger à la viande"],
  ["Burger Merguez","Burger",250,"Burger merguez"],
  ["Burger double Poulet","Burger double",500,"Double burger au poulet"],
  ["Burger double Viande","Burger double",500,"Double burger à la viande"],
  ["Burger Crispy","Burger double",500,"Poulet crispy"],
  ["Burger double Merguez","Burger double",500,"Double burger merguez"],
  ["King","Burger double",500,"Burger King"],
  ["Panini Poulet","Panini",250,"Panini au poulet"],
  ["Panini Viande","Panini",250,"Panini à la viande"],
  ["Panini Merguez","Panini",250,"Panini merguez"],
  ["Gratiné Poulet","Gratiné",300,"Gratiné au poulet"],
  ["Gratiné Viande","Gratiné",350,"Gratiné à la viande"],
  ["Gratiné Merguez","Gratiné",300,"Gratiné merguez"],
  ["Gratiné Crispy","Gratiné",500,"Gratiné crispy"],
  ["Pizza Buffalo","Pizza",650,"Pizza Buffalo"],
  ["Pizza Poulet","Pizza",600,"Pizza au poulet"],
  ["Pizza 3 Fromages","Pizza",600,"Trois fromages"],
  ["Pizza Napolitaine","Pizza",500,"Pizza napolitaine"],
  ["Pizza Mister Energy","Pizza",1000,"La spécialité de la maison"],
  ["Pizza Thon","Pizza",500,"Pizza au thon"],
  ["Pizza Végétarienne","Pizza",500,"Pizza végétarienne"],
  ["Libanais Poulet","Libanais",350,"Sandwich libanais au poulet"],
  ["Libanais Merguez","Libanais",350,"Sandwich libanais merguez"],
  ["Libanais Viande","Libanais",400,"Sandwich libanais à la viande"],
  ["Sandwich Poulet","Sandwich",350,"Sandwich au poulet"],
  ["Sandwich Viande","Sandwich",350,"Sandwich à la viande"],
  ["Sandwich Merguez","Sandwich",300,"Sandwich merguez"],
  ["Sandwich Complet","Sandwich",500,"Sandwich complet"]
];
let activeCategory = "Tous";
let cart = [];
let language = "fr";
const grid = document.getElementById("productGrid");
const tabs = document.getElementById("categoryTabs");
const search = document.getElementById("menuSearch");
function renderTabs(){tabs.innerHTML=categories.map(c=>`<button type="button" class="${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");}
function renderProducts(){const term=search.value.trim().toLowerCase();const visible=products.filter(p=>(activeCategory==="Tous"||p[1]===activeCategory)&&p.join(" ").toLowerCase().includes(term));grid.innerHTML=visible.length?visible.map((p)=>`<article class="product-card"><div class="product-card-top"><div><h3>${p[0]}</h3><p>${p[3]}</p></div><span class="price">${p[2]} DA</span></div><div class="product-card-bottom"><small>${p[1]}</small><button class="add-btn" data-add="${products.indexOf(p)}">+ Ajouter</button></div></article>`).join(""):`<div class="empty-state">Aucun plat trouvé.</div>`;}
function updateCart(){const dock=document.getElementById("cartDock");const count=cart.reduce((n,x)=>n+x.qty,0);const total=cart.reduce((n,x)=>n+x.price*x.qty,0);dock.hidden=count===0;document.getElementById("cartCount").textContent=count+(count>1?" articles":" article");document.getElementById("cartTotal").textContent=total.toLocaleString("fr-FR")+" DA";}
tabs.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;renderTabs();renderProducts();});
grid.addEventListener("click",e=>{const b=e.target.closest("button[data-add]");if(!b)return;const p=products[Number(b.dataset.add)];const found=cart.find(x=>x.name===p[0]);if(found)found.qty++;else cart.push({name:p[0],price:p[2],qty:1});updateCart();});
search.addEventListener("input",renderProducts);
document.getElementById("callOrder").addEventListener("click",()=>{const lines=cart.map(x=>x.qty+" x "+x.name+" — "+(x.price*x.qty)+" DA");const total=cart.reduce((n,x)=>n+x.price*x.qty,0);const summary=lines.join("\n")+"\nTotal des plats : "+total+" DA\nLivraison : à convenir avec le livreur.";const url="tel:"+PHONE;window.location.href=url;});
document.getElementById("langSwitch").addEventListener("click",()=>{language=language==="fr"?"ar":"fr";const ar=language==="ar";document.documentElement.lang=language;document.documentElement.dir=ar?"rtl":"ltr";document.getElementById("langSwitch").textContent=ar?"Français":"العربية";document.querySelectorAll("[data-fr]").forEach(el=>el.textContent=el.dataset[ar?"ar":"fr"]);document.querySelector(".hero-copy .eyebrow").innerHTML=ar?"<span></span> المذاق الذي يمنحك الطاقة":"<span></span> LE GOÛT QUI DONNE DE L'ÉNERGIE";document.querySelector(".hero-copy h1").innerHTML=ar?"مذاق أكثر.<br><em>طاقة أكثر.</em>":"PLUS DE GOÛT.<br><em>PLUS D'ÉNERGIE.</em>";document.querySelector(".hero-copy>p").textContent=ar?"تاكوس غني، برغر شهي وأكثر من ذلك. نرحب بكم في عين الحمام.":"Des tacos généreux, des burgers gourmands et bien plus encore. Votre pause préférée à Aïn El Hammam.";document.querySelector(".primary-btn").innerHTML=ar?"اكتشف القائمة <span>↘</span>":"Découvrir le menu <span>↘</span>";document.querySelector(".text-link").textContent=ar?"للطلب: 0560 51 10 63":"Commander : 0560 51 10 63";document.querySelector(".section-heading h2").innerHTML=ar?"قائمتنا":"NOTRE <em>MENU</em>";document.querySelector(".section-heading p").textContent=ar?"اختر ما تشتهيه. الأسعار بالدينار الجزائري.":"Choisissez vos envies. Les prix sont affichés en dinars algériens.";search.placeholder=ar?"ابحث عن وجبة...":"Rechercher un plat...";document.querySelector(".about-copy h2").innerHTML=ar?"الطاقة الطيبة<br>تبدأ من <em>طبقك.</em>":"LA BONNE ÉNERGIE<br>EST <em>DANS L'ASSIETTE.</em>";document.querySelector(".about-copy>p").textContent=ar?"مطعم تاكوس ميستر إنرجي يرحب بكم في عين الحمام بقائمة غنية من التاكوس والبرغر والبيتزا والسندويتشات.":"TACOS MISTER ENERGY vous accueille à Aïn El Hammam avec une carte généreuse : tacos, burgers, paninis, gratinés, pizzas et sandwiches.";document.querySelector(".contact-main h2").innerHTML=ar?"هل أنت جائع؟<br><em>نحن في خدمتك.</em>":"UNE FAIM ?<br><em>ON S'OCCUPE DE VOUS.</em>";}); 
document.getElementById("mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.getElementById("year").textContent=new Date().getFullYear();
renderTabs();renderProducts();