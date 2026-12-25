import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  "https://nrgscnacbyudyuoetapd.supabase.co",
  "sb_publishable_ucYV5iUIc7uassXkX7-x4Iw_Kdttnd2c"
);

const PHONE = "0560511063";
let categories = [], products = [], settings = null;
let activeCategory = "all", cart = [], language = "fr", selectedProduct = null;
const $ = id => document.getElementById(id);
const grid = $("productGrid"), tabs = $("categoryTabs"), search = $("menuSearch");

const tr = {
  fr: {
    all:"Tout", choose:"Voir / choisir", add:"Ajouter au panier", none:"Aucun plat trouvé.",
    one:"article", many:"articles", eyebrow:"FAITES-VOUS PLAISIR", title:"NOTRE <em>MENU</em>", search:"Rechercher un plat...", call:"Continuer par téléphone",
    loading:"Chargement du menu...", note:"Les frais de livraison sont à convenir directement avec le livreur.",
    nav:["Accueil","Notre menu","À propos","Contact"], discover:"Découvrir le menu",
    heroEyebrow:"LE GOÛT QUI DONNE DE L'ÉNERGIE",
    heroTitle:"PLUS DE GOÛT.<br><em>PLUS D'ÉNERGIE.</em>",
    heroText:"Des tacos généreux, des burgers gourmands et bien plus encore. Votre pause préférée à Aïn El Hammam.",
    order:"Choisissez vos plats, puis appelez pour confirmer.",
    aboutTitle:"LA BONNE ÉNERGIE<br>EST <em>DANS L'ASSIETTE.</em>",
    about1:"TACOS MISTER ENERGY vous accueille à Aïn El Hammam avec une carte généreuse : tacos, burgers, paninis, gratinés, pizzas, libanais et sandwiches.",
    about2:"Composez votre sélection en ligne, puis contactez directement le restaurant pour confirmer votre commande.",
    contactTitle:"UNE FAIM ?<br><em>ON S'OCCUPE DE VOUS.</em>",
    contactText:"Votre sélection est prête ? Appelez-nous pour confirmer votre commande.",
    details:["ADRESSE","HORAIRES","LIVRAISON"], address:"Cercle d’Aïn El Hammam, en face du commissariat, en descendant les escaliers vers le siège de la daïra et la mairie.",
    hours:"Samedi – Jeudi : 09:00 – 16:00<br>Vendredi : Fermé",
    delivery:"Livraison disponible. Tarif à convenir directement avec le livreur.",
    map:"Voir la zone sur Google Maps ↗", callText:"Appeler : 0560 51 10 63",
    cartTitle:"Votre sélection", emptyCart:"Votre panier est vide.",
    subtotal:"Total des plats", deliveryLabel:"Livraison", deliveryValue:"À convenir avec le livreur",
    total:"Total à régler au restaurant", quantity:"Quantité", customization:"Précisions / choix (facultatif)",
    customizationHint:"Ex. : choix des viandes, sans ingrédient…",
    itemAdded:"Ajouté à votre sélection", remove:"Retirer", close:"Fermer",
    callHelp:"Appelez le restaurant et communiquez les détails ci-dessous.",
    copy:"Copier le récapitulatif", copied:"Récapitulatif copié", callNow:"Appeler le restaurant",
    detailsLabel:"Détails", priceLabel:"Prix", menuIntro:"Explorez nos catégories et choisissez vos plats.",
    noDescription:"Un plat généreux préparé par TACOS MISTER ENERGY.",
    cart:"Panier"
  },
  ar: {
    all:"الكل", choose:"عرض / اختيار", add:"أضف إلى السلة", none:"لم يتم العثور على وجبات.",
    one:"وجبة", many:"وجبات", eyebrow:"اختر ما تشتهيه", title:"قائمتنا", search:"ابحث عن وجبة...", call:"المتابعة عبر الاتصال",
    loading:"جارٍ تحميل القائمة...", note:"سعر التوصيل يُتفق عليه مباشرة مع عامل التوصيل.",
    nav:["الرئيسية","قائمتنا","من نحن","اتصل بنا"], discover:"اكتشف القائمة",
    heroEyebrow:"المذاق الذي يمنحك الطاقة", heroTitle:"مذاق أكثر.<br><em>طاقة أكثر.</em>",
    heroText:"تاكوس غني، برغر شهي وأكثر من ذلك. نرحب بكم في عين الحمام.",
    order:"اختر وجباتك ثم اتصل بنا لتأكيد الطلب.",
    aboutTitle:"الطاقة الطيبة<br>تبدأ من <em>طبقك.</em>",
    about1:"مطعم TACOS MISTER ENERGY يرحب بكم في عين الحمام بقائمة متنوعة من التاكوس والبرغر والبانيني والغراتيني والبيتزا واللبناني والسندويتشات.",
    about2:"اختر وجباتك عبر الموقع ثم اتصل بالمطعم مباشرة لتأكيد طلبك.",
    contactTitle:"هل أنت جائع؟<br><em>نحن في خدمتك.</em>",
    contactText:"هل انتهيت من اختيار وجباتك؟ اتصل بنا لتأكيد الطلب.",
    details:["العنوان","أوقات العمل","التوصيل"],
    address:"دائرة عين الحمام، مقابل الشرطة، عند النزول من الدرج نحو مقر الدائرة والبلدية.",
    hours:"السبت – الخميس: 09:00 – 16:00<br>الجمعة: مغلق",
    delivery:"التوصيل متوفر. السعر يُتفق عليه مباشرة مع عامل التوصيل.",
    map:"عرض الموقع على خرائط Google ↗", callText:"اتصل: 0560 51 10 63",
    cartTitle:"اختياراتك", emptyCart:"سلتك فارغة.",
    subtotal:"مجموع الوجبات", deliveryLabel:"التوصيل", deliveryValue:"يُتفق عليه مع عامل التوصيل",
    total:"المجموع لدى المطعم", quantity:"الكمية", customization:"ملاحظات / اختيارات (اختياري)",
    customizationHint:"مثال: اختيار اللحوم، بدون مكوّن معين...",
    itemAdded:"تمت الإضافة إلى اختياراتك", remove:"حذف", close:"إغلاق",
    callHelp:"اتصل بالمطعم وأخبرهم بتفاصيل طلبك الظاهرة أدناه.",
    copy:"نسخ ملخص الطلب", copied:"تم نسخ الملخص", callNow:"اتصل بالمطعم",
    detailsLabel:"التفاصيل", priceLabel:"السعر", menuIntro:"تصفح الأصناف واختر وجباتك.",
    noDescription:"وجبة شهية من تحضير TACOS MISTER ENERGY.",
    cart:"السلة"
  }
};
const t = key => tr[language][key] || key;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
const money = value => Number(value || 0).toLocaleString(language === "ar" ? "ar-DZ" : "fr-FR") + " DA";
const productName = p => language === "ar" ? (p.name_ar || p.name_fr) : p.name_fr;
const productDescription = p => language === "ar" ? (p.description_ar || p.description_fr) : p.description_fr;

