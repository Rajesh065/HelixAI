// HelixAI application logic
(function () {
  "use strict";

  function initTheme() {
    const saved = localStorage.getItem("helix-theme") ||
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", saved);
  }

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("helix-theme", next);
  };

  function initNav() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => nav.classList.toggle("open"));
      nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
    }
  }

  window.switchTab = function (btn, panelId) {
    const parent = btn.closest(".tabs") || btn.parentElement;
    parent.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const container = parent.parentElement;
    container.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    const panel = document.getElementById(panelId);
    if (panel) panel.classList.add("active");
  };

  window.handleNewsletter = function (e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    alert("Thanks! " + email + " is on the list for health insights.");
    e.target.reset();
  };

  window.runHealthAssessment = function (e) {
    if (e) e.preventDefault();
    const form = document.getElementById("assessForm");
    if (!form) return;
    const fd = new FormData(form);
    const sleep = parseFloat(fd.get("sleep") || 7);
    const stress = parseFloat(fd.get("stress") || 5);
    const activity = parseFloat(fd.get("activity") || 3);
    const nutrition = fd.get("nutrition") || "mixed";
    let score = 50;
    score += Math.min(25, (sleep - 5) * 5);
    score += Math.max(-15, (5 - stress) * 3);
    score += Math.min(20, activity * 4);
    if (nutrition === "whole") score += 12;
    else if (nutrition === "plant") score += 8;
    score = Math.max(20, Math.min(98, Math.round(score)));

    const el = document.getElementById("assessResult");
    if (el) {
      el.innerHTML = `
        <div class="card" style="margin-top:1.5rem;border-color:var(--primary)">
          <h3>Your Health Readiness Score</h3>
          <div class="stat-value" style="font-size:3rem">${score}</div>
          <div class="stat-label">out of 100</div>
          <p style="margin-top:1rem;color:var(--text-muted)">This is a simplified composite based on sleep, stress, activity and nutrition patterns. For clinical decisions always consult a qualified clinician.</p>
          <div style="margin-top:1.25rem;display:flex;gap:0.6rem;flex-wrap:wrap">
            <a href="ai-insights.html" class="btn btn-primary">View AI Insights</a>
            <button class="btn btn-secondary" onclick="localStorage.setItem('helix-score','${score}');alert('Saved locally')">Save</button>
          </div>
        </div>`;
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  window.toggleInsight = function (id) {
    const card = document.querySelector(`[data-insight-id="${id}"]`);
    if (card) {
      card.classList.toggle("completed");
      const btn = card.querySelector(".insight-toggle");
      if (btn) btn.textContent = card.classList.contains("completed") ? "✓ Applied" : "Mark Applied";
    }
  };

  window.filterArticles = function (q) {
    q = (q || "").toLowerCase();
    document.querySelectorAll(".article-card").forEach(c => {
      c.style.display = c.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  };

  window.filterInsights = function (cat) {
    document.querySelectorAll(".insight-card").forEach(c => {
      c.style.display = (cat === "all" || c.dataset.category === cat) ? "" : "none";
    });
  };

  function animateProgress() {
    document.querySelectorAll(".progress-fill").forEach(el => {
      const target = el.dataset.value || el.style.width;
      el.style.width = "0%";
      requestAnimationFrame(() => { el.style.width = target; });
    });
  }

  function renderBars() {
    document.querySelectorAll("[data-chart]").forEach(el => {
      const vals = (el.dataset.chart || "").split(",").map(Number);
      if (!vals.length) return;
      const max = Math.max(...vals, 1);
      el.innerHTML = vals.map(v => {
        const h = Math.round((v / max) * 100);
        return `<div style="height:${h}%;width:7px;background:var(--primary);border-radius:2px 2px 0 0" title="${v}"></div>`;
      }).join("");
      el.style.cssText = "display:flex;align-items:flex-end;gap:3px;height:56px";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initNav();
    animateProgress();
    renderBars();
    const last = localStorage.getItem("helix-score");
    if (last && document.getElementById("lastScore")) {
      document.getElementById("lastScore").textContent = last;
    }
  });

  window.HelixAI = { version: "1.0.0" };
})();
