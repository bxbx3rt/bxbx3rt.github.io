/* ==========================================================================
   Visualizador Interactivo del Próximo TFM
   Protocolo de ejecución verificada en 8 pasos + Comparativa Estado del Arte
   ========================================================================== */

(function () {
  window.Portfolio = window.Portfolio || {};

  var FLOW_PATHS = {
    "flow-1": [
      "M 235 148 L 365 148",
      "M 235 332 L 300 332 L 300 175 L 365 175",
      "M 500 220 L 500 280"
    ],
    "flow-2": ["M 640 132 L 775 132"],
    "flow-3": ["M 775 178 L 640 178"],
    "flow-4": ["M 855 220 L 855 280"],
    "flow-5": ["M 955 280 L 955 220"],
    "flow-6": [
      "M 775 178 L 640 178",
      "M 500 220 L 500 280",
      "M 365 148 L 235 148"
    ],
    "flow-7": ["M 640 132 L 775 132"],
    "flow-8": ["M 855 220 L 855 280"]
  };

  var FLOW_COLORS = {
    "flow-1": "#1F4B7A",
    "flow-2": "#B26A00",
    "flow-3": "#1D6B48",
    "flow-4": "#B3261E",
    "flow-5": "#1D6B48",
    "flow-6": "#1F4B7A",
    "flow-7": "#B26A00",
    "flow-8": "#B3261E"
  };

  function markCell(val) {
    if (val === "yes") return '<span class="sota-mark sota-mark--yes" title="Cumple">&#10003;</span>';
    if (val === "part") return '<span class="sota-mark sota-mark--part" title="Parcial / con módulos extra">~</span>';
    if (val === "no") return '<span class="sota-mark sota-mark--no" title="No cumple">&times;</span>';
    return '<span class="sota-mark sota-mark--na" title="No aplica">&mdash;</span>';
  }

  function createTfmProtocol(rootEl) {
    if (!rootEl) return null;
    var data = window.Portfolio.DATA.tfm;
    var activeStep = 1;
    var mode = "clear"; // "clear" | "tech"
    var isPlaying = false;
    var playTimer = null;

    function renderDiagramSvg() {
      var svgHost = rootEl.querySelector("[data-tfm-svg-host]");
      if (!svgHost) return;

      var flowElements = Object.keys(FLOW_PATHS)
        .map(function (fid) {
          var color = FLOW_COLORS[fid];
          var markerId = "arrow-" + color.replace("#", "");
          var paths = FLOW_PATHS[fid]
            .map(function (d) {
              return (
                '<path class="svg-flow" d="' +
                d +
                '" stroke="' +
                color +
                '" marker-end="url(#' +
                markerId +
                ')" />'
              );
            })
            .join("");
          return '<g id="' + fid + '" class="svg-flow-group">' + paths + "</g>";
        })
        .join("");

      svgHost.innerHTML =
        '<svg class="tfm-svg" viewBox="0 0 1080 450" role="img" aria-label="Arquitectura en tres zonas del gestor de colas del TFM">' +
        "<defs>" +
        '<marker id="arrow-1F4B7A" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1F4B7A"/></marker>' +
        '<marker id="arrow-B26A00" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#B26A00"/></marker>' +
        '<marker id="arrow-1D6B48" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1D6B48"/></marker>' +
        '<marker id="arrow-B3261E" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#B3261E"/></marker>' +
        "</defs>" +
        /* Zonas */
        '<rect class="svg-zone" x="18" y="34" width="238" height="392" rx="8" fill="#F4F1EA" stroke="#94A3B8"/>' +
        '<text x="137" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#334155">1. CLIENTES (RED)</text>' +
        '<rect class="svg-zone" x="336" y="34" width="332" height="392" rx="8" fill="#EFF6FF" stroke="#1F4B7A"/>' +
        '<text x="502" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#1F4B7A">2. DOCKER COMPOSE (sin docker.sock)</text>' +
        '<rect class="svg-zone" x="748" y="34" width="314" height="392" rx="8" fill="#FFFBEB" stroke="#B26A00"/>' +
        '<text x="905" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#B26A00">3. HOST LINUX (fuera de Docker)</text>' +
        /* Fronteras de confianza */
        '<line x1="296" y1="22" x2="296" y2="436" stroke="#94A3B8" stroke-dasharray="5 4" stroke-width="1.2"/>' +
        '<rect x="249" y="8" width="94" height="22" rx="4" fill="#EAF0F6" stroke="#1F4B7A" stroke-width="1"/>' +
        '<text x="296" y="23" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#1F4B7A">TLS / HTTPS</text>' +
        '<line x1="708" y1="22" x2="708" y2="436" stroke="#B3261E" stroke-dasharray="5 4" stroke-width="1.3"/>' +
        '<rect x="646" y="8" width="124" height="22" rx="4" fill="#FBE9E7" stroke="#B3261E" stroke-width="1"/>' +
        '<text x="708" y="23" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#B3261E">FRONTERA DE HOST</text>' +
        /* Flujos base + animados */
        flowElements +
        /* Etiquetas limpias sobre conectores */
        '<rect x="248" y="108" width="96" height="30" rx="4" fill="#FFFFFF" stroke="#1F4B7A" stroke-width="0.9"/>' +
        '<text x="296" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#1F4B7A">[1][6] HTTPS</text>' +
        '<text x="296" y="133" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#525752">API REST</text>' +
        '<rect x="642" y="86" width="132" height="34" rx="4" fill="#FFFFFF" stroke="#B26A00" stroke-width="0.9"/>' +
        '<text x="708" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#B26A00">[2][7] Socket Unix</text>' +
        '<text x="708" y="113" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#525752">Ed25519 (solo ID)</text>' +
        '<rect x="642" y="190" width="132" height="34" rx="4" fill="#FFFFFF" stroke="#1D6B48" stroke-width="0.9"/>' +
        '<text x="708" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#1D6B48">[3][6] Pull &amp; Retorno</text>' +
        '<text x="708" y="217" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#525752">Comprueba H(T)</text>' +
        '<rect x="424" y="236" width="152" height="30" rx="4" fill="#FFFFFF" stroke="#6D28D9" stroke-width="0.9"/>' +
        '<text x="500" y="249" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#6D28D9">[1][4][6] ORM Atómico</text>' +
        '<text x="500" y="261" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#525752">select_for_update</text>' +
        '<rect x="836" y="236" width="138" height="30" rx="4" fill="#FFFFFF" stroke="#334155" stroke-width="0.9"/>' +
        '<text x="905" y="249" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#161816">[4][8] execve &amp; cgroup</text>' +
        '<text x="905" y="261" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9" fill="#525752">[5] stdout / rc</text>' +
        /* Nodos */
        '<g id="node-gui" class="svg-node">' +
        '<rect x="38" y="92" width="197" height="112" rx="6" stroke="#1F4B7A"/>' +
        '<text x="136" y="118" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="13.5" font-weight="700" fill="#161816">GUI Web (Angular)</text>' +
        '<text x="136" y="139" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Contenedor SPA</text>' +
        '<text x="136" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1F4B7A">guest · userbase · admin</text>' +
        '<text x="136" y="182" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#1D6B48">Sin acceso al host ni BD</text>' +
        "</g>" +
        '<g id="node-cli" class="svg-node">' +
        '<rect x="38" y="278" width="197" height="112" rx="6" stroke="#1F4B7A"/>' +
        '<text x="136" y="304" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="13.5" font-weight="700" fill="#161816">CLI (Python)</text>' +
        '<text x="136" y="325" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Terminal del usuario</text>' +
        '<text x="136" y="344" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Consume la misma API</text>' +
        '<text x="136" y="368" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#1F4B7A">Integrable en scripts</text>' +
        "</g>" +
        '<g id="node-backend" class="svg-node">' +
        '<rect x="365" y="90" width="275" height="130" rx="6" stroke="#1F4B7A"/>' +
        '<text x="502" y="116" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#161816">Backend (Django + DRF)</text>' +
        '<text x="502" y="137" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">API REST · RBAC · Aprobación</text>' +
        '<text x="502" y="156" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Asigna GID fijo y calcula H(T)</text>' +
        '<text x="502" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#B26A00">Firma órdenes: Ed25519</text>' +
        '<text x="502" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#1D6B48">Verifica retorno firmado</text>' +
        "</g>" +
        '<g id="node-db" class="svg-node">' +
        '<rect x="365" y="280" width="275" height="114" rx="6" stroke="#6D28D9"/>' +
        '<text x="502" y="307" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#161816">PostgreSQL</text>' +
        '<text x="502" y="328" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Cola · T, H(T) · Histórico · Logs</text>' +
        '<text x="502" y="348" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#525752">Transiciones atómicas</text>' +
        '<text x="502" y="371" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#6D28D9">Fuente de verdad · Solo Backend</text>' +
        "</g>" +
        '<g id="node-executor" class="svg-node">' +
        '<rect x="775" y="90" width="262" height="130" rx="6" stroke="#B26A00"/>' +
        '<text x="906" y="116" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#161816">Demonio Ejecutor</text>' +
        '<text x="906" y="137" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#525752">Privilegios mínimos (no root)</text>' +
        '<text x="906" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#525752">SO_PEERCRED + IDs estrictos</text>' +
        '<text x="906" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#B26A00">Clave pública Backend</text>' +
        '<text x="906" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#B3261E">Sin credenciales de PostgreSQL</text>' +
        "</g>" +
        '<g id="node-sandbox" class="svg-node">' +
        '<rect x="775" y="280" width="262" height="114" rx="6" stroke="#B3261E"/>' +
        '<text x="906" y="307" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="14" font-weight="700" fill="#161816">Entorno Efímero</text>' +
        '<text x="906" y="328" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#525752">execve (sin intérprete shell)</text>' +
        '<text x="906" y="348" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#525752">Usuario job-&lt;id&gt; + GID fijo</text>' +
        '<text x="906" y="371" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#B3261E">scope/cgroup + directorio propio</text>' +
        "</g>" +
        "</svg>";
    }

    function updateStepUI() {
      var stepObj = data.steps.find(function (s) {
        return s.step === activeStep;
      }) || data.steps[0];

      var counter = rootEl.querySelector("[data-tfm-counter]");
      if (counter) {
        counter.textContent = "Paso " + stepObj.step + " / " + data.steps.length;
      }

      var playBtn = rootEl.querySelector("[data-tfm-play]");
      if (playBtn) {
        playBtn.textContent = isPlaying ? "Pausar recorrido" : "Reproducir 8 pasos";
      }

      /* Resaltar flujos y nodos SVG */
      rootEl.querySelectorAll(".svg-flow-group").forEach(function (el) {
        el.classList.toggle("is-active", el.id === stepObj.flowId);
      });
      rootEl.querySelectorAll(".svg-node").forEach(function (el) {
        el.classList.toggle("is-active", stepObj.nodes.indexOf(el.id) !== -1);
      });

      /* Lista de pasos */
      rootEl.querySelectorAll("[data-tfm-step]").forEach(function (btn) {
        var num = Number(btn.getAttribute("data-tfm-step"));
        btn.classList.toggle("is-active", num === activeStep);
        btn.setAttribute("aria-pressed", num === activeStep ? "true" : "false");
      });

      /* Panel de detalle */
      var detail = rootEl.querySelector("[data-tfm-detail]");
      if (detail) {
        var body = mode === "clear" ? stepObj.clear : stepObj.tech;
        detail.innerHTML =
          '<div class="tfm-step-detail__badge">Paso ' +
          stepObj.step +
          " · " +
          stepObj.zone +
          "</div>" +
          '<h4 class="tfm-step-detail__title">' +
          stepObj.title +
          "</h4>" +
          '<p class="tfm-step-detail__body">' +
          body +
          "</p>" +
          '<div class="tfm-step-detail__crypto"><strong>Mecanismo: </strong>' +
          stepObj.crypto +
          "</div>";
      }
    }

    function renderStepButtons() {
      var listEl = rootEl.querySelector("[data-tfm-steps-list]");
      if (!listEl) return;
      listEl.innerHTML = data.steps
        .map(function (s) {
          return (
            '<button type="button" class="tfm-step-btn" data-tfm-step="' +
            s.step +
            '">' +
            '<span class="tfm-step-btn__num">[' +
            s.step +
            "]</span>" +
            s.title +
            "</button>"
          );
        })
        .join("");

      listEl.querySelectorAll("[data-tfm-step]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          pause();
          goToStep(Number(btn.getAttribute("data-tfm-step")));
        });
      });
    }

    function renderSotaTable() {
      var tbody = rootEl.querySelector("[data-tfm-sota-body]");
      if (!tbody) return;
      tbody.innerHTML = data.sotaRows
        .map(function (row) {
          return (
            '<tr class="' +
            (row.proposed ? "sota-row-proposed" : "") +
            '">' +
            "<td>" +
            row.name +
            "</td>" +
            '<td><span class="tag">' +
            row.family +
            "</span></td>" +
            "<td>" +
            markCell(row.c1) +
            "</td>" +
            "<td>" +
            markCell(row.c2) +
            "</td>" +
            "<td>" +
            markCell(row.c3) +
            "</td>" +
            "<td>" +
            markCell(row.c4) +
            "</td>" +
            "<td>" +
            markCell(row.c5) +
            "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    function goToStep(stepNum) {
      if (stepNum < 1) stepNum = data.steps.length;
      if (stepNum > data.steps.length) stepNum = 1;
      activeStep = stepNum;
      updateStepUI();
    }

    function pause() {
      isPlaying = false;
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      updateStepUI();
    }

    function play() {
      pause();
      isPlaying = true;
      updateStepUI();
      playTimer = setInterval(function () {
        activeStep = activeStep >= data.steps.length ? 1 : activeStep + 1;
        updateStepUI();
      }, 2400);
    }

    function setMode(newMode) {
      mode = newMode === "tech" ? "tech" : "clear";
      var clearBtn = rootEl.querySelector('[data-tfm-toolbar] [data-mode="clear"]');
      var techBtn = rootEl.querySelector('[data-tfm-toolbar] [data-mode="tech"]');
      if (clearBtn) {
        clearBtn.classList.toggle("is-active", mode === "clear");
        clearBtn.setAttribute("aria-pressed", mode === "clear" ? "true" : "false");
      }
      if (techBtn) {
        techBtn.classList.toggle("is-active", mode === "tech");
        techBtn.setAttribute("aria-pressed", mode === "tech" ? "true" : "false");
      }
      updateStepUI();
    }

    var prevBtn = rootEl.querySelector("[data-tfm-prev]");
    var nextBtn = rootEl.querySelector("[data-tfm-next]");
    var playBtn = rootEl.querySelector("[data-tfm-play]");
    var clearBtn = rootEl.querySelector('[data-tfm-toolbar] [data-mode="clear"]');
    var techBtn = rootEl.querySelector('[data-tfm-toolbar] [data-mode="tech"]');

    if (prevBtn) prevBtn.addEventListener("click", function () { pause(); goToStep(activeStep - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { pause(); goToStep(activeStep + 1); });
    if (playBtn) playBtn.addEventListener("click", function () { isPlaying ? pause() : play(); });
    if (clearBtn) clearBtn.addEventListener("click", function () { setMode("clear"); });
    if (techBtn) techBtn.addEventListener("click", function () { setMode("tech"); });

    renderDiagramSvg();
    renderStepButtons();
    renderSotaTable();
    setMode("clear");

    return {
      goToStep: goToStep,
      play: play,
      pause: pause,
      setMode: setMode
    };
  }

  window.Portfolio.initTfmProtocol = function () {
    var root = document.getElementById("tfm-protocol");
    window.Portfolio.tfm = createTfmProtocol(root);
    return window.Portfolio.tfm;
  };
})();