function renderTabs() {
  tabs.innerHTML =
    '<button type="button" class="' + (activeCategory === "all" ? "active" : "") + '" data-category="all">' + t("all") + '</button>' +
    categories.map(c => '<button type="button" class="' + (c.id === activeCategory ? "active" : "") + '" data-category="' + c.id + '">' +
      esc(language === "ar" ? c.name_ar : c.name_fr) + '</button>').join("");
}

function renderProducts() {
  const term = search.value.trim().toLocaleLowerCase();
  const visible = products.filter(p =>
    (activeCategory === "all" || p.category_id === activeCategory) &&
    [p.name_fr,p.name_ar,p.description_fr,p.description_ar].join(" ").toLocaleLowerCase().includes(term)
  );
  grid.innerHTML = visible.length ? visible.map(p => {
    const desc = productDescription(p);
    return '<article class="product-card">' +
      (p.image_url ? '<img class="product-image" src="' + esc(p.image_url) + '" alt="' + esc(productName(p)) + '" loading="lazy">' :
        '<div class="product-image product-image-placeholder"><span>TME</span></div>') +
      '<div class="product-card-top"><div><h3>' + esc(productName(p)) + '</h3><p>' +
      esc(desc || t("noDescription")) + '</p></div><span class="price">' + money(p.price_da) + '</span></div>' +
      '<div class="product-card-bottom"><small>' + esc(language === "ar" ? p.category.name_ar : p.category.name_fr) +
      '</small><button class="add-btn" data-details="' + p.id + '">' + t("choose") + '</button></div></article>';
  }).join("") : '<div class="empty-state">' + t("none") + '</div>';
}

