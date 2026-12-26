/* ==========================================================================
   Visita Guiada Interactiva — 7 paradas no bloqueantes
   Conecta scroll suave, marco de enfoque y control de los simuladores.
   ========================================================================== */

(function () {
  window.Portfolio = window.Portfolio || {};

  var STOPS = [
    {
      target: "#portada-ficha",
      scrollTarget: "#portada",
      title: "Quién soy y enfoque técnico",
      text: "Soy Roberto Soria Casanova, graduado en Ingeniería Telemática (ETSE-UV) y estudiante del Máster TWCAM. Esta web resume mi recorrido real en sistemas Linux, seguridad y desarrollo web.",
      onEnter: function () {}
    },
    {
      target: "#cv-timeline",
      scrollTarget: "#trayectoria",
      title: "Sibuk (Paradox), Laberit (PAI) y fintech",
      text: "Actualmente desarrollo Paradox, una VPN post-cuántica en Sibuk (desde el 7 de enero). Anteriormente trabajé como desarrollador Java en Laberit para PAI (Plataforma Autonómica de Interoperabilidad de la Generalitat Valenciana) y en F1-Connecting (fintech Linux/SSH/ISO 8583).",
      onEnter: function () {}
    },
    {
      target: "#tfg-simulator",
      scrollTarget: "#tfg",
      title: "TFG (9/10): ¿Protege realmente Linux inmutable?",
      text: "He seleccionado la cadena crítica C4 (Dirty Frag): observa cómo los 4 sistemas mutables sufren compromiso total (uid=0), mientras Silverblue y Aeon detienen la escalada y mantienen el sistema intacto.",
      onEnter: function () {
        if (window.Portfolio.tfg) {
          window.Portfolio.tfg.selectChain("C4", true);
        }
      }
    },
    {
      target: "#twcam-grid",
      scrollTarget: "#master",
      title: "Qué hago en el Máster TWCAM",
      text: "Aquí puedes filtrar mis trabajos reales del máster: filtros SLA en Jakarta EE con JMeter, benchmark IEEE de códecs (AV1/VP9/HEVC), redes SDN Ryu/OpenFlow, Angular, D3.js y testing.",
      onEnter: function () {
        if (window.Portfolio.setTwcamFilter) {
          window.Portfolio.setTwcamFilter("all");
        }
      }
    },
    {
      target: "#tfm-protocol",
      scrollTarget: "#tfm",
      title: "Próximo TFM: ejecución segura sin confiar a ciegas",
      text: "He activado el flujo en vivo: el backend firma solo el ID con Ed25519 por socket Unix, el ejecutor verifica el hash H(T) y lanza el proceso con execve en un usuario efímero job-<id> sin dejar residuos.",
      onEnter: function () {
        if (window.Portfolio.tfm) {
          window.Portfolio.tfm.goToStep(2);
          window.Portfolio.tfm.play();
        }
      }
    },
    {
      target: "#github-repos-grid",
      scrollTarget: "#proyectos",
      title: "Repositorios en GitHub y proyectos propios",
      text: "He integrado tus 8 repositorios públicos de @bxbx3rt (PasswordManager en C++ con SHA-256, Client-Server-in-java, Website-Osint-Workspace, Qr-Logger...) junto al bot migrado a Cloudflare Workers + D1, la AdR ante la DANA, Medialab y ETSECutats.",
      onEnter: function () {
        if (window.Portfolio.tfm) {
          window.Portfolio.tfm.pause();
        }
        if (window.Portfolio.setGithubFilter) {
          window.Portfolio.setGithubFilter("all");
        }
      }
    },
    {
      target: "#contacto-card",
      scrollTarget: "#contacto",
      title: "Fin del recorrido — Explora a tu ritmo",
      text: "Ya conoces lo esencial. Puedes seguir probando las 5 cadenas del TFG, el diagrama de 8 pasos del TFM o escribirme directamente si quieres colaborar.",
      onEnter: function () {}
    }
  ];

  function createGuidedTour() {
    var hud = document.getElementById("tour-hud");
    var spotlight = document.getElementById("tour-spotlight");
    if (!hud || !spotlight) return null;

    var stepLabel = hud.querySelector("[data-tour-step]");
    var titleEl = hud.querySelector("[data-tour-title]");
    var textEl = hud.querySelector("[data-tour-text]");
    var progressBar = hud.querySelector("[data-tour-progress]");
    var prevBtn = hud.querySelector("[data-tour-prev]");
    var nextBtn = hud.querySelector("[data-tour-next]");
    var closeBtn = hud.querySelector("[data-tour-close]");

    var isOpen = false;
    var index = 0;

    function positionSpotlight() {
      if (!isOpen) {
        spotlight.classList.remove("is-visible");
        return;
      }
      var stop = STOPS[index];
      var el = document.querySelector(stop.target);
      if (!el) {
        spotlight.classList.remove("is-visible");
        return;
      }
      var rect = el.getBoundingClientRect();
      var pad = 8;
      var top = Math.max(72, rect.top - pad);
      var bottom = Math.min(window.innerHeight - 10, rect.bottom + pad);
      var height = bottom - top;
      if (height < 24) {
        spotlight.classList.remove("is-visible");
        return;
      }
      spotlight.style.top = top + "px";
      spotlight.style.left = Math.max(8, rect.left - pad) + "px";
      spotlight.style.width = Math.min(window.innerWidth - 16, rect.width + pad * 2) + "px";
      spotlight.style.height = height + "px";
      spotlight.classList.add("is-visible");
    }

    function renderStop() {
      var stop = STOPS[index];
      if (stepLabel) stepLabel.textContent = "Parada 0" + (index + 1) + " / 0" + STOPS.length;
      if (titleEl) titleEl.textContent = stop.title;
      if (textEl) textEl.textContent = stop.text;
      if (progressBar) progressBar.style.width = ((index + 1) / STOPS.length) * 100 + "%";
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.textContent = index === STOPS.length - 1 ? "Finalizar" : "Siguiente →";

      var scrollEl = document.querySelector(stop.scrollTarget || stop.target);
      if (scrollEl) {
        scrollEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (typeof stop.onEnter === "function") {
        stop.onEnter();
      }

      setTimeout(positionSpotlight, 380);
    }

    function start(startIdx) {
      index = typeof startIdx === "number" ? startIdx : 0;
      isOpen = true;
      hud.classList.add("is-open");
      hud.setAttribute("aria-hidden", "false");
      renderStop();
    }

    function close() {
      isOpen = false;
      hud.classList.remove("is-open");
      hud.setAttribute("aria-hidden", "true");
      spotlight.classList.remove("is-visible");
      if (window.Portfolio.tfm) {
        window.Portfolio.tfm.pause();
      }
    }

    function next() {
      if (index >= STOPS.length - 1) {
        close();
        return;
      }
      index += 1;
      renderStop();
    }

    function prev() {
      if (index <= 0) return;
      index -= 1;
      renderStop();
    }

    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);
    if (closeBtn) closeBtn.addEventListener("click", close);

    document.querySelectorAll("[data-start-tour]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        start(0);
      });
    });

    window.addEventListener("scroll", positionSpotlight, { passive: true });
    window.addEventListener("resize", positionSpotlight, { passive: true });
    document.addEventListener("keydown", function (ev) {
      if (!isOpen) return;
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowRight") next();
      else if (ev.key === "ArrowLeft") prev();
    });

    return { start: start, close: close, next: next, prev: prev };
  }

  window.Portfolio.initGuidedTour = function () {
    window.Portfolio.tour = createGuidedTour();
    return window.Portfolio.tour;
  };
})();

