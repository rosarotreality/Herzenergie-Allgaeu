/* =========================================================
   TERMINE PFLEGEN
   Neue Termine einfach unten in die Liste eintragen.
   Vergangene Termine verschwinden automatisch von der Website.

   datum:  "JJJJ-MM-TT"
   zeit:   Text, z. B. "19 bis 21 Uhr" (leer lassen, wenn noch offen)
   ort:    Text (leer lassen, wenn noch offen)
   preis:  Text, z. B. "30 €" oder "Spende"
   welt:   "begleitung" | "energie" | "rituale" | "kinder"
   art:    Kennung für "Nächster Termin" auf den Angebotsseiten:
           kakao, kinderkakao, chakren, hooponopono, retreat,
           cafe, rauhnacht, potential, infoabend
   ========================================================= */
var TERMINE = [
  { datum: "2026-11-18", titel: "Café & Coaching: „ME-GO, deine Zeit für DICH“", zeit: "", ort: "", preis: "Spende", welt: "rituale", art: "cafe" },
  { datum: "2026-11-24", titel: "Vollmond-Kakao-Zeremonie", zeit: "19 bis 21 Uhr", ort: "Burgberg", preis: "30 €", welt: "rituale", art: "kakao" },
  { datum: "2026-11-27", titel: "Chakren-Heilabend: Sakralchakra", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" },
  { datum: "2026-12-09", titel: "Café & Coaching: „Vom Kopf in den Bauch“", zeit: "", ort: "", preis: "Spende", welt: "rituale", art: "cafe" },
  { datum: "2026-12-11", titel: "Kinder-Kakao-Ritual", zeit: "17 bis 18:30 Uhr", ort: "Burgberg", preis: "20 €", welt: "kinder", art: "kinderkakao" },
  { datum: "2026-12-18", titel: "Chakren-Heilabend: Solarplexus", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" },
  { datum: "2026-12-28", titel: "Herzensrauhnacht: „Manifestiere deine Herzenswünsche für 2027“", zeit: "19 bis 22 Uhr", ort: "Burgberg", preis: "45 €", welt: "rituale", art: "rauhnacht" },
  { datum: "2027-01-13", titel: "Café & Coaching: „Selbstfürsorge ohne Ego“", zeit: "", ort: "", preis: "Spende", welt: "rituale", art: "cafe" },
  { datum: "2027-01-22", titel: "Chakren-Heilabend: Herzchakra", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" },
  { datum: "2027-02-19", titel: "Chakren-Heilabend: Halschakra", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" },
  { datum: "2027-03-12", titel: "Chakren-Heilabend: Stirnchakra", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" },
  { datum: "2027-04-16", titel: "Chakren-Heilabend: Kronenchakra", zeit: "19 Uhr", ort: "Herzgalerie Sigishofen", preis: "25 €", welt: "rituale", art: "chakren" }
];

/* ---------- ab hier nichts ändern ---------- */
(function () {
  var WELTEN = {
    begleitung: { name: "Begleitung & Coaching", leer: "Gerade stehen keine Workshops an. Einzeltermine zur Potentialentfaltung oder spirituellen Entwicklungsbegleitung kannst du jederzeit vereinbaren: vor Ort, per Telefon oder Zoom." },
    energie: { name: "Energie & Körper", leer: "Energie & Körper findet als Einzeltermin statt, zum Beispiel Lomi Lomi Nui, Prana-Heilung oder eine Chakren-Reise. Melde dich einfach für deinen Wunschtermin." },
    rituale: { name: "Rituale & Gemeinschaft", leer: "Neue Termine folgen bald." },
    kinder: { name: "Kinder & Familie", leer: "Lernbegleitung und Familien-Mentoring gibt es als Einzeltermin. Das Erstgespräch am Telefon ist kostenlos." }
  };
  var TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function alsDatum(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var heute = new Date(); heute.setHours(0, 0, 0, 0);

  var kommend = TERMINE
    .map(function (t) { var d = alsDatum(t.datum); return Object.assign({}, t, { d: d }); })
    .filter(function (t) { return t.d >= heute; })
    .sort(function (a, b) { return a.d - b.d; });

  function meta(t) {
    var teile = [];
    teile.push(t.zeit || "Uhrzeit folgt");
    if (t.ort) teile.push(t.ort);
    if (t.preis) teile.push(t.preis);
    return teile.join(" · ");
  }
  function zeile(t, mitButton) {
    return '<li class="termin">' +
      '<div class="datum"><b>' + String(t.d.getDate()).padStart(2, "0") + '</b><span>' + TAGE[t.d.getDay()] + " · " + MONATE[t.d.getMonth()].slice(0, 3) + "</span></div>" +
      '<div class="termin__text"><span class="tag tag--' + t.welt + '">' + esc(WELTEN[t.welt].name) + "</span>" +
      '<span class="termin__titel">' + esc(t.titel) + "</span>" +
      '<span class="termin__meta">' + esc(meta(t)) + "</span></div>" +
      (mitButton ? '<a class="btn btn--rand" href="index.html#kontakt">Anmelden</a>' : "") +
      "</li>";
  }

  // Startseite und Themenwelten: nächste Termine
  document.querySelectorAll("[data-termine-kurz]").forEach(function (el) {
    var welt = el.getAttribute("data-welt");
    var anzahl = +el.getAttribute("data-termine-kurz") || 3;
    var liste = kommend.filter(function (t) { return !welt || t.welt === welt; }).slice(0, anzahl);
    el.innerHTML = liste.length
      ? liste.map(function (t) { return zeile(t, false); }).join("")
      : '<li class="termin"><p>Neue Termine folgen bald. Einzeltermine kannst du jederzeit vereinbaren.</p></li>';
  });

  // Angebotsseiten: "Nächster Termin" je Angebot
  document.querySelectorAll("[data-naechster]").forEach(function (el) {
    var art = el.getAttribute("data-naechster");
    var t = kommend.filter(function (x) { return x.art === art; })[0];
    if (t) {
      el.innerHTML = "Nächster Termin: <strong>" + TAGE[t.d.getDay()] + " " + t.d.getDate() + "." + (t.d.getMonth() + 1) + "." + (t.zeit ? ", " + esc(t.zeit) : "") + "</strong>";
    } else {
      el.textContent = el.getAttribute("data-sonst") || "Neue Termine folgen";
    }
  });

  // Terminseite: komplette Liste mit Filter
  var liste = document.querySelector("[data-termine-liste]");
  if (liste) {
    var filterBox = document.querySelector("[data-termine-filter]");
    var aktiv = "alle";
    var schluessel = ["alle", "begleitung", "energie", "rituale", "kinder"];
    function zeichneFilter() {
      filterBox.innerHTML = schluessel.map(function (k) {
        var n = k === "alle" ? kommend.length : kommend.filter(function (t) { return t.welt === k; }).length;
        return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === aktiv) + '">' + (k === "alle" ? "Alle" : esc(WELTEN[k].name)) + "<span>" + n + "</span></button>";
      }).join("");
    }
    function zeichneListe() {
      var gezeigt = kommend.filter(function (t) { return aktiv === "alle" || t.welt === aktiv; });
      if (!gezeigt.length) {
        liste.innerHTML = '<div class="hinweis"><h2 class="monat">Gerade keine Gruppentermine</h2><p>' +
          esc(aktiv === "alle" ? "Neue Termine folgen bald." : WELTEN[aktiv].leer) +
          '</p><a class="btn" href="index.html#kontakt">Einzeltermin anfragen</a></div>';
        return;
      }
      var html = "", letzter = "";
      gezeigt.forEach(function (t) {
        var m = MONATE[t.d.getMonth()] + " " + t.d.getFullYear();
        if (m !== letzter) { html += (letzter ? "</ol></div>" : "") + '<div><h2 class="monat">' + m + '</h2><ol class="termine">'; letzter = m; }
        html += zeile(t, true);
      });
      liste.innerHTML = html + "</ol></div>";
    }
    filterBox.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      aktiv = b.getAttribute("data-k"); zeichneFilter(); zeichneListe();
    });
    var start = (location.hash || "").replace("#", "");
    if (schluessel.indexOf(start) > 0) aktiv = start;
    zeichneFilter(); zeichneListe();
  }
})();
