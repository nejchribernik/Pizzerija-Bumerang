// Pizzeria Bumerang – skupni JavaScript za vse strani
// 1) delovni čas danes, 2) naročilo (meni.html), 3) obrazec (kontakt.html),
// 4) zid pizz (index.html), 5) animacije ob drsenju
(function () {
  "use strict";

  /* ---------- 1. Delovni čas ---------- */
  // ključ = dan v tednu (0 = nedelja), vrednost = [odpre, zapre] v urah ali null
  var URNIK = { 0: null, 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 22], 6: [12, 22] };
  var DNEVI = ["nedeljo", "ponedeljek", "torek", "sredo", "četrtek", "petek", "soboto"];

  var zdaj = new Date();
  var dan = zdaj.getDay();
  var ura = zdaj.getHours() + zdaj.getMinutes() / 60;

  function naslednjeOdprtje() {
    for (var i = 1; i <= 7; i++) {
      var d = (dan + i) % 7;
      if (URNIK[d]) return (i === 1 ? "jutri" : "v " + DNEVI[d]) + " ob " + URNIK[d][0] + ".00";
    }
  }

  var danes = URNIK[dan];
  var odprto = !!danes && ura >= danes[0] && ura < danes[1];
  var besedilo;
  if (odprto) besedilo = "Danes odprto do " + danes[1] + ".00";
  else if (danes && ura < danes[0]) besedilo = "Danes odpremo ob " + danes[0] + ".00";
  else besedilo = "Zaprto · odpremo " + naslednjeOdprtje();

  document.querySelectorAll("[data-stanje]").forEach(function (el) {
    el.textContent = besedilo + " · Robindvor 103, Dravograd";
    el.setAttribute("data-odprto", odprto);
  });
  document.querySelectorAll("[data-stanje-kratko]").forEach(function (el) { el.textContent = besedilo; });
  document.querySelectorAll('[data-urnik] tr[data-dan="' + dan + '"]').forEach(function (tr) {
    tr.classList.add("danes");
  });

  /* ---------- 2. Naročilo ---------- */
  var KLJUC = "bumerang-narocilo";
  function preberi() {
    try { return JSON.parse(localStorage.getItem(KLJUC)) || []; } catch (e) { return []; }
  }
  function shrani() {
    try { localStorage.setItem(KLJUC, JSON.stringify(narocilo)); } catch (e) {}
  }
  function evri(x) { return x.toFixed(2).replace(".", ",") + " €"; }
  function skupaj() { return narocilo.reduce(function (s, i) { return s + i.cena * i.kolicina; }, 0); }
  function kosov() { return narocilo.reduce(function (s, i) { return s + i.kolicina; }, 0); }

  var narocilo = preberi();
  var listek = document.querySelector("[data-listek]");

  function osvezi() {
    var n = kosov();
    document.querySelectorAll("[data-stevec]").forEach(function (el) {
      el.textContent = n;
      el.dataset.prazno = n === 0 ? "true" : "false";
    });
    document.querySelectorAll("[data-skupaj]").forEach(function (el) { el.textContent = evri(skupaj()); });
    document.querySelectorAll("[data-kosov]").forEach(function (el) { el.textContent = n; });
    var vrstica = document.querySelector("[data-trak]");
    if (vrstica) vrstica.classList.toggle("vidno", n > 0);
    var naprej = document.querySelector("[data-naprej]");
    if (naprej) naprej.setAttribute("aria-disabled", n === 0 ? "true" : "false");

    if (!listek) return;
    listek.innerHTML = "";
    if (n === 0) {
      listek.innerHTML = '<li class="listek-prazen">Še nič. Klikni ceno na jedilnem listu.</li>';
      return;
    }
    narocilo.forEach(function (i, idx) {
      var li = document.createElement("li");
      li.innerHTML =
        '<span class="kolicina">' +
          '<button type="button" data-idx="' + idx + '" data-d="-1" aria-label="Odstrani en kos">−</button>' +
          i.kolicina +
          '<button type="button" data-idx="' + idx + '" data-d="1" aria-label="Dodaj en kos">+</button>' +
        "</span>" +
        "<span></span>" +
        '<span class="znesek">' + evri(i.cena * i.kolicina) + "</span>";
      li.children[1].textContent = i.ime;
      listek.appendChild(li);
    });
  }

  document.querySelectorAll(".cena-gumb").forEach(function (gumb) {
    gumb.addEventListener("click", function () {
      var ime = gumb.dataset.ime;
      var obstaja = narocilo.find(function (i) { return i.ime === ime; });
      if (obstaja) obstaja.kolicina++;
      else narocilo.push({ ime: ime, cena: parseFloat(gumb.dataset.cena), kolicina: 1 });
      shrani();
      osvezi();
      gumb.classList.add("dodano");
      setTimeout(function () { gumb.classList.remove("dodano"); }, 600);
    });
  });

  if (listek) {
    listek.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var i = narocilo[+b.dataset.idx];
      i.kolicina += +b.dataset.d;
      if (i.kolicina <= 0) narocilo.splice(+b.dataset.idx, 1);
      shrani();
      osvezi();
    });
  }

  // Gumbi »Rezerviraj« odprejo obrazec z izbrano rezervacijo
  document.querySelectorAll("[data-vrsta-povezava]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { sessionStorage.setItem("bumerang-vrsta", a.dataset.vrstaPovezava); } catch (e) {}
      // če smo že na kontaktni strani, samo preklopimo zavihek
      var r = document.querySelector('input[name="vrsta"][value="' + a.dataset.vrstaPovezava + '"]');
      if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    });
  });
  document.querySelectorAll("[data-naprej], [data-trak]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { sessionStorage.setItem("bumerang-vrsta", "narocilo"); } catch (e) {}
    });
  });

  /* ---------- 3. Obrazec ---------- */
  var obrazec = document.querySelector("[data-obrazec]");
  if (obrazec) {
    var sporocilo = obrazec.querySelector("[data-sporocilo]");
    var oznaka = obrazec.querySelector("[data-oznaka-sporocila]");
    var potrditev = obrazec.querySelector("[data-potrditev]");

    function besediloNarocila() {
      return narocilo.map(function (i) { return i.kolicina + " × " + i.ime; }).join("\n") +
        "\n\nSkupaj: " + evri(skupaj()).replace(" ", " ") + "\n";
    }

    function nastaviVrsto(vrsta) {
      obrazec.querySelectorAll("[data-za]").forEach(function (el) {
        el.classList.toggle("vidno", el.dataset.za === vrsta);
      });
      var nap = { rezervacija: "Opomba (npr. otroški stol, praznovanje)", narocilo: "Naročilo in naslov za dostavo", vprasanje: "Vprašanje" };
      oznaka.textContent = nap[vrsta];
      if (vrsta === "narocilo" && narocilo.length && !sporocilo.value) sporocilo.value = besediloNarocila();
    }

    var zacetna = "rezervacija";
    try { zacetna = sessionStorage.getItem("bumerang-vrsta") || (narocilo.length ? "narocilo" : "rezervacija"); } catch (e) {}
    var radio = obrazec.querySelector('input[name="vrsta"][value="' + zacetna + '"]');
    if (radio) radio.checked = true;
    nastaviVrsto(zacetna);

    obrazec.addEventListener("change", function (e) {
      if (e.target.name === "vrsta") nastaviVrsto(e.target.value);
    });

    var datum = obrazec.querySelector("#datum");
    if (datum) datum.min = zdaj.toISOString().slice(0, 10);

    obrazec.addEventListener("submit", function (e) {
      e.preventDefault(); // stran nima strežnika – sporočilo samo potrdimo
      var ime = obrazec.querySelector("#ime");
      var tel = obrazec.querySelector("#telefon");
      if (!ime.value.trim() || !tel.value.trim()) {
        potrditev.innerHTML = "<strong>Manjka ime ali telefon.</strong>Brez telefona te ne moremo poklicati nazaj.";
        potrditev.classList.add("vidno");
        (ime.value.trim() ? tel : ime).focus();
        return;
      }
      var vrsta = obrazec.querySelector('input[name="vrsta"]:checked').value;
      var odg = {
        rezervacija: "Rezervacija je zabeležena. Pokličemo te za potrditev.",
        narocilo: "Naročilo je zabeleženo. Pokličemo te, ko bo pripravljeno.",
        vprasanje: "Vprašanje je zabeleženo. Odgovorimo v najkrajšem času."
      };
      potrditev.innerHTML = "<strong>Hvala, " + ime.value.trim().split(" ")[0].replace(/[<>&"]/g, "") + ".</strong>" + odg[vrsta];
      potrditev.classList.add("vidno");
      if (vrsta === "narocilo") { narocilo = []; shrani(); osvezi(); }
      obrazec.reset();
      nastaviVrsto("rezervacija");
    });
    try { sessionStorage.removeItem("bumerang-vrsta"); } catch (e) {}
  }

  /* ---------- 4. Zid pizz ---------- */
  var opis = document.querySelector("[data-zid-opis]");
  var pice = document.querySelectorAll("[data-pica]");
  function izberi(gumb) {
    pice.forEach(function (g) { g.setAttribute("aria-pressed", g === gumb ? "true" : "false"); });
    var c = gumb.dataset.cene.split("|");
    opis.classList.add("menjava");
    setTimeout(function () {
      opis.innerHTML =
        "<h3></h3><p></p>" +
        '<div class="cene"><span><small>Mala</small>' + c[0] + "</span>" +
        "<span><small>Srednja</small>" + c[1] + "</span>" +
        "<span><small>Velika</small>" + c[2] + "</span></div>";
      opis.querySelector("h3").textContent = gumb.dataset.ime;
      opis.querySelector("p").textContent = gumb.dataset.sestavine + " · alergeni " + gumb.dataset.alergeni;
      opis.classList.remove("menjava");
    }, 150);
  }
  if (opis) {
    pice.forEach(function (g) {
      g.addEventListener("click", function () { izberi(g); });
      g.addEventListener("mouseenter", function () { if (window.matchMedia("(hover: hover)").matches) izberi(g); });
      g.addEventListener("focus", function () { izberi(g); });
    });
  }

  osvezi();

  /* ---------- 5. Animacije ob drsenju ---------- */
  var elementi = document.querySelectorAll(".pokazi");
  if ("IntersectionObserver" in window) {
    var opazovalec = new IntersectionObserver(function (vnosi) {
      vnosi.forEach(function (v) {
        if (v.isIntersecting) {
          v.target.classList.add("vidno");
          opazovalec.unobserve(v.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    elementi.forEach(function (el) { opazovalec.observe(el); });
  } else {
    elementi.forEach(function (el) { el.classList.add("vidno"); });
  }
})();
