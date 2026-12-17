/* ==========================================================================
   Médaille — Run Club Lille
   Données des sorties, tracés SVG, filtres, parallaxe & accessibilité
   ========================================================================== */

(() => {
  const RUNS = [
    {
      id: "citadelle-deule",
      type: "route",
      typeLabel: "Route · Soir",
      pace: "chill",
      paceLabel: "Chill & Intermédiaire",
      date: "Jeu. 17 déc · 19h15",
      title: "Boucle Citadelle & Quais de la Deûle",
      rdv: "RDV Esplanade du Champ de Mars (devant le pont)",
      distance: "8,0 km",
      elevation: "D+ 25 m",
      joinedCount: 18,
      description:
        "Une boucle roulante et ultra conviviale le long de la Deûle puis autour des remparts de la Citadelle. Idéale après le travail avec deux groupes d'allure.",
      tips: "Prends une petite frontale ou un gilet lumineux pour les portions boisées du parc.",
      pathD: "M 20 75 C 55 25, 110 25, 145 60 C 175 90, 225 85, 255 45 C 275 20, 290 60, 260 88 C 200 110, 80 105, 20 75 Z",
      startPoint: [20, 75],
      turnPoint: [255, 45]
    },
    {
      id: "mont-des-cats",
      type: "trail",
      typeLabel: "Trail · Week-end",
      pace: "intermediaire",
      paceLabel: "Tous niveaux",
      date: "Sam. 19 déc · 09h30",
      title: "Mont Noir & Mont des Cats",
      rdv: "RDV Covoit Gare Lille-Flandres (08h45) ou Boeschepe",
      distance: "15,0 km",
      elevation: "D+ 380 m",
      joinedCount: 14,
      description:
        "Nos sentiers favoris dans les Monts des Flandres : chemins creux, belles bosses pour jouer avec le cardio et vue panoramique avant le fromage/café au sommet.",
      tips: "Chaussures de trail conseillées (terrain gras en décembre) + coupe-vent léger.",
      pathD: "M 18 92 L 62 72 L 95 82 L 138 35 L 185 64 L 230 22 L 282 54 L 250 96 Z",
      startPoint: [18, 92],
      turnPoint: [230, 22]
    },
    {
      id: "vieux-lille-paves",
      type: "route",
      typeLabel: "Route · Soir",
      pace: "chill",
      paceLabel: "Chill / Débutants",
      date: "Mar. 22 déc · 19h00",
      title: "Social Run Vieux-Lille & Beffroi",
      rdv: "RDV Grand'Place (devant la Vieille Bourse)",
      distance: "6,5 km",
      elevation: "D+ 20 m",
      joinedCount: 24,
      description:
        "Le rendez-vous parfait pour découvrir Médaille : allure conversationnelle (6'30–7'00/km), zéro pression, passage par les ruelles pavées et boisson chaude à l'arrivée.",
      tips: "Zéro matériel spécifique requis. Sacs déposables au café partenaire dès 18h45.",
      pathD: "M 35 65 Q 85 20, 145 55 T 255 45 Q 280 75, 220 92 Q 125 102, 35 65 Z",
      startPoint: [35, 65],
      turnPoint: [255, 45]
    },
    {
      id: "terrils-loos",
      type: "trail",
      typeLabel: "Trail · Week-end",
      pace: "tempo",
      paceLabel: "Intermédiaire & Tempo",
      date: "Dim. 27 déc · 09h00",
      title: "Double Ascension des Terrils",
      rdv: "RDV Métro Porte des Postes (08h20 covoit) ou Loos-en-Gohelle",
      distance: "18,0 km",
      elevation: "D+ 440 m",
      joinedCount: 11,
      description:
        "Une sortie nature atypique sur les terrils jumeaux classés UNESCO : montées franches, descentes joueuses en schiste et vue à 360° sur toute la plaine.",
      tips: "Gourde de 500 ml recommandée et bonnes semelles accrocheuses.",
      pathD: "M 16 98 L 70 92 L 112 24 L 154 88 L 198 18 L 246 84 L 286 92",
      startPoint: [16, 98],
      turnPoint: [198, 18]
    },
    {
      id: "lebas-wazemmes",
      type: "route",
      typeLabel: "Route · Soir",
      pace: "tempo",
      paceLabel: "Intermédiaire & Tempo",
      date: "Jeu. 31 déc · 18h30",
      title: "Parc J.-B. Lebas & Boucle Wazemmes",
      rdv: "RDV Entrée Nord du Parc Jean-Baptiste Lebas",
      distance: "9,0 km",
      elevation: "D+ 30 m",
      joinedCount: 16,
      description:
        "Un parcours urbain dynamique entre parcs, boulevards et grandes allées pour relancer la foulée avant le réveillon. Deux sous-groupes d'allure.",
      tips: "Tenue visible de nuit et hydratation légère après la séance.",
      pathD: "M 28 85 C 45 30, 115 18, 155 48 C 195 78, 250 25, 278 58 C 292 88, 210 105, 130 92 Z",
      startPoint: [28, 85],
      turnPoint: [278, 58]
    },
    {
      id: "foret-phalempin",
      type: "trail",
      typeLabel: "Trail · Week-end",
      pace: "chill",
      paceLabel: "Chill & Découverte Trail",
      date: "Sam. 2 jan · 09h30",
      title: "Sentiers de la Forêt de Phalempin",
      rdv: "RDV Gare de Phalempin (TER 18 min depuis Lille) ou covoit",
      distance: "12,0 km",
      elevation: "D+ 110 m",
      joinedCount: 19,
      description:
        "La porte d'entrée idéale vers le trail : sous-bois larges, faux-plats doux et zéro technicité piègeuse. Parfait pour tester ses nouvelles baskets.",
      tips: "Accessible en TER directement depuis Lille-Flandres.",
      pathD: "M 24 64 C 70 22, 128 88, 180 40 C 228 16, 272 52, 266 84 C 220 106, 86 98, 24 64 Z",
      startPoint: [24, 64],
      turnPoint: [180, 40]
    }
  ];

  // Stockage sûr des inscriptions
  const STORAGE_KEY = "medaille_joined_runs_v1";
  const loadJoined = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };
  const saveJoined = (ids) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore si stockage indisponible
    }
  };

  let joinedRuns = new Set(loadJoined());
  let activeType = "all";
  let activePace = "all";
  let currentModalRunId = null;
  let lastFocusedTrigger = null;

  // Éléments DOM
  const runsGrid = document.getElementById("runs-grid");
  const runsEmpty = document.getElementById("runs-empty");
  const typeButtons = document.querySelectorAll("[data-filter-type]");
  const paceSelect = document.getElementById("pace-filter");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const modal = document.getElementById("run-modal");
  const modalMeta = document.getElementById("modal-meta");
  const modalTitle = document.getElementById("modal-title");
  const modalRdv = document.getElementById("modal-rdv");
  const modalStats = document.getElementById("modal-stats");
  const modalMapSvg = document.getElementById("modal-map-svg");
  const modalDesc = document.getElementById("modal-desc");
  const modalTips = document.getElementById("modal-tips");
  const modalRsvpBtn = document.getElementById("modal-rsvp-btn");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCloseSecondary = document.getElementById("modal-close-secondary");

  // Génération du SVG de tracé (clin d'œil JustPhilRide)
  function buildRouteSvg(run, detailed = false) {
    const strokeColor = run.type === "trail" ? "#FF6B42" : "#FC03B1";
    const [sx, sy] = run.startPoint;
    const [tx, ty] = run.turnPoint;
    const height = detailed ? 160 : 74;

    return `
      <svg viewBox="0 0 310 116" height="${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tracé schématique du parcours ${run.title}">
        <defs>
          <pattern id="grid-${run.id}-${detailed ? "d" : "m"}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#242C26" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="310" height="116" rx="8" fill="#0D100E"/>
        <rect width="310" height="116" rx="8" fill="url(#grid-${run.id}-${detailed ? "d" : "m"})"/>
        <path d="${run.pathD}" stroke="${strokeColor}" stroke-width="${detailed ? 4.5 : 3.5}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${sx}" cy="${sy}" r="${detailed ? 7 : 5}" fill="#F5F3EC" stroke="#0D100E" stroke-width="2"/>
        <circle cx="${tx}" cy="${ty}" r="${detailed ? 7 : 5}" fill="${strokeColor}" stroke="#0D100E" stroke-width="2"/>
        ${detailed ? `<text x="${sx + 10}" y="${Math.max(18, sy - 8)}" fill="#F5F3EC" font-family="Space Mono, monospace" font-size="9">DÉPART</text>` : ""}
      </svg>
    `;
  }

  function renderRuns() {
    if (!runsGrid) return;

    const filtered = RUNS.filter((run) => {
      const matchType = activeType === "all" || run.type === activeType;
      const paceLabelLower = run.paceLabel.toLowerCase();
      const matchPace =
        activePace === "all" ||
        run.pace === activePace ||
        paceLabelLower.includes("tous") ||
        (activePace === "intermediaire" && paceLabelLower.includes("intermédiaire"));
      return matchType && matchPace;
    });

    runsGrid.innerHTML = "";
    runsEmpty.hidden = filtered.length > 0;

    filtered.forEach((run) => {
      const isJoined = joinedRuns.has(run.id);
      const count = run.joinedCount + (isJoined ? 1 : 0);
      const tagClass = run.type === "trail" ? "tag-coral" : "tag-volt";

      const card = document.createElement("article");
      card.className = "run-card";
      card.innerHTML = `
        <div>
          <div class="run-card-top">
            <span class="tag ${tagClass}">${run.typeLabel}</span>
            <span class="run-date">${run.date}</span>
          </div>
          <h3 class="run-title">${run.title}</h3>
          <p class="run-rdv">${run.rdv}</p>
          <div class="run-specs">
            <span class="spec-chip">${run.distance}</span>
            <span class="spec-chip">${run.elevation}</span>
            <span class="spec-chip">${run.paceLabel}</span>
          </div>
        </div>
        <div>
          <div class="run-mini-map">
            ${buildRouteSvg(run, false)}
          </div>
          <div class="run-card-actions">
            <button type="button" class="btn-rsvp ${isJoined ? "is-joined" : ""}" data-rsvp-id="${run.id}" aria-pressed="${isJoined}">
              ${isJoined ? `Inscrit·e ✓ (${count})` : `Je viens · ${count} coureurs`}
            </button>
            <button type="button" class="btn-map-detail" data-detail-id="${run.id}">
              Voir le tracé
            </button>
          </div>
        </div>
      `;
      runsGrid.appendChild(card);
    });
  }

  function toggleRsvp(runId) {
    if (joinedRuns.has(runId)) {
      joinedRuns.delete(runId);
    } else {
      joinedRuns.add(runId);
    }
    saveJoined([...joinedRuns]);
    renderRuns();
    if (currentModalRunId === runId) {
      updateModalRsvpButton(runId);
    }
  }

  function updateModalRsvpButton(runId) {
    const run = RUNS.find((r) => r.id === runId);
    if (!run || !modalRsvpBtn) return;
    const isJoined = joinedRuns.has(runId);
    const count = run.joinedCount + (isJoined ? 1 : 0);
    modalRsvpBtn.textContent = isJoined
      ? `Tu es inscrit·e ✓ (${count} coureurs)`
      : `Je m’inscris gratuitement (${count} coureurs)`;
    modalRsvpBtn.setAttribute("aria-pressed", String(isJoined));
  }

  function openModal(runId, triggerEl) {
    const run = RUNS.find((r) => r.id === runId);
    if (!run || !modal) return;

    currentModalRunId = runId;
    lastFocusedTrigger = triggerEl || null;
    const tagClass = run.type === "trail" ? "tag-coral" : "tag-volt";

    modalMeta.innerHTML = `
      <span class="tag ${tagClass}">${run.typeLabel}</span>
      <span class="pill pill-dark">${run.date}</span>
    `;
    modalTitle.textContent = run.title;
    modalRdv.textContent = run.rdv;
    modalStats.textContent = `${run.distance} · ${run.elevation} · ${run.paceLabel}`;
    modalMapSvg.innerHTML = buildRouteSvg(run, true);
    modalDesc.textContent = run.description;
    modalTips.innerHTML = `<strong>Bon à savoir :</strong> ${run.tips}`;
    updateModalRsvpButton(runId);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    currentModalRunId = null;
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  // Événements Calendrier
  typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeType = btn.dataset.filterType;
      typeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderRuns();
    });
  });

  if (paceSelect) {
    paceSelect.addEventListener("change", () => {
      activePace = paceSelect.value;
      renderRuns();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      activeType = "all";
      activePace = "all";
      if (paceSelect) paceSelect.value = "all";
      typeButtons.forEach((b) => {
        const isAll = b.dataset.filterType === "all";
        b.classList.toggle("is-active", isAll);
        b.setAttribute("aria-pressed", String(isAll));
      });
      renderRuns();
    });
  }

  if (runsGrid) {
    runsGrid.addEventListener("click", (event) => {
      const rsvpBtn = event.target.closest("[data-rsvp-id]");
      if (rsvpBtn) {
        toggleRsvp(rsvpBtn.dataset.rsvpId);
        return;
      }
      const detailBtn = event.target.closest("[data-detail-id]");
      if (detailBtn) {
        openModal(detailBtn.dataset.detailId, detailBtn);
      }
    });
  }

  if (modalRsvpBtn) {
    modalRsvpBtn.addEventListener("click", () => {
      if (currentModalRunId) toggleRsvp(currentModalRunId);
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalCloseSecondary) modalCloseSecondary.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  // Menu mobile accessible
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
    );
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setMobileMenu(false);
    }
  });

  // Surlignage du lien actif au scroll
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main > section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Effet parallaxe doux sur la grille lookbook (inspiré Quechua SS25)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const parallaxEls = document.querySelectorAll("[data-parallax]");

  function updateParallax() {
    if (prefersReducedMotion.matches || window.innerWidth < 768) {
      parallaxEls.forEach((el) => {
        el.style.transform = "";
      });
      return;
    }

    const viewportCenter = window.innerHeight / 2;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0");
      const rect = el.getBoundingClientRect();
      const elCenter = rect.top + rect.height / 2;
      const offset = (elCenter - viewportCenter) * speed;
      const clamped = Math.max(-24, Math.min(24, offset));
      el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    });
  }

  if (parallaxEls.length) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateParallax();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
  }

  // Formulaire de contact
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !email.includes("@") || !message) {
        formFeedback.className = "form-feedback is-error";
        formFeedback.textContent =
          "Merci de renseigner ton prénom, un email valide et un petit mot avant d’envoyer.";
        return;
      }

      formFeedback.className = "form-feedback is-success";
      formFeedback.textContent = `Merci ${name} ! Ton message est bien noté. On te répond vite pour ta prochaine sortie à Lille.`;
      contactForm.reset();
    });
  }

  // Rendu initial
  renderRuns();
})();
