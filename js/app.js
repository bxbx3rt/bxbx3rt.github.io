/* ==========================================================================
   Orquestación principal: renderizado de secciones, filtros TWCAM,
   navegación activa, animaciones scroll y utilidades.
   ========================================================================== */

(function () {
  window.Portfolio = window.Portfolio || {};

  function renderHeroDossier() {
    var dl = document.getElementById("hero-dossier-list");
    if (!dl) return;
    var rows = window.Portfolio.DATA.profile.dossier;
    dl.innerHTML = rows
      .map(function (r) {
        return (
          '<div class="dossier-row">' +
          "<dt>" +
          r.label +
          "</dt>" +
          "<dd>" +
          r.value +
          "</dd>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderCvSection() {
    var data = window.Portfolio.DATA;
    var timelineEl = document.getElementById("cv-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = data.timeline
        .map(function (item) {
          var bullets = item.bullets
            .map(function (b) {
              return "<li>" + b + "</li>";
            })
            .join("");
          var isCurrent = item.kind && item.kind.indexOf("Actual") !== -1;
          var badge = item.badge || "··";
          return (
            '<article class="timeline-item' +
            (isCurrent ? " timeline-item--current" : "") +
            ' reveal-item">' +
            '<div class="timeline-item__head">' +
            '<span class="timeline-monogram' +
            (isCurrent ? " timeline-monogram--current" : "") +
            '" aria-hidden="true">' +
            badge +
            "</span>" +
            '<div class="timeline-item__heading">' +
            '<div class="timeline-item__top">' +
            '<span class="timeline-item__period">' +
            item.period +
            "</span>" +
            '<span class="timeline-item__kind' +
            (isCurrent ? " timeline-item__kind--current" : "") +
            '">' +
            item.kind +
            "</span>" +
            "</div>" +
            '<h3 class="timeline-item__role">' +
            item.role +
            "</h3>" +
            '<p class="timeline-item__org">' +
            item.org +
            "</p>" +
            "</div>" +
            "</div>" +
            '<ul class="timeline-item__bullets">' +
            bullets +
            "</ul>" +
            "</article>"
          );
        })
        .join("");
    }

    var skillsEl = document.getElementById("cv-skills");
    if (skillsEl) {
      skillsEl.innerHTML = data.skills
        .map(function (group) {
          var tags = group.items
            .map(function (t) {
              return '<span class="tag">' + t + "</span>";
            })
            .join("");
          return (
            '<div class="skill-group">' +
            '<span class="skill-group__label">' +
            group.label +
            "</span>" +
            '<div class="tag-list">' +
            tags +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    var credEl = document.getElementById("cv-credentials");
    if (credEl) {
      credEl.innerHTML = data.credentials
        .map(function (c) {
          return (
            "<li><span>" +
            c.name +
            '</span><span class="badge-code">' +
            c.code +
            "</span></li>"
          );
        })
        .join("");
    }
  }

  function initTwcamExplorer() {
    var grid = document.getElementById("twcam-grid");
    var filterBar = document.getElementById("twcam-filters");
    if (!grid || !filterBar) return;

    var items = window.Portfolio.DATA.twcam;
    var activeFilter = "all";

    function renderGrid() {
      var filtered =
        activeFilter === "all"
          ? items
          : items.filter(function (it) {
              return it.filter === activeFilter;
            });

      grid.innerHTML = filtered
        .map(function (it) {
          var tags = it.stack
            .map(function (s) {
              return '<span class="tag">' + s + "</span>";
            })
            .join("");
          var highlights = it.highlights
            .map(function (h) {
              return "<li>" + h + "</li>";
            })
            .join("");

          return (
            '<article class="course-card" data-course-id="' +
            it.id +
            '">' +
            '<div class="course-card__top">' +
            '<span class="course-card__code">' +
            it.code +
            "</span>" +
            '<span class="course-card__area">' +
            it.area +
            "</span>" +
            "</div>" +
            '<h3 class="course-card__title">' +
            it.title +
            "</h3>" +
            '<p class="course-card__summary">' +
            it.summary +
            "</p>" +
            '<div class="tag-list">' +
            tags +
            "</div>" +
            '<div class="course-card__details">' +
            "<ul>" +
            highlights +
            "</ul>" +
            "</div>" +
            '<div class="course-card__foot">' +
            '<button type="button" class="btn btn--sm btn--ghost" data-toggle-course="' +
            it.id +
            '" aria-expanded="false">Ver prácticas y entregables</button>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      grid.querySelectorAll("[data-toggle-course]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var card = btn.closest(".course-card");
          if (!card) return;
          var expanded = card.classList.toggle("is-expanded");
          btn.setAttribute("aria-expanded", expanded ? "true" : "false");
          btn.textContent = expanded ? "Ocultar detalles" : "Ver prácticas y entregables";
        });
      });
    }

    function setFilter(filter) {
      activeFilter = filter;
      filterBar.querySelectorAll("[data-filter]").forEach(function (btn) {
        var match = btn.getAttribute("data-filter") === filter;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
      renderGrid();
    }

    filterBar.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-filter"));
      });
    });

    window.Portfolio.setTwcamFilter = setFilter;
    renderGrid();
  }

  function renderProjectsSection() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    var list = window.Portfolio.DATA.projects;

    grid.innerHTML = list
      .map(function (p) {
        var tags = p.tags
          .map(function (t) {
            return '<span class="tag">' + t + "</span>";
          })
          .join("");

        if (p.featured) {
          return (
            '<article class="project-card project-card--featured reveal-item">' +
            "<div>" +
            '<div class="project-card__meta">' +
            p.meta +
            "</div>" +
            '<h3 class="project-card__title" style="margin: 8px 0 10px;">' +
            p.title +
            "</h3>" +
            '<p class="project-card__text" style="margin-bottom: 10px;">' +
            p.summary +
            "</p>" +
            '<p class="project-card__text" style="margin-bottom: 16px;">' +
            p.details +
            "</p>" +
            '<div class="tag-list">' +
            tags +
            "</div>" +
            "</div>" +
            '<div class="arch-compare">' +
            '<div class="arch-compare__row">' +
            '<div class="arch-compare__label">' +
            p.beforeLabel +
            "</div>" +
            "<div>" +
            p.beforeTech +
            "</div>" +
            "</div>" +
            '<div class="arch-compare__row">' +
            '<div class="arch-compare__label">' +
            p.afterLabel +
            "</div>" +
            '<div><strong>' +
            p.afterTech +
            "</strong></div>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        }

        var linkHtml = p.link
          ? '<p style="margin:4px 0 0;"><a href="' +
            p.link +
            '" target="_blank" rel="noopener noreferrer">' +
            p.linkLabel +
            " &rarr;</a></p>"
          : "";

        return (
          '<article class="project-card reveal-item">' +
          '<div class="project-card__meta">' +
          p.meta +
          "</div>" +
          '<h3 class="project-card__title">' +
          p.title +
          "</h3>" +
          '<p class="project-card__text">' +
          p.summary +
          "</p>" +
          '<p class="project-card__text">' +
          p.details +
          "</p>" +
          linkHtml +
          '<div class="tag-list" style="margin-top:auto;">' +
          tags +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function initNavigationAndProgress() {
    var progressBar = document.getElementById("reading-progress-bar");
    var navLinks = document.querySelectorAll("[data-nav-target]");
    var sections = Array.from(document.querySelectorAll("section[data-chapter]"));

    function updateProgressAndSpy() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct + "%";

      var currentId = sections.length ? sections[0].id : "";
      var marker = scrollTop + 140;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= marker) currentId = sec.id;
      });

      navLinks.forEach(function (link) {
        var target = link.getAttribute("data-nav-target");
        link.classList.toggle("is-active", target === currentId);
      });
    }

    window.addEventListener("scroll", updateProgressAndSpy, { passive: true });
    updateProgressAndSpy();

    /* Menú móvil */
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      drawer.querySelectorAll("a, button").forEach(function (el) {
        el.addEventListener("click", function () {
          drawer.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function initRevealAnimations() {
    var targets = document.querySelectorAll(".reveal-item, .reveal-rule");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach(function (el) {
      obs.observe(el);
    });
  }

  function initCopyEmail() {
    var btn = document.getElementById("copy-email-btn");
    var feedback = document.getElementById("copy-email-feedback");
    if (!btn || !feedback) return;

    btn.addEventListener("click", function () {
      var email = window.Portfolio.DATA.profile.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showFeedback).catch(showFeedback);
      } else {
        showFeedback();
      }
      function showFeedback() {
        feedback.classList.add("is-visible");
        setTimeout(function () {
          feedback.classList.remove("is-visible");
        }, 2400);
      }
    });
  }

  function initGithubRepos() {
    var grid = document.getElementById("github-repos-grid");
    var filterBar = document.getElementById("github-filters");
    if (!grid || !filterBar) return;

    var repos = window.Portfolio.DATA.githubRepos || [];
    var langColors = {
      "C++": "#F34B7D",
      Java: "#B07219",
      Python: "#3572A5",
      JavaScript: "#CA8A04"
    };
    var activeLang = "all";

    function render() {
      var list =
        activeLang === "all"
          ? repos
          : repos.filter(function (r) {
              return r.lang === activeLang;
            });

      grid.innerHTML = list
        .map(function (r) {
          var color = langColors[r.lang] || "#64748B";
          var filesHtml = (r.files || [])
            .map(function (f) {
              return '<span class="repo-file">' + f + "</span>";
            })
            .join("");

          return (
            '<article class="repo-card">' +
            '<div class="repo-card__top">' +
            '<span class="repo-lang"><span class="repo-lang__dot" style="background:' +
            color +
            '"></span>' +
            r.lang +
            "</span>" +
            '<span class="repo-year">' +
            r.year +
            "</span>" +
            "</div>" +
            '<h4 class="repo-card__name">' +
            '<a href="' +
            r.url +
            '" target="_blank" rel="noopener noreferrer">' +
            r.name +
            "</a>" +
            "</h4>" +
            '<p class="repo-card__desc">' +
            r.summary +
            "</p>" +
            '<div class="repo-files">' +
            filesHtml +
            "</div>" +
            '<div class="repo-card__foot">' +
            '<a class="repo-link" href="' +
            r.url +
            '" target="_blank" rel="noopener noreferrer">Ver código en GitHub &#8599;</a>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    function setFilter(lang) {
      activeLang = lang;
      filterBar.querySelectorAll("[data-gh-filter]").forEach(function (btn) {
        var match = btn.getAttribute("data-gh-filter") === lang;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
      render();
    }

    filterBar.querySelectorAll("[data-gh-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-gh-filter"));
      });
    });

    window.Portfolio.setGithubFilter = setFilter;
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeroDossier();
    renderCvSection();
    initTwcamExplorer();
    initGithubRepos();
    renderProjectsSection();
    window.Portfolio.initTfgSimulator();
    window.Portfolio.initTfmProtocol();
    window.Portfolio.initGuidedTour();
    initNavigationAndProgress();
    initRevealAnimations();
    initCopyEmail();
  });
})();

