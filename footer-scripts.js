/* ============================================================
   BRAND GUARDE LANDING PAGE — JavaScript
   Add this through a footer code-injection plugin (e.g. WPCode / Insert
   Headers and Footers) or an HTML block placed directly BELOW the page.
   Vanilla JS only — no jQuery, no external libraries. All behavior is
   scoped to elements inside .brand-guarde-landing and initialized on
   DOMContentLoaded. No inline event handlers are used.
   ============================================================ */
(function () {
  "use strict";

  function init() {
    var root = document.querySelector(".brand-guarde-landing");
    if (!root) return;

    /* ---- Smooth scroll from CTAs to the audit section ---- */
    var auditSection = root.querySelector("#audit");
    var anchorLinks = root.querySelectorAll('a[href="#audit"]');
    Array.prototype.forEach.call(anchorLinks, function (link) {
      link.addEventListener("click", function (event) {
        if (!auditSection) return;
        event.preventDefault();
        var reduceMotion = window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        auditSection.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start"
        });
        // Move focus so keyboard users land on the section (scroll-margin-top
        // in the CSS keeps the heading clear of a sticky WordPress header).
        auditSection.setAttribute("tabindex", "-1");
        auditSection.focus({ preventScroll: true });
      });
    });

    /* ---- Assessment quiz ---- */
    var assessmentBtn = root.querySelector("#bgd-assessment-btn");
    var checkboxes = root.querySelectorAll('.bgd-options input[type="checkbox"]');
    var errorEl = root.querySelector("#bgd-quiz-error");
    var resultEl = root.querySelector("#bgd-quiz-result");
    var resultMsg = root.querySelector("#bgd-quiz-result-msg");
    var resultCta = root.querySelector("#bgd-quiz-cta");

    if (assessmentBtn && checkboxes.length) {
      assessmentBtn.addEventListener("click", function () {
        var selected = 0;
        Array.prototype.forEach.call(checkboxes, function (cb) {
          if (cb.checked) selected++;
        });

        // Inline validation: at least one option required.
        if (selected === 0) {
          if (resultEl) resultEl.hidden = true;
          if (errorEl) errorEl.hidden = false;
          return;
        }
        if (errorEl) errorEl.hidden = true;

        // Preliminary, non-definitive result based on how many signals were selected.
        var message, level;
        if (selected === 1) {
          message = "There may be early signs of channel exposure worth investigating.";
          level = "early";
        } else if (selected === 2) {
          message = "Your responses suggest meaningful channel and pricing risk.";
          level = "meaningful";
        } else {
          message = "Your responses indicate elevated brand protection exposure.";
          level = "elevated";
        }

        if (resultMsg) resultMsg.textContent = message;

        // Pass only a non-personal, derived exposure level to the contact page.
        if (resultCta) {
          resultCta.setAttribute(
            "href",
            "/contact-us/?ref=brand-audit&exposure=" + level
          );
        }

        if (resultEl) {
          resultEl.hidden = false;
          resultEl.focus({ preventScroll: true });
        }
      });

      // Clear the validation message as soon as the visitor picks an option.
      Array.prototype.forEach.call(checkboxes, function (cb) {
        cb.addEventListener("change", function () {
          if (cb.checked && errorEl) errorEl.hidden = true;
        });
      });
    }

    /* ---- FAQ accordion (each item opens/closes independently) ---- */
    var faqTriggers = root.querySelectorAll(".bgd-faq-trigger");
    Array.prototype.forEach.call(faqTriggers, function (trigger) {
      trigger.addEventListener("click", function () {
        var isExpanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", isExpanded ? "false" : "true");
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? root.querySelector("#" + panelId) : null;
        if (panel) panel.hidden = isExpanded;
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
