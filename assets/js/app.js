(function () {
  "use strict";

  var DATA = window.APP_I18N;
  if (!DATA) {
    return;
  }

  var state = {
    lang: "zh-HK",
    activeCase: "t1",
    template: "W1",
    scores: {},
    q03Proof: ""
  };

  var dom = {
    langBtn: document.getElementById("langBtn"),
    sandboxBtns: document.getElementById("sandboxBtns"),
    caseDesc: document.getElementById("caseDesc"),
    tplSelect: document.getElementById("tplSelect"),
    q03Input: document.getElementById("q03Input"),
    simBody: document.getElementById("simBody"),
    zeroBanner: document.getElementById("zeroBanner"),
    kpiTotal: document.getElementById("kpiTotal"),
    kpiPct: document.getElementById("kpiPct"),
    kpiAvg: document.getElementById("kpiAvg"),
    kpiGrade: document.getElementById("kpiGrade"),
    metaDesc: document.querySelector('meta[name="description"]')
  };

  function readValidatedParams() {
    var params = new URLSearchParams(window.location.search);
    var rawLang = params.get("lang");
    var rawCase = params.get("case");

    if (rawLang && DATA.allowedLangs.indexOf(rawLang) !== -1) {
      state.lang = rawLang;
    } else if (rawLang === "zh" || rawLang === "tc") {
      state.lang = "zh-HK";
    }

    if (rawCase) {
      var normalizedCase = rawCase.toLowerCase();
      if (DATA.allowedCases.indexOf(normalizedCase) !== -1) {
        state.activeCase = normalizedCase;
      }
    }
  }

  function syncUrlState() {
    if (!window.history || typeof window.history.replaceState !== "function") {
      return;
    }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", state.lang);
      url.searchParams.set("case", state.activeCase);
      window.history.replaceState(null, "", url.pathname + url.search);
    } catch (e) {
      // Safe no-op under file:// origin
    }
  }

  function applyStaticI18n() {
    var d = DATA.dict[state.lang];
    document.documentElement.lang = state.lang;
    document.title = d.metaTitle;
    if (dom.metaDesc) {
      dom.metaDesc.setAttribute("content", d.metaDesc);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(d, key)) {
        el.textContent = d[key];
      }
    });

    if (dom.tplSelect && dom.tplSelect.options.length >= 2) {
      dom.tplSelect.options[0].textContent = d.selectW1;
      dom.tplSelect.options[1].textContent = d.selectW2;
    }

    if (dom.q03Input) {
      dom.q03Input.setAttribute("placeholder", d.q03Placeholder);
    }
  }

  function renderSandboxButtons() {
    while (dom.sandboxBtns.firstChild) {
      dom.sandboxBtns.removeChild(dom.sandboxBtns.firstChild);
    }

    DATA.allowedCases.forEach(function (caseId) {
      var cObj = DATA.sandboxCases[caseId];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-btn" + (state.activeCase === caseId ? " is-active" : "");
      btn.setAttribute("data-case-id", caseId);
      btn.textContent = cObj.label[state.lang];
      btn.addEventListener("click", function () {
        loadSandboxCase(caseId, true);
      });
      dom.sandboxBtns.appendChild(btn);
    });

    var currentObj = DATA.sandboxCases[state.activeCase];
    dom.caseDesc.textContent = currentObj.desc[state.lang];
  }

  function loadSandboxCase(caseId, shouldSyncUrl) {
    if (DATA.allowedCases.indexOf(caseId) === -1) {
      return;
    }
    var preset = DATA.sandboxCases[caseId];
    state.activeCase = caseId;
    state.template = preset.template;
    state.q03Proof = preset.proof[state.lang];
    state.scores = {};

    DATA.criteria.forEach(function (item) {
      state.scores[item.id] = preset.scores[item.id] || 4;
    });

    dom.tplSelect.value = state.template;
    dom.q03Input.value = state.q03Proof;

    renderSandboxButtons();
    renderCriteriaTable();
    recalculate();

    if (shouldSyncUrl) {
      syncUrlState();
    }
  }

  function renderCriteriaTable() {
    while (dom.simBody.firstChild) {
      dom.simBody.removeChild(dom.simBody.firstChild);
    }

    DATA.criteria.forEach(function (item) {
      if (state.template === "W1" && item.tier === "W2") {
        return;
      }

      var tr = document.createElement("tr");

      // Col 1: Criterion Code
      var tdCode = document.createElement("td");
      var codeEl = document.createElement("code");
      codeEl.textContent = "Q" + String(item.id).padStart(2, "0");
      tdCode.appendChild(codeEl);

      // Col 2: Label
      var tdName = document.createElement("td");
      tdName.textContent = item[state.lang];

      // Col 3: Weight
      var tdWeight = document.createElement("td");
      tdWeight.textContent = "×" + String(item.w);

      // Col 4: Numeric Input
      var tdInput = document.createElement("td");
      var input = document.createElement("input");
      input.type = "number";
      input.className = "score-input";
      input.min = "1";
      input.max = "5";
      input.step = "1";
      input.value = String(state.scores[item.id] || 4);
      input.setAttribute("aria-label", "Q" + String(item.id).padStart(2, "0"));
      input.addEventListener("input", function () {
        var parsed = parseInt(input.value, 10);
        if (isNaN(parsed)) {
          parsed = 1;
        }
        parsed = Math.min(5, Math.max(1, parsed));
        state.scores[item.id] = parsed;
        recalculate();
      });
      tdInput.appendChild(input);

      // Col 5: Weighted Output
      var tdWeighted = document.createElement("td");
      tdWeighted.id = "cell-w-" + String(item.id);
      tdWeighted.textContent = "0";

      tr.appendChild(tdCode);
      tr.appendChild(tdName);
      tr.appendChild(tdWeight);
      tr.appendChild(tdInput);
      tr.appendChild(tdWeighted);
      dom.simBody.appendChild(tr);
    });
  }

  function recalculate() {
    var d = DATA.dict[state.lang];
    var maxPts = state.template === "W1" ? 100 : 150;
    var divisor = state.template === "W1" ? 20 : 30;
    var cleanedProof = (dom.q03Input.value || "").trim().toLowerCase();
    var isZeroForced = DATA.q03Blacklist.indexOf(cleanedProof) !== -1;

    dom.zeroBanner.classList.toggle("is-hidden", !isZeroForced);

    var total = 0;
    DATA.criteria.forEach(function (item) {
      if (state.template === "W1" && item.tier === "W2") {
        return;
      }
      var raw = state.scores[item.id] || 4;
      var effective = (item.id === 3 && isZeroForced) ? 0 : raw;
      var weighted = effective * item.w;
      total += weighted;

      var cell = document.getElementById("cell-w-" + String(item.id));
      if (cell) {
        cell.textContent = String(weighted);
        cell.classList.toggle("score-overridden", item.id === 3 && isZeroForced);
      }
    });

    var pct = (total / maxPts) * 100;
    var avg = total / divisor;

    var grade = d.gradeE;
    if (avg >= 4.5) {
      grade = d.gradeA;
    } else if (avg >= 3.5) {
      grade = d.gradeB;
    } else if (avg >= 2.5) {
      grade = d.gradeC;
    } else if (avg >= 1.5) {
      grade = d.gradeD;
    }

    dom.kpiTotal.textContent = String(total) + " / " + String(maxPts);
    dom.kpiPct.textContent = pct.toFixed(2) + "%";
    dom.kpiAvg.textContent = avg.toFixed(2);
    dom.kpiGrade.textContent = grade;
  }

  function bindEvents() {
    dom.langBtn.addEventListener("click", function () {
      var prevLang = state.lang;
      var nextLang = prevLang === "zh-HK" ? "en" : "zh-HK";
      var currentPreset = DATA.sandboxCases[state.activeCase];

      // Swap sample proof text automatically only if user hasn't typed custom text
      if (dom.q03Input.value === currentPreset.proof[prevLang]) {
        state.q03Proof = currentPreset.proof[nextLang];
        dom.q03Input.value = state.q03Proof;
      }

      state.lang = nextLang;
      applyStaticI18n();
      renderSandboxButtons();
      renderCriteriaTable();
      recalculate();
      syncUrlState();
    });

    dom.tplSelect.addEventListener("change", function () {
      var val = dom.tplSelect.value;
      if (val === "W1" || val === "W2") {
        state.template = val;
        renderCriteriaTable();
        recalculate();
      }
    });

    dom.q03Input.addEventListener("input", function () {
      state.q03Proof = dom.q03Input.value;
      recalculate();
    });
  }

  readValidatedParams();
  applyStaticI18n();
  bindEvents();
  loadSandboxCase(state.activeCase, false);
})();
