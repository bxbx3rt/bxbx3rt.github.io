/* ==========================================================================
   Simulador Interactivo del TFG — 5 Cadenas de Ataque x 6 Escenarios Linux
   ========================================================================== */

(function () {
  window.Portfolio = window.Portfolio || {};

  function getLevelClass(level) {
    if (level === "safe") return "status-pill--safe";
    if (level === "warn") return "status-pill--warn";
    if (level === "danger") return "status-pill--danger";
    return "status-pill--proto";
  }

  function createTfgSimulator(rootEl) {
    if (!rootEl) return null;
    const data = window.Portfolio.DATA.tfg;
    let activeChainId = "C4";
    let mode = "clear"; // "clear" | "tech"
    let activePhase = 3; // 0..3
    let phaseTimer = null;

    function stopPhaseAnim() {
      if (phaseTimer) {
        clearInterval(phaseTimer);
        phaseTimer = null;
      }
    }

    function playPhases() {
      stopPhaseAnim();
      activePhase = 0;
      renderStage();
      phaseTimer = setInterval(function () {
        if (activePhase < 3) {
          activePhase += 1;
          renderStage();
        } else {
          stopPhaseAnim();
        }
      }, 950);
    }

    function getActiveChain() {
      return data.chains.find(function (c) {
        return c.id === activeChainId;
      }) || data.chains[0];
    }

    function renderToolbar() {
      var toolbar = rootEl.querySelector("[data-tfg-toolbar]");
      if (!toolbar) return;
      var clearBtn = toolbar.querySelector('[data-mode="clear"]');
      var techBtn = toolbar.querySelector('[data-mode="tech"]');
      if (clearBtn) {
        clearBtn.classList.toggle("is-active", mode === "clear");
        clearBtn.setAttribute("aria-pressed", mode === "clear" ? "true" : "false");
      }
      if (techBtn) {
        techBtn.classList.toggle("is-active", mode === "tech");
        techBtn.setAttribute("aria-pressed", mode === "tech" ? "true" : "false");
      }
    }

    function renderChainButtons() {
      var bar = rootEl.querySelector("[data-tfg-chains]");
      if (!bar) return;
      bar.innerHTML = data.chains
        .map(function (chain) {
          var isActive = chain.id === activeChainId;
          return (
            '<button type="button" class="chain-btn' +
            (isActive ? " is-active" : "") +
            '" data-chain-id="' +
            chain.id +
            '" aria-pressed="' +
            (isActive ? "true" : "false") +
            '">' +
            '<span class="chain-btn__id"><span>' +
            chain.id +
            '</span><span>' +
            (chain.id === "C4" ? "Crítica" : "Evaluada") +
            "</span></span>" +
            '<span class="chain-btn__name">' +
            chain.short +
            "</span>" +
            '<span class="chain-btn__cve">' +
            chain.cves +
            "</span>" +
            "</button>"
          );
        })
        .join("");

      bar.querySelectorAll("[data-chain-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectChain(btn.getAttribute("data-chain-id"), true);
        });
      });
    }

    function renderStage() {
      var stage = rootEl.querySelector("[data-tfg-stage]");
      if (!stage) return;
      var chain = getActiveChain();
      var desc = mode === "clear" ? chain.clearDesc : chain.techDesc;
      var insight = mode === "clear" ? chain.insightClear : chain.insightTech;

      var phasesHtml = chain.phases
        .map(function (p, idx) {
          var cls = "phase-step";
          if (idx === activePhase) cls += " is-active";
          else if (idx < activePhase) cls += " is-done";
          var txt = mode === "clear" ? p.clear : p.tech;
          return (
            '<div class="' +
            cls +
            '">' +
            '<div class="phase-step__num">Fase 0' +
            (idx + 1) +
            "</div>" +
            '<div class="phase-step__title">' +
            p.title +
            "</div>" +
            '<p class="phase-step__detail">' +
            txt +
            "</p>" +
            "</div>"
          );
        })
        .join("");

      var phasePct = Math.round(((activePhase + 1) / chain.phases.length) * 100);

      var scenariosHtml = data.scenarios
        .map(function (sc) {
          var res = chain.results[sc.id];
          var isImm = sc.kind === "Inmutable";
          var sub = mode === "clear" ? sc.archClear : sc.archTech;
          return (
            '<article class="scenario-card scenario-card--' +
            res.level +
            (isImm ? " scenario-card--immutable" : "") +
            '">' +
            '<div class="scenario-card__top">' +
            '<span class="scenario-card__code">' +
            sc.id +
            " · " +
            sc.family +
            "</span>" +
            '<span class="scenario-card__arch">' +
            sc.kind +
            "</span>" +
            "</div>" +
            '<h4 class="scenario-card__name">' +
            sc.name +
            "</h4>" +
            '<p class="scenario-card__sub">' +
            sub +
            "</p>" +
            '<div class="status-pill ' +
            getLevelClass(res.level) +
            '">Compromiso: ' +
            res.badge +
            "</div>" +
            '<p class="scenario-card__note">' +
            res.note +
            "</p>" +
            "</article>"
          );
        })
        .join("");

      stage.innerHTML =
        '<div class="tfg-stage__head">' +
        "<div>" +
        '<h3 class="tfg-stage__title">' +
        chain.name +
        "</h3>" +
        '<p class="tfg-stage__desc">' +
        desc +
        "</p>" +
        "</div>" +
        '<button type="button" class="btn btn--sm" data-tfg-replay>Reproducir fases</button>' +
        "</div>" +
        '<div class="tfg-phases-track" aria-hidden="true"><div class="tfg-phases-fill" style="width:' +
        phasePct +
        '%"></div></div>' +
        '<div class="tfg-phases">' +
        phasesHtml +
        "</div>" +
        '<div class="scenarios-grid">' +
        scenariosHtml +
        "</div>" +
        '<div class="tfg-insight"><strong>Lectura experimental: </strong>' +
        insight +
        "</div>";

      var replayBtn = stage.querySelector("[data-tfg-replay]");
      if (replayBtn) {
        replayBtn.addEventListener("click", playPhases);
      }
    }

    function renderMatrix() {
      var tbody = rootEl.querySelector("[data-tfg-matrix-body]");
      if (!tbody) return;
      tbody.innerHTML = data.chains
        .map(function (chain) {
          var isSelected = chain.id === activeChainId;
          var cells = data.scenarios
            .map(function (sc) {
              var res = chain.results[sc.id];
              return (
                '<td><span class="status-pill ' +
                getLevelClass(res.level) +
                '" style="margin-bottom:0">' +
                res.badge +
                "</span></td>"
              );
            })
            .join("");
          return (
            '<tr class="is-clickable' +
            (isSelected ? " is-selected" : "") +
            '" data-matrix-chain="' +
            chain.id +
            '">' +
            "<td><strong>" +
            chain.id +
            "</strong> · " +
            chain.short +
            "</td>" +
            cells +
            "</tr>"
          );
        })
        .join("");

      tbody.querySelectorAll("[data-matrix-chain]").forEach(function (row) {
        row.addEventListener("click", function () {
          selectChain(row.getAttribute("data-matrix-chain"), true);
        });
      });
    }

    function selectChain(id, animate) {
      if (!data.chains.some(function (c) { return c.id === id; })) return;
      activeChainId = id;
      renderChainButtons();
      renderMatrix();
      if (animate) {
        playPhases();
      } else {
        activePhase = 3;
        stopPhaseAnim();
        renderStage();
      }
    }

    function setMode(newMode) {
      mode = newMode === "tech" ? "tech" : "clear";
      renderToolbar();
      renderStage();
    }

    var clearBtn = rootEl.querySelector('[data-tfg-toolbar] [data-mode="clear"]');
    var techBtn = rootEl.querySelector('[data-tfg-toolbar] [data-mode="tech"]');
    if (clearBtn) clearBtn.addEventListener("click", function () { setMode("clear"); });
    if (techBtn) techBtn.addEventListener("click", function () { setMode("tech"); });

    renderToolbar();
    renderChainButtons();
    renderStage();
    renderMatrix();

    return {
      selectChain: selectChain,
      setMode: setMode,
      playPhases: playPhases
    };
  }

  window.Portfolio.initTfgSimulator = function () {
    var root = document.getElementById("tfg-simulator");
    window.Portfolio.tfg = createTfgSimulator(root);
    return window.Portfolio.tfg;
  };
})();