function openProduct(id) {
  selectedProduct = products.find(p => p.id === id);
  if (!selectedProduct) return;
  $("detailImage").innerHTML = selectedProduct.image_url
    ? '<img src="' + esc(selectedProduct.image_url) + '" alt="' + esc(productName(selectedProduct)) + '">'
    : '<div class="product-image-placeholder detail-placeholder"><span>TME</span></div>';
  $("detailCategory").textContent = language === "ar" ? selectedProduct.category.name_ar : selectedProduct.category.name_fr;
  $("detailName").textContent = productName(selectedProduct);
  $("detailDescription").textContent = productDescription(selectedProduct) || t("noDescription");
  $("detailPrice").textContent = money(selectedProduct.price_da);
  $("detailQuantity").value = 1;
  $("detailNote").value = "";
  $("productDialog").hidden = false;
  document.body.classList.add("dialog-open");
}
function closeDialog(id) {
  $(id).hidden = true;
  if ($("productDialog").hidden && $("cartDialog").hidden) document.body.classList.remove("dialog-open");
}
function addSelectedProduct() {
  if (!selectedProduct) return;
  const qty = Math.max(1, Number($("detailQuantity").value || 1));
  const note = $("detailNote").value.trim();
  const key = selectedProduct.id + "|" + note;
  const existing = cart.find(x => x.key === key);
  if (existing) existing.qty += qty;
  else cart.push({key,id:selectedProduct.id,name:productName(selectedProduct),price:Number(selectedProduct.price_da),qty,note});
  closeDialog("productDialog");
  updateCart();
  $("cartToast").textContent = t("itemAdded");
  $("cartToast").classList.add("show");
  setTimeout(() => $("cartToast").classList.remove("show"), 1800);
}
function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.qty, 0);
  const total = cart.reduce((sum,item) => sum + item.price * item.qty, 0);
  $("cartDock").hidden = count === 0;
  $("cartCount").textContent = count + " " + (count > 1 ? t("many") : t("one"));
  $("cartTotal").textContent = money(total);
  $("cartOpen").textContent = t("cart");
  renderCart();
}
function renderCart() {
  const list = $("cartItems");
  if (!cart.length) {
    list.innerHTML = '<p class="cart-empty">' + t("emptyCart") + '</p>';
  } else {
    list.innerHTML = cart.map(item =>
      '<article class="cart-line"><div class="cart-line-info"><strong>' + esc(item.name) + '</strong>' +
      (item.note ? '<small>' + esc(item.note) + '</small>' : '') +
      '<small>' + money(item.price) + ' × ' + item.qty + '</small></div>' +
      '<div class="cart-line-actions"><button data-qty="-1" data-key="' + esc(item.key) + '" aria-label="Minus">−</button>' +
      '<b>' + item.qty + '</b><button data-qty="1" data-key="' + esc(item.key) + '" aria-label="Plus">+</button>' +
      '<button class="remove-line" data-remove="' + esc(item.key) + '">' + t("remove") + '</button></div></article>'
    ).join("");
  }
  const total = cart.reduce((sum,item) => sum + item.price * item.qty, 0);
  $("cartSubtotal").textContent = money(total);
  $("cartGrandTotal").textContent = money(total);
  $("cartDelivery").textContent = t("deliveryValue");
  $("cartCallSummary").textContent = buildSummary();
  $("cartEmptyHint").hidden = cart.length > 0;
  $("cartConfirm").disabled = cart.length === 0;
}
function buildSummary() {
  const lines = cart.map(item =>
    item.qty + " x " + item.name + " — " + (item.price * item.qty) + " DA" +
    (item.note ? "\n   " + item.note : "")
  );
  const total = cart.reduce((sum,item) => sum + item.price * item.qty, 0);
  return "TACOS MISTER ENERGY\n" + lines.join("\n") +
    "\nTotal des plats : " + total + " DA" +
    "\nLivraison : à convenir avec le livreur.";
}
function openCart() {
  renderCart();
  $("cartDialog").hidden = false;
  document.body.classList.add("dialog-open");
}
async function copySummary() {
  const summary = buildSummary();
  try {
    await navigator.clipboard.writeText(summary);
    $("copyStatus").textContent = t("copied");
  } catch {
    $("cartCallSummary").focus();
    $("cartCallSummary").select();
    $("copyStatus").textContent = t("copy");
  }
}
function applySettings() {
  if (!settings) return;
  const ar = language === "ar";
  const phone = settings.phone || PHONE;
  document.querySelectorAll('a[href^="tel:"]').forEach(a => a.href = "tel:" + phone);
  document.querySelectorAll(".phone-number").forEach(a => a.textContent = phone.replace(/(\d{4})(\d{2})(\d{2})(\d{2})/,"$1 $2 $3 $4") + " ↗");
  const topline = document.querySelector(".topline");
  if (topline) topline.lastElementChild.textContent =
    (ar ? (settings.opening_days_ar || "من السبت إلى الخميس") : (settings.opening_days_fr || "Samedi à jeudi")) +
    " : " + settings.opening_time.slice(0,5) + " – " + settings.closing_time.slice(0,5) +
    " · " + (ar ? "مغلق يوم " + settings.closed_day : "Fermé le " + settings.closed_day);
  const details = document.querySelectorAll(".contact-details b");
  if (details[0]) details[0].textContent = ar ? settings.address_ar : settings.address_fr;
  if (details[1]) details[1].innerHTML = ar
    ? (settings.opening_days_ar + " : " + settings.opening_time.slice(0,5) + " – " + settings.closing_time.slice(0,5) + "<br>الجمعة: مغلق")
    : (settings.opening_days_fr + " : " + settings.opening_time.slice(0,5) + " – " + settings.closing_time.slice(0,5) + "<br>Vendredi : Fermé");
  if (details[2]) details[2].textContent = settings.delivery_available
    ? (ar ? settings.delivery_fee_note_ar : settings.delivery_fee_note_fr)
    : (ar ? "التوصيل غير متاح حالياً" : "Livraison momentanément indisponible");
}
function applyLanguage() {
  const ar = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  $("langSwitch").textContent = ar ? "Français" : "العربية";
  document.querySelectorAll(".main-nav a").forEach((a,i) => a.textContent = t("nav")[i]);
  $(".hero-copy .eyebrow").innerHTML = "<span></span>" + t("heroEyebrow");
  $(".hero-copy h1").innerHTML = t("heroTitle");
  $(".hero-copy>p").textContent = t("heroText");
  $(".primary-btn").innerHTML = t("discover") + " <span>↘</span>";
  $(".text-link").textContent = t("callText");
  $(".hero-note").innerHTML = '<span class="pulse"></span> ' + t("order");
  $(".section-heading .eyebrow").innerHTML = "<span></span>" + t("eyebrow");
  $(".section-heading h2").innerHTML = t("title");
  $(".section-heading p").textContent = t("menuIntro");
  search.placeholder = t("search");
  $(".menu-footnote").textContent = t("note");
  $(".about-copy h2").innerHTML = t("aboutTitle");
  const ps = document.querySelectorAll(".about-copy p");
  ps[0].textContent = t("about1"); ps[1].textContent = t("about2");
  $(".contact-main h2").innerHTML = t("contactTitle");
  $(".contact-main p").textContent = t("contactText");
  document.querySelectorAll(".contact-details small").forEach((x,i) => x.textContent = t("details")[i]);
  const ds = document.querySelectorAll(".contact-details b");
  ds[0].textContent = t("address"); ds[1].innerHTML = t("hours"); ds[2].textContent = t("delivery");
  $(".map-link").textContent = t("map");
  $("detailAdd").textContent = t("add");
  $("detailNoteLabel").textContent = t("customization");
  $("detailNote").placeholder = t("customizationHint");
  $("cartDialogTitle").textContent = t("cartTitle");
  $("cartHelp").textContent = t("callHelp");
  $("cartSubtotalLabel").textContent = t("subtotal");
  $("cartDeliveryLabel").textContent = t("deliveryLabel");
  $("cartGrandLabel").textContent = t("total");
  $("copySummary").textContent = t("copy");
  $("cartConfirm").textContent = t("callNow");
  $("cartClose").textContent = t("close");
  $("detailClose").textContent = t("close");
  applySettings(); renderTabs(); renderProducts(); updateCart();
}
async function loadMenu() {
  grid.innerHTML = '<div class="empty-state">' + t("loading") + '</div>';
  try {
    // Load categories and products separately so the menu does not depend
    // on PostgREST nested-relation naming.
    const [settingsResult, categoriesResult, productsResult] = await Promise.all([
      supabase.from("restaurant_settings").select("*").eq("id", true).maybeSingle(),
      supabase.from("menu_categories")
        .select("id,slug,name_fr,name_ar,sort_order")
        .eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("menu_products")
        .select("id,category_id,name_fr,name_ar,description_fr,description_ar,price_da,image_url,sort_order")
        .eq("is_available", true).order("sort_order", { ascending: true })
    ]);

    if (categoriesResult.error || productsResult.error) {
      throw categoriesResult.error || productsResult.error;
    }

    settings = settingsResult.error ? null : settingsResult.data;
    categories = categoriesResult.data || [];
    const categoryById = new Map(categories.map(category => [category.id, category]));
    products = (productsResult.data || [])
      .filter(product => categoryById.has(product.category_id))
      .map(product => ({ ...product, category: categoryById.get(product.category_id) }));

    if (!categories.length || !products.length) {
      grid.innerHTML = '<div class="empty-state">' + t("none") + '</div>';
      renderTabs();
      return;
    }

    applySettings();
    renderTabs();
    renderProducts();
  } catch (error) {
    console.error("Menu loading failed:", error);
    grid.innerHTML = '<div class="empty-state">Le menu ne peut pas être chargé. Vérifiez votre connexion puis actualisez la page.</div>';
  }
}

