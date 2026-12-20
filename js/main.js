(function () {
  // Menü auf dem Handy
  var knopf = document.querySelector(".menu");
  var nav = document.getElementById("hauptnavigation");
  if (knopf && nav) {
    knopf.addEventListener("click", function () {
      var offen = nav.classList.toggle("offen");
      knopf.setAttribute("aria-expanded", offen);
      knopf.querySelector("span").textContent = offen ? "Schließen" : "Menü";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("offen"); knopf.setAttribute("aria-expanded", "false"); knopf.querySelector("span").textContent = "Menü"; }
    });
  }

  // Kontaktformular: öffnet das E-Mail-Programm mit vorbereiteter Nachricht
  var form = document.getElementById("kontaktformular");
  if (form) {
    var thema = new URLSearchParams(location.search).get("thema");
    if (thema) { var sel = form.querySelector("#k-thema"); for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === thema) sel.selectedIndex = i; } }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var betreff = "Anfrage über die Website: " + f.thema.value;
      var text = "Hallo Moni,\n\n" + f.nachricht.value + "\n\nViele Grüße\n" + f.name.value + "\n" + f.kontakt.value;
      location.href = "mailto:info@herzenergie-allgaeu.de?subject=" + encodeURIComponent(betreff) + "&body=" + encodeURIComponent(text);
      var dank = document.getElementById("k-dank");
      if (dank) dank.hidden = false;
    });
  }
})();
