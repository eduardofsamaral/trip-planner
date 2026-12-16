(function () {
  "use strict";
  function normalize(value) {
    return (value || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }
  function initTripCatalog() {
    var catalog = document.querySelector("[data-trip-catalog]");
    if (!catalog) return;
    var list = catalog.querySelector("[data-trip-list]");
    var cards = Array.prototype.slice.call(list.querySelectorAll(".trip-card"));
    var search = document.getElementById("trip-search");
    var region = document.getElementById("trip-region");
    var status = document.getElementById("trip-status");
    var sort = document.getElementById("trip-sort");
    var reset = document.getElementById("trip-reset");
    var count = document.getElementById("trip-result-count");
    var empty = document.getElementById("trip-empty");
    var form = document.getElementById("trip-filters");

    function render() {
      var query = normalize(search.value);
      var selectedRegion = region.value;
      var selectedStatus = status.value;
      var visible = cards.filter(function (card) {
        var matchesQuery = !query || normalize(card.getAttribute("data-search")).indexOf(query) !== -1;
        var matchesRegion = !selectedRegion || card.getAttribute("data-region") === selectedRegion;
        var matchesStatus = !selectedStatus || card.getAttribute("data-status") === selectedStatus;
        return matchesQuery && matchesRegion && matchesStatus;
      });

      var mode = sort.value;
      visible.sort(function (a, b) {
        var titleA = normalize(a.getAttribute("data-title"));
        var titleB = normalize(b.getAttribute("data-title"));
        var nightsA = parseInt(a.getAttribute("data-nights"), 10);
        var nightsB = parseInt(b.getAttribute("data-nights"), 10);
        if (mode === "title-desc") return titleB.localeCompare(titleA, "pt-BR");
        if (mode === "nights-asc") return (isNaN(nightsA) ? Infinity : nightsA) - (isNaN(nightsB) ? Infinity : nightsB) || titleA.localeCompare(titleB, "pt-BR");
        if (mode === "nights-desc") return (isNaN(nightsB) ? -Infinity : nightsB) - (isNaN(nightsA) ? -Infinity : nightsA) || titleA.localeCompare(titleB, "pt-BR");
        return titleA.localeCompare(titleB, "pt-BR");
      });

      cards.forEach(function (card) { card.hidden = visible.indexOf(card) === -1; });
      visible.forEach(function (card) { list.appendChild(card); });
      count.textContent = visible.length + (visible.length === 1 ? " viagem encontrada" : " viagens encontradas");
      empty.hidden = visible.length !== 0;
    }

    [search, region, status, sort].forEach(function (control) {
      control.addEventListener("input", render);
      control.addEventListener("change", render);
    });
    form.addEventListener("submit", function (event) { event.preventDefault(); render(); });
    reset.addEventListener("click", function () {
      search.value = "";
      region.value = "";
      status.value = "";
      sort.value = "title-asc";
      render();
      search.focus();
    });
    render();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTripCatalog);
  } else {
    initTripCatalog();
  }
}());