tabs.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderTabs(); renderProducts();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-details]");
  if (button) openProduct(button.dataset.details);
});
search.addEventListener("input", renderProducts);
$("detailAdd").addEventListener("click", addSelectedProduct);
$("detailClose").addEventListener("click", () => closeDialog("productDialog"));
$("productDialog").addEventListener("click", event => {
  if (event.target === $("productDialog")) closeDialog("productDialog");
});
$("cartOpen").addEventListener("click", openCart);
$("cartClose").addEventListener("click", () => closeDialog("cartDialog"));
$("cartDialog").addEventListener("click", event => {
  if (event.target === $("cartDialog")) closeDialog("cartDialog");
});
$("cartItems").addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  const quantity = event.target.closest("[data-qty]");
  if (remove) cart = cart.filter(item => item.key !== remove.dataset.remove);
  if (quantity) {
    const item = cart.find(x => x.key === quantity.dataset.key);
    if (item) item.qty += Number(quantity.dataset.qty);
    cart = cart.filter(x => x.qty > 0);
  }
  updateCart();
});
$("copySummary").addEventListener("click", copySummary);
$("cartConfirm").addEventListener("click", () => {
  if (!cart.length) return;
  window.location.href = "tel:" + ((settings && settings.phone) || PHONE);
});
$("langSwitch").addEventListener("click", () => {
  language = language === "fr" ? "ar" : "fr";
  applyLanguage();
});
$("mobileMenu").addEventListener("click", () => $(".main-nav").classList.toggle("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeDialog("productDialog"); closeDialog("cartDialog");
  }
});
$("year").textContent = new Date().getFullYear();
applyLanguage();
loadMenu();
