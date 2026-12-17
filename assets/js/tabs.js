(function () {
  "use strict";

  function initializeTabs(root) {
    var triggers = Array.prototype.slice.call(root.querySelectorAll("[data-tab-trigger]"));
    var panels = Array.prototype.slice.call(root.querySelectorAll("[data-tab-panel]"));
    if (!triggers.length || triggers.length !== panels.length) return;
    var tabList = root.querySelector(".tabs__list");
    if (tabList) tabList.hidden = false;

    var activeId = triggers[0].getAttribute("data-tab-trigger");

    function activate(id, moveFocus) {
      var trigger = triggers.find(function (item) {
        return item.getAttribute("data-tab-trigger") === id;
      });
      if (!trigger) return;

      activeId = id;
      triggers.forEach(function (item) {
        var selected = item === trigger;
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.setAttribute("tabindex", selected ? "0" : "-1");
      });
      panels.forEach(function (panel) {
        var selected = panel.getAttribute("data-tab-panel") === id;
        panel.hidden = !selected;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("tabindex", "0");
      });
      if (moveFocus) trigger.focus();
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener("click", function () {
        activate(trigger.getAttribute("data-tab-trigger"), false);
      });
      trigger.addEventListener("keydown", function (event) {
        var nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % triggers.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + triggers.length) % triggers.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = triggers.length - 1;
        else return;
        event.preventDefault();
        activate(triggers[nextIndex].getAttribute("data-tab-trigger"), true);
      });
    });

    function activateFromHash() {
      if (!window.location.hash) return;
      var target;
      try { target = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); }
      catch (error) { target = document.getElementById(window.location.hash.slice(1)); }
      if (!target) return;
      var panel = target.closest("[data-tab-panel]");
      if (panel && root.contains(panel)) activate(panel.getAttribute("data-tab-panel"), false);
    }

    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      var hash = link.getAttribute("href").slice(1);
      if (!hash) return;
      var target = document.getElementById(hash);
      if (!target) return;
      var panel = target.closest("[data-tab-panel]");
      if (panel && root.contains(panel)) activate(panel.getAttribute("data-tab-panel"), false);
    });

    window.addEventListener("hashchange", activateFromHash);
    activateFromHash();
    if (!panels.some(function (panel) { return panel.getAttribute("data-tab-panel") === activeId; })) {
      activate(triggers[0].getAttribute("data-tab-trigger"), false);
    } else {
      activate(activeId, false);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-tabs]").forEach(initializeTabs);
  });
}());
