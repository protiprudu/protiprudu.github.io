/* Proti prúdu – Punk Festival 2027 · demo landing */
(function () {
  "use strict";

  /* ---------- i18n ---------- */
  // Slovak texts live in the HTML; English is here.
  var EN = {
    demoBar: "DEMO version of the site – ticket purchase is only a preview, nothing is charged.",
    navAbout: "Festival", navProgram: "Line-up", navTickets: "Tickets", navVolunteers: "Volunteers", navShelter: "Shelter", navPlace: "Location",
    ctaTickets: "Tickets", ctaBuy: "Buy a ticket", ctaBand: "Got a band?",
    heroTitle: "Kicking off year one!",
    heroLead: "Two days under the stars, a fair deal and honest non-commercial punk.",
    heroDate: "6–7 August",
    cdDays: "days", cdHours: "hrs", cdMin: "min", cdSec: "sec",
    aboutKicker: "// about", aboutTitle: "Swimming against the current",
    aboutP1: "Proti prúdu (“Against the Current”) is a two-day open-air punk festival with camping, in nature by the river, just outside Žilina.",
    aboutP2: "We don’t want to compete with big festivals on star names. We want a smaller, fair, community festival where you’re not a customer but part of the crew. Only the Slovak and Czech scene plays here – known names and bands nobody has discovered yet.",
    fact1a: "2 days", fact1b: "Friday – Saturday, camping from Friday 12:00 to Sunday 12:00",
    fact2a: "2 stages", fact2b: "main stage + GARÁŽ for up-and-coming bands",
    fact3a: "~2,000 people", fact3b: "small on purpose, no crushing crowds",
    fact4a: "100 % SK/CZ", fact4b: "punk rock, hardcore, ska-punk, street punk",
    val1: "Built by people from the community, not an agency.",
    val2t: "Room for new bands", val2: "Up-and-coming bands play the same festival as the known names.",
    val3t: "Fair price", val3: "An affordable ticket – or free entry for volunteering.",
    val4t: "Nature", val4: "Reusable cups, waste sorting, and we clean up after ourselves.",
    val5t: "For the shelter", val5: "The festival’s profit goes to an animal shelter.",
    val6t: "Respect", val6: "We\u2019re all in this together. Treat others fairly \u2013 and if anything\u2019s up, our team at the info stand will help.",
    progKicker: "// line-up", progTitle: "Two stages, one crew",
    stage1tag: "5–6 bands a day", stage1t: "Main stage",
    stage1: "Slovak and Czech punk bands. In year one, smaller and mid-sized names – exactly the ones you want to see up close.",
    stage2tag: "open call · ~5 bands a day",
    stage2: "A stage for new and local bands picked through an open call. Late-night punk/ska DJ set.",
    stage3tag: "all day", stage3t: "DIY zone",
    stage3: "Screen-print shirts and patches on the spot, a vinyl and fanzine swap, and the shelter’s stand.",
    lineupTitle: "Line-up coming soon",
    lineupSub: "It’ll be worth it. We only announce bands we’ve actually signed.",
    ocTitle: "Got a band and want to play?",
    ocLead: "We give undiscovered talent a chance.",
    ocText: "Year one belongs to those who deserve to be heard. On the GARÁŽ stage you play without a fee, but you get:",
    oc1: "a slot at a festival in front of hundreds of people", oc2: "food and drinks", oc3: "entry and a spot in the camp", oc4: "promotion on the festival’s social media",
    ocSend: "Send us your music (a link, a few words about the band, where you’re from):",
    tixKicker: "// tickets", tixTitle: "Tickets on sale now",
    tixNote: "The sooner, the cheaper. Camping is included in the 2-day pass. Prices include VAT.",
    t2day: "2-day pass", t2daySub: "Friday + Saturday, camping included",
    tierEarly: "Early bird (until 31 Mar)", tierPre: "Presale", tierGate: "At the gate",
    buy: "Buy",
    t1day: "Day ticket", t1daySub: "Friday or Saturday",
    tVol: "Volunteer", tVolSub: "for working shifts", free: "€0",
    tVolText: "You can buy a ticket. Or you can earn it.", tVolBtn: "I want to help",
    volKicker: "// volunteers", volTitle: "Earn your ticket",
    volLead: "People make the festival. We’re looking for 60–80 volunteers who get festival entry for working shifts.",
    vol1: "cleaning the site and the camp", vol2: "wristbands and ticket checks", vol3: "parking", vol4: "build-up and teardown", vol5: "info stand and waste sorting",
    volRules: "You’ll get a clear shift schedule and food during your shift. Exact rules (hours per ticket) will be sent to everyone who signs up.",
    volFormT: "Sign up", fName: "Full name", volPick: "What would you like to do?",
    vol1s: "Cleaning", vol2s: "Entrance & wristbands", vol3s: "Parking", vol4s: "Build-up / teardown", vol5s: "Info stand",
    volAdult: "I am at least 18 years old", volSend: "Send application",
    demoForm: "DEMO – the application is not sent anywhere.",
    volOkT: "You’re in!", volOk: "In the real version you’d now get an e-mail with the shift schedule. This is only a preview – nothing was sent.",
    shKicker: "// a punk with a good heart", shTitle: "Profit goes to the shelter",
    shLead: "The festival’s profit (income minus costs) goes to a shelter for abandoned animals. Charity isn’t an add-on – it’s part of who we are.",
    sh1: "the shelter’s own stand at the festival – adoptions and info", sh2: "pet food collection – bring a pack and you help", sh3: "after the festival we’ll publish where every euro went",
    shSoon: "We’ll announce the specific shelter soon.",
    plKicker: "// location & travel", plTitle: "By the river, under the rocks", plMap: "Open a larger map ↗",
    plCarT: "By car", plCar: "about 10 km from Žilina towards Rajec (road 64). Parking at the entrance.",
    plBusT: "By public transport", plBus: "bus from Žilina towards Rajecké Teplice / Rajec; the Poluvsie stop is a few minutes’ walk from the camp.",
    plCampT: "Camping", plCamp: "open from Friday 12:00 to Sunday 12:00, showers and toilets, two tent zones in the quieter parts of the site.",
    plSiteT: "On site", plSite: "two stages, food trucks incl. vegan food, a bar that takes cards, info stand and first aid.",
    faqTitle: "FAQ",
    q1: "Is camping included in the ticket?", a1: "Yes. Camping is included in the 2-day pass. The camp is open from Friday 12:00 to Sunday 12:00.",
    q2: "When will you announce the bands?", a2: "We’ll announce the first bands in spring 2027. We only announce bands we’ve signed – no empty promises.",
    q3: "Can I pay by card?", a3: "Yes, the bar is cashless. Drinks come in reusable cups.",
    q4: "How does the volunteer ticket work?", a4: "Sign up, pick an area and work the agreed shifts. In return you get festival entry and food during your shift.",
    q5: "Where does the profit go?", a5: "To an animal shelter. After the festival we’ll publish how much money went where.",
    q6: "What if I don’t feel safe?", a6: "There’s a visible awareness team at the festival. Zero tolerance for racism, sexism and homophobia – find us at the info stand.",
    q7: "What if there’s a storm?", a7: "We have a weather emergency plan, certified structures and evacuation routes. During the festival we’ll post live updates on social media.",
    ftContact: "Contact", ftWhen: "When & where", ftWhenTxt: "6–7 Aug 2027 · Camping Slnečné skaly, Rajecké Teplice",
    ftDemo: "This is a demo version of the site. Ticket purchase and forms are not real – nothing is charged or sent.",
    co1T: "Pick your tickets", t1dayFri: "Day ticket – Friday", t1daySat: "Day ticket – Saturday",
    total: "Total", next: "Continue", back: "Back", toPay: "To payment",
    co2T: "Your details", emailHint: "This is where your tickets would go.", terms: "I agree to the festival terms",
    co3T: "Payment", demoPay: "DEMO – nothing will be charged. The card details are made up and are not sent anywhere.",
    cardNo: "Card number", cardExp: "Expiry", pay: "Pay",
    co4T: "Done – see you by the river!", order: "Order", tkDemo: "SAMPLE TICKET – NOT VALID FOR ENTRY",
    tkMail: "In the real version the ticket would also arrive by e-mail.", print: "Print", close: "Close"
  };
  var MSG = {
    sk: {
      errQty: "Vyber aspoň jeden lístok.", errName: "Napíš meno.", errEmail: "Skontroluj e-mail.", errTerms: "Potvrď súhlas s podmienkami.",
      errAdult: "Dobrovoľníci musia mať aspoň 18 rokov.", paying: "Spracúvam…",
      pass2: "Permanentka 2 dni + kemp", dayFri: "Jednodňová – piatok", daySat: "Jednodňová – sobota",
      phaseEarly: "Early bird do 31. 3.", phasePre: "Predpredaj", phaseGate: "Na mieste", close: "Zavrieť", started: "Festival práve beží!"
    },
    en: {
      errQty: "Pick at least one ticket.", errName: "Enter your name.", errEmail: "Check your e-mail.", errTerms: "Please accept the terms.",
      errAdult: "Volunteers must be at least 18.", paying: "Processing…",
      pass2: "2-day pass + camping", dayFri: "Day ticket – Friday", daySat: "Day ticket – Saturday",
      phaseEarly: "Early bird until 31 Mar", phasePre: "Presale", phaseGate: "At the gate", close: "Close", started: "The festival is on!"
    }
  };

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var SK = {};
  nodes.forEach(function (n) { var k = n.getAttribute("data-i18n"); if (!(k in SK)) SK[k] = n.textContent; });

  var lang = store.get("pp-lang");
  if (lang !== "sk" && lang !== "en") {
    var nl = (navigator.language || "sk").toLowerCase();
    lang = (nl.indexOf("sk") === 0 || nl.indexOf("cs") === 0) ? "sk" : "en";
  }
  function t(k) { return MSG[lang][k]; }

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      var v = l === "en" ? EN[k] : SK[k];
      if (v != null) n.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    document.title = l === "en"
      ? "Proti prúdu – Punk Festival · 6–7 Aug 2027 · Rajecké Teplice"
      : "Proti prúdu – Punk Festival · 6.–7. 8. 2027 · Rajecké Teplice";
    updatePrices();
    if (lastOrder) renderTicket();
    tick();
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { var l = b.getAttribute("data-lang"); store.set("pp-lang", l); applyLang(l); });
  });

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector(".nav__burger");
  var links = document.getElementById("navLinks");
  var nav = document.querySelector(".nav");
  function setNavH() { document.documentElement.style.setProperty("--navh", nav.getBoundingClientRect().bottom + "px"); }
  burger.addEventListener("click", function () {
    setNavH();
    var open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- countdown ---------- */
  var START = new Date("2027-08-06T12:00:00+02:00").getTime();
  var cd = { d: document.getElementById("cdD"), h: document.getElementById("cdH"), m: document.getElementById("cdM"), s: document.getElementById("cdS") };
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var diff = Math.max(0, START - Date.now());
    var s = Math.floor(diff / 1000);
    cd.d.textContent = Math.floor(s / 86400);
    cd.h.textContent = pad(Math.floor(s / 3600) % 24);
    cd.m.textContent = pad(Math.floor(s / 60) % 60);
    cd.s.textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- prices ---------- */
  var EARLY_END = new Date("2027-04-01T00:00:00+02:00").getTime();
  var PRICES = { early: { pass2: 29, day: 22 }, pre: { pass2: 35, day: 22 }, gate: { pass2: 42, day: 26 } };
  function phase() {
    var now = Date.now();
    if (now < EARLY_END) return "early";
    if (now < START) return "pre";
    return "gate";
  }
  function price(type) { var p = PRICES[phase()]; return type === "pass2" ? p.pass2 : p.day; }

  function updatePrices() {
    var ph = phase();
    document.getElementById("price2").textContent = price("pass2");
    document.getElementById("price1").textContent = price("day");
    document.querySelectorAll(".js-p2").forEach(function (e) { e.textContent = price("pass2"); });
    document.querySelectorAll(".js-p1").forEach(function (e) { e.textContent = price("day"); });
    var badge = document.getElementById("phaseBadge");
    badge.textContent = t(ph === "early" ? "phaseEarly" : ph === "pre" ? "phasePre" : "phaseGate");
    var order = ["early", "pre", "gate"];
    document.querySelectorAll(".tiers").forEach(function (ul) {
      var items = ul.querySelectorAll("li");
      var hasCurrent = Array.prototype.some.call(items, function (li) { return li.getAttribute("data-tier") === ph; });
      var current = hasCurrent ? ph : "pre";
      items.forEach(function (li) {
        var tier = li.getAttribute("data-tier");
        li.classList.toggle("is-now", tier === current);
        li.classList.toggle("is-past", order.indexOf(tier) < order.indexOf(current));
      });
    });
    renderTotal();
  }

  /* ---------- checkout ---------- */
  var modal = document.getElementById("checkout");
  var qty = { pass2: 0, dayFri: 0, daySat: 0 };
  var buyer = { name: "", email: "" };
  var lastOrder = null;
  var lastFocus = null;

  function total() { return qty.pass2 * price("pass2") + (qty.dayFri + qty.daySat) * price("day"); }
  function renderTotal() {
    document.querySelectorAll(".js-total").forEach(function (e) { e.textContent = total(); });
    document.querySelectorAll("[data-qty]").forEach(function (q) { q.querySelector("output").textContent = qty[q.getAttribute("data-qty")]; });
  }

  function showStep(n) {
    modal.querySelectorAll(".step").forEach(function (s) { s.hidden = s.getAttribute("data-step") !== String(n); });
    modal.querySelectorAll(".steps li").forEach(function (li, i) {
      li.classList.toggle("is-on", i + 1 === n);
      li.classList.toggle("is-done", i + 1 < n);
    });
    modal.querySelector(".modal__box").scrollTop = 0;
    var first = modal.querySelector('.step[data-step="' + n + '"] input, .step[data-step="' + n + '"] button');
    if (first) first.focus({ preventScroll: true });
  }

  function openCheckout(preset) {
    lastFocus = document.activeElement;
    qty = { pass2: 0, dayFri: 0, daySat: 0 };
    if (preset === "pass2") qty.pass2 = 1;
    if (preset === "day1") qty.dayFri = 1;
    lastOrder = null;
    document.getElementById("buyerForm").reset();
    hideErr("err1"); hideErr("err2");
    renderTotal();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    showStep(1);
  }
  function closeCheckout() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-buy]").forEach(function (b) {
    b.addEventListener("click", function () { openCheckout(b.getAttribute("data-buy")); });
  });
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeCheckout();
    var nx = e.target.closest("[data-next]");
    if (nx) {
      var to = Number(nx.getAttribute("data-next"));
      if (to === 2 && total() === 0) { showErr("err1", t("errQty")); return; }
      hideErr("err1");
      showStep(to);
    }
    var qb = e.target.closest(".qty button");
    if (qb) {
      var key = qb.parentNode.getAttribute("data-qty");
      qty[key] = Math.min(10, Math.max(0, qty[key] + Number(qb.getAttribute("data-d"))));
      renderTotal();
      if (total() > 0) hideErr("err1");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeCheckout();
    if (e.key === "Tab") { // keep focus inside dialog
      var f = Array.prototype.filter.call(modal.querySelectorAll("button, input, a[href]"), function (el) { return el.offsetParent !== null && !el.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function showErr(id, msg) { var el = document.getElementById(id); el.textContent = msg; el.hidden = false; }
  function hideErr(id) { document.getElementById(id).hidden = true; }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  document.getElementById("buyerForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
    if (!name) return showErr("err2", t("errName"));
    if (!EMAIL_RE.test(email)) return showErr("err2", t("errEmail"));
    if (!f.elements.terms.checked) return showErr("err2", t("errTerms"));
    hideErr("err2");
    buyer = { name: name, email: email };
    showStep(3);
  });

  var payBtn = document.getElementById("payBtn");
  var payLabel = payBtn.querySelector(".pay-label");
  var payLoading = payBtn.querySelector(".pay-loading");
  payBtn.addEventListener("click", function () {
    payBtn.disabled = true;
    payLabel.hidden = true;
    payLoading.hidden = false;
    payLoading.querySelector(".js-paying").textContent = t("paying");
    setTimeout(function () {
      payBtn.disabled = false;
      payLabel.hidden = false;
      payLoading.hidden = true;
      renderTotal();
      var rnd = new Uint32Array(1);
      (window.crypto || window.msCrypto).getRandomValues(rnd);
      lastOrder = { no: "PP27-" + String(rnd[0] % 1000000).padStart(6, "0"), qty: Object.assign({}, qty), name: buyer.name };
      renderTicket();
      showStep(4);
    }, 1600);
  });

  function renderTicket() {
    document.getElementById("orderNo").textContent = lastOrder.no;
    document.getElementById("tkName").textContent = lastOrder.name;
    var ul = document.getElementById("tkItems");
    ul.innerHTML = "";
    ["pass2", "dayFri", "daySat"].forEach(function (k) {
      if (lastOrder.qty[k] > 0) {
        var li = document.createElement("li");
        li.textContent = lastOrder.qty[k] + "× " + t(k);
        ul.appendChild(li);
      }
    });
    var payload = "PROTIPRUDU2027|DEMO|" + lastOrder.no + "|P" + lastOrder.qty.pass2 + "F" + lastOrder.qty.dayFri + "S" + lastOrder.qty.daySat;
    var qr = qrcode(0, "M");
    qr.addData(payload);
    qr.make();
    document.getElementById("tkQr").innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }
  document.getElementById("printBtn").addEventListener("click", function () { window.print(); });

  /* ---------- volunteer form (demo) ---------- */
  var vf = document.getElementById("volForm");
  vf.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = vf.elements.name.value.trim(), email = vf.elements.email.value.trim();
    if (!name) return showErr("volErr", t("errName"));
    if (!EMAIL_RE.test(email)) return showErr("volErr", t("errEmail"));
    if (!vf.elements.adult.checked) return showErr("volErr", t("errAdult"));
    hideErr("volErr");
    vf.reset();
    document.getElementById("volOk").hidden = false;
  });

  applyLang(lang);
})();
