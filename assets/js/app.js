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
    fact1a: "2 days", fact1b: "Friday – Saturday, camping from Friday 12:00 to Sunday 12:00 (€4 on site)",
    fact2a: "2 stages", fact2b: "main stage with 15 bands + GARÁŽ for up-and-coming bands",
    fact3a: "~2,000 people", fact3b: "small on purpose, no crushing crowds",
    fact4a: "100 % SK/CZ", fact4b: "punk rock, hardcore, ska-punk, street punk",
    val1: "Built by people from the community, not an agency.",
    val2t: "Room for new bands", val2: "Up-and-coming bands play the same festival as the known names.",
    val3t: "Fair price", val3: "An affordable ticket – or free entry for volunteering.",
    val4t: "Nature", val4: "Reusable cups, waste sorting, and we clean up after ourselves.",
    val5t: "For the shelter", val5: "The festival’s profit goes to an animal shelter.",
    val6t: "Respect", val6: "We\u2019re all in this together. Treat others fairly \u2013 and if anything\u2019s up, our team at the info stand will help.",
    progKicker: "// line-up", progTitle: "Two stages, one crew",
    stage1tag: "15 bands", stage1t: "Main stage",
    stage1: "Slovak and Czech punk bands, headlined by Davová psychóza and The Fialky. Friday starts later, Saturday is packed.",
    stage2tag: "open call · ~5 bands a day",
    stage2: "A stage for new and local bands picked through an open call. Late-night punk/ska DJ set.",
    stage3tag: "all day", stage3t: "DIY zone",
    stage3: "Screen-print punk patches on scraps of recycled fabric on the spot, a vinyl and fanzine swap, and the shelter’s stand.",
    lineupTitle: "Main stage line-up",
    lineupSub: "The exact timetable will be published in June 2027.",
    ocTitle: "Got a band and want to play?",
    ocLead: "We give undiscovered talent a chance.",
    ocText: "The open call for the GARÁŽ stage runs throughout the whole campaign. You play without a fee, but you get:",
    oc1: "a slot at a festival in front of hundreds of people", oc2: "food and drinks", oc3: "entry and a spot in the camp", oc4: "promotion on the festival’s social media",
    ocSend: "Send us your music (a link, a few words about the band, where you’re from):",
    tixKicker: "// tickets", tixTitle: "Early bird on sale now",
    tixNote: "The sooner, the cheaper. Right now only the early bird pass is on sale; prices of the next waves will be announced when they start. Prices include VAT.",
    t2day: "2-day pass", t2daySub: "Friday + Saturday",
    tierNext: "1st and 2nd presale wave", soon: "coming soon", soonCap: "Soon", soonSale: "From 1 Apr 2027",
    t1dayText: "Day tickets will be added from the 1st presale wave (1 Apr 2027).",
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
    shLead: "The festival’s profit (income minus costs) goes to the Žilina animal shelter (Žilinský útulok). Charity isn’t an add-on – it’s part of who we are.",
    sh1: "the shelter’s own stand at the festival – adoptions and info", sh2: "pet food collection – bring a pack and you help", sh3: "after the festival we’ll publish the accounts and where every euro went",
    shSoon: "We’ll announce the specific shelter soon.",
    plKicker: "// location & travel", plTitle: "By the river, under the rocks", plMap: "Open a larger map ↗",
    plCarT: "By car", plCar: "from Žilina towards Rajec (road 64). Parking right opposite the campsite.",
    plCampT: "Camping", plCamp: "open from Friday 12:00 to Sunday 12:00. Not included in the ticket – if you camp, you pay the campsite €4 on site for the whole festival. Showers and toilets, two tent zones in the quieter parts of the site.",
    plSiteT: "On site", plSite: "two stages, 8 food trucks incl. vegan food, a bar with reusable cups, cashless payments, free drinking water, shade, info stand, paramedics, security and an awareness team.",
    faqTitle: "FAQ",
    q1: "Is camping included in the ticket?", a1: "No. Not everyone stays overnight, so only those who camp pay: €4 for the whole festival, directly to the campsite on site. The camp is open from Friday 12:00 to Sunday 12:00.",
    q2: "When will you publish the timetable?", a2: "The main stage line-up is complete from the start of ticket sales. GARÁŽ bands are added step by step from the open call and the exact timetable will be published in June 2027. We only announce bands we’ve actually signed.",
    q3: "Can I pay by card?", a3: "Yes, both the bar and the food trucks are cashless. Drinks come in reusable cups.",
    q4: "How does the volunteer ticket work?", a4: "Sign up, pick an area and work the agreed shifts. In return you get festival entry and food during your shift. Applications are open until 1 July 2027.",
    q5: "Where does the profit go?", a5: "To the Žilina animal shelter. After the festival we’ll publish the accounts and the amount the shelter received.",
    q6: "What if I don’t feel safe?", a6: "There’s a visible awareness team, security and paramedics at the festival. Racism, sexism and homophobia have no place here – find us at the info stand.",
    q7: "What if there’s a storm or a heatwave?", a7: "We follow SHMÚ weather warnings, structures are certified and anchored, and we have an evacuation plan. In the heat there’s free drinking water, shade and paramedics, and part of the programme can move to the evening. We post live updates on social media.",
    ftContact: "Contact", ftFollow: "Follow us", ftWhen: "When & where", ftWhenTxt: "6–7 Aug 2027 · Autocamp Slnečné skaly, Rajecké Teplice",
    ftDemo: "This is a demo version of the site. Ticket purchase and forms are not real – nothing is charged or sent.",
    co1T: "Pick your tickets",
    total: "Total", next: "Continue", back: "Back", toPay: "To payment",
    co2T: "Your details", emailHint: "This is where your tickets would go.", terms: "I agree to the festival terms",
    co3T: "Payment", demoPay: "DEMO – nothing will be charged. In the real version payment goes through TooToot. The card details are made up and are not sent anywhere.",
    cardNo: "Card number", cardExp: "Expiry", pay: "Pay",
    co4T: "Done – see you by the river!", order: "Order", tkDemo: "SAMPLE TICKET – NOT VALID FOR ENTRY",
    luFri: "Friday 6 Aug",
    luSat: "Saturday 7 Aug",
    luMore: "+ one more band soon",
    luNote: "Bands for the GARÁŽ stage are added step by step during the campaign from the open call.",
    ocFormT: "Band application",
    ocBand: "Band name",
    ocCity: "Where you’re from",
    ocLink: "Link to your music (Bandcamp, YouTube, Spotify…)",
    ocAbout: "A few words about the band",
    ocSendBtn: "Send application",
    ocOkT: "Got it!",
    ocOk: "In the real version we’d get back to you by e-mail. This is only a preview – nothing was sent.",
    ocMail: "Prefer e-mail?",
    campT: "Camping is not included in the ticket.",
    campTxt: "If you camp, you pay the campsite €4 on site for the whole festival.",
    tierEarly: "Early bird until 31 Mar",
    tierGate: "At the gate",
    tierGateTxt: "remaining tickets",
    merchT: "Limited merch",
    merchTxt: "Only 300 printed T-shirts for €25. When they’re gone, they’re gone. You can print your own patch in the DIY zone – for free.",
    tixTT: "Tickets are sold online via TooToot; the remaining ones will be available on site.",
    plDist: "about 10 km from Žilina",
    plTrainT: "By train or bus",
    plTrain: "Both trains and buses run from Žilina to Rajecké Teplice. We recommend them – no driving after the festival.",
    cocKicker: "// code of conduct",
    cocTitle: "A few crew rules",
    coc1t: "Respect.",
    coc1: "We’re all in this together. Respect others and they’ll respect you.",
    coc3t: "You’re not alone.",
    coc3: "If you don’t feel safe or see a problem, go to the awareness team or the info stand.",
    coc4t: "Look after yourself.",
    coc4: "Drink water (it’s free), get out of the sun and follow security and paramedics.",
    coc5t: "Clean up after yourself.",
    coc5: "Reusable cups, sorted waste – we leave the riverside the way we found it.",
    q8: "Can I come for just one day?",
    a8: "Yes. Day tickets will be added from the 1st presale wave (1 Apr 2027).",
    q9: "Can my band play on the GARÁŽ stage?",
    a9: "Yes. The open call runs throughout the whole campaign – fill in the application in the bands section.",
    ftCoc: "Code of conduct",
    coCamp: "Camping (€4) is paid on site, it’s not included.",
    volDeadline: "Applications open until", volDeadlineDate: "1 July 2027",
    shLink: "More about the shelter ↗",
    tkMail: "In the real version the ticket would also arrive by e-mail.", print: "Print", close: "Close"
  };
  var MSG = {
    sk: {
      errQty: "Vyber aspoň jeden lístok.", errName: "Napíš meno.", errEmail: "Skontroluj e-mail.", errTerms: "Potvrď súhlas s podmienkami.",
      errAdult: "Dobrovoľníci musia mať aspoň 18 rokov.", errBand: "Napíš názov kapely.", errLink: "Pridaj odkaz na vašu hudbu.", paying: "Spracúvam…",
      pass2: "Permanentka 2 dni (early bird)"
    },
    en: {
      errQty: "Pick at least one ticket.", errName: "Enter your name.", errEmail: "Check your e-mail.", errTerms: "Please accept the terms.",
      errAdult: "Volunteers must be at least 18.", errBand: "Enter the band name.", errLink: "Add a link to your music.", paying: "Processing…",
      pass2: "2-day pass (early bird)"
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
  // Only early bird is on sale for now; later waves are not announced yet.
  var PRICE_PASS2 = 29;
  function updatePrices() {
    document.querySelectorAll(".js-p2").forEach(function (e) { e.textContent = PRICE_PASS2; });
    renderTotal();
  }

  /* ---------- checkout ---------- */
  var modal = document.getElementById("checkout");
  var qty = { pass2: 0 };
  var buyer = { name: "", email: "" };
  var lastOrder = null;
  var lastFocus = null;

  function total() { return qty.pass2 * PRICE_PASS2; }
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
    qty = { pass2: preset === "pass2" ? 1 : 0 };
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
    var li = document.createElement("li");
    li.textContent = lastOrder.qty.pass2 + "× " + t("pass2");
    ul.appendChild(li);
    var payload = "PROTIPRUDU2027|DEMO|" + lastOrder.no + "|EB" + lastOrder.qty.pass2;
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

  /* ---------- open call form (demo) ---------- */
  var of = document.getElementById("ocForm");
  of.addEventListener("submit", function (e) {
    e.preventDefault();
    var band = of.elements.band.value.trim(), link = of.elements.link.value.trim(), email = of.elements.email.value.trim();
    if (!band) return showErr("ocErr", t("errBand"));
    if (!/^https?:\/\/\S+\.\S+/.test(link)) return showErr("ocErr", t("errLink"));
    if (!EMAIL_RE.test(email)) return showErr("ocErr", t("errEmail"));
    hideErr("ocErr");
    of.reset();
    document.getElementById("ocOk").hidden = false;
  });

  applyLang(lang);
})();
