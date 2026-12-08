/**
 * ============================================================================
 * RENDERING ENGINE & ACCESSIBLE INTERACTIONS
 * Reads window.PORTFOLIO_CONFIG and renders the scrapbook portfolio.
 * ============================================================================
 */
(() => {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG;
  const icons = window.PORTFOLIO_ICONS;
  if (!cfg || !icons) return;

  const STORAGE_LANG_KEY = "stephen_portfolio_lang";
  let lang = cfg.defaultLang || "vi";
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "vi" || saved === "en") lang = saved;
  } catch {
    // localStorage unavailable under restricted file:// contexts
  }

  let activeCategory = "";
  let marqueePaused = false;
  let menuOpen = false;
  let modalIndex = null;
  let lastDraftBody = "";

  const rootEl = document.getElementById("portfolio-root");
  const dialogEl = document.getElementById("case-study-dialog");
  if (!rootEl || !dialogEl) return;

  const flagships = Array.isArray(cfg.flagshipProjects) ? cfg.flagshipProjects : [];
  const allProjects = [...flagships, ...(cfg.projects || [])].filter(Boolean);
  const categories = Array.from(new Set((cfg.projects || []).map((p) => p.category)));

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const t = (val) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[lang] ?? val.vi ?? val.en ?? "";
    }
    return val ?? "";
  };

  const ui = () => cfg.ui[lang] || cfg.ui.vi;

  // Accessible polite live-region announcer (single instance per page)
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.appendChild(announcer);
  let announceTimer = 0;
  let announcedField = null;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error || "");
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 450);
  };

  // Sync aria-invalid with :user-invalid / fallback state
  const supportsUserInvalid =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("selector(:user-invalid)");
  const dirtyMap = new WeakMap();
  const flaggedSet = new WeakSet();
  const announcedSet = new WeakSet();

  const syncFieldAria = (el, shouldAnnounce = false) => {
    if (!el || !el.matches?.("input, select, textarea")) return;
    const isInvalid = supportsUserInvalid
      ? el.matches(":user-invalid")
      : el.classList.contains("user-invalid-fallback");

    if (isInvalid) {
      if (shouldAnnounce && !announcedSet.has(el)) {
        announceError(el);
        announcedSet.add(el);
      }
      el.setAttribute("aria-invalid", "true");
      linkError(el, true);
      flaggedSet.add(el);
    } else if (flaggedSet.has(el) || el.getAttribute("aria-invalid") !== "true") {
      el.setAttribute("aria-invalid", "false");
      linkError(el, false);
      flaggedSet.delete(el);
      announcedSet.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = "";
      }
    }
  };

  const bindFormValidation = (form) => {
    if (!form) return;
    const fields = form.querySelectorAll("input, select, textarea");
    fields.forEach((el) => el.setAttribute("aria-invalid", "false"));

    const updateFallback = (input) => {
      const valid = input.validity.valid;
      input.classList.toggle("user-invalid-fallback", !valid);
      input.classList.toggle("user-valid-fallback", valid);
      syncFieldAria(input, true);
    };

    form.addEventListener(
      "blur",
      (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        if (!supportsUserInvalid) {
          const st = dirtyMap.get(input) || { interacted: false, blurred: false };
          st.blurred = true;
          dirtyMap.set(input, st);
          if (st.interacted) updateFallback(input);
        } else {
          syncFieldAria(input, true);
        }
      },
      true
    );

    form.addEventListener("input", (e) => {
      const input = e.target;
      if (!input.checkValidity) return;
      if (!supportsUserInvalid) {
        const st = dirtyMap.get(input) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyMap.set(input, st);
        if (st.blurred) updateFallback(input);
      } else if (input.hasAttribute("aria-invalid")) {
        syncFieldAria(input, false);
      }
    });

    form.addEventListener(
      "change",
      (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        if (!supportsUserInvalid) updateFallback(input);
        else syncFieldAria(input, true);
      },
      true
    );

    form.addEventListener(
      "invalid",
      (e) => {
        const input = e.target;
        announcedSet.add(input);
        if (!supportsUserInvalid) {
          dirtyMap.set(input, { interacted: true, blurred: true });
          updateFallback(input);
        } else {
          syncFieldAria(input, false);
        }
      },
      true
    );

    form.addEventListener("reset", () => {
      window.setTimeout(() => {
        fields.forEach((el) => {
          dirtyMap.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          syncFieldAria(el, false);
        });
      });
    });
  };

  // Top-layer <dialog> exit animation probe (modern-web-guidance: animate-to-from-top-layer)
  let supportsDisplayTransition;
  const canTransitionDisplay = () => {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  };

  const supportsTopLayerExit = () =>
    Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());

  const closeTopLayer = async (el) => {
    if (!el.open || el.hasAttribute("data-closing")) return;
    if (!supportsTopLayerExit()) {
      el.setAttribute("data-closing", "");
      const animations = typeof el.getAnimations === "function" ? el.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 450))
        ]);
      }
      if (!el.hasAttribute("data-closing")) return;
      el.removeAttribute("data-closing");
    }
    el.close();
  };

  // Build Hero Word rows with decorative crimson O dot
  const renderHeroWord = (word) => {
    const letters = Array.from(word.toUpperCase());
    const mid = Math.floor(letters.length / 2);
    const rows = letters.length <= 5 ? [letters] : [letters.slice(0, mid), letters.slice(mid)];
    let idx = 0;
    let dotUsed = false;
    return rows
      .map((row, rIdx) => {
        const spans = row
          .map((ch) => {
            const i = idx++;
            if (!dotUsed && rIdx === 0 && ch === "O") {
              dotUsed = true;
              return `<span class="sb-ltr-dot" style="--i:${i}"></span>`;
            }
            return `<span class="sb-ltr" style="--i:${i}">${esc(ch)}</span>`;
          })
          .join("");
        return `<span class="sb-row" aria-hidden="true">${spans}</span>`;
      })
      .join("");
  };

  const renderProjectCard = (p, idx) => {
    const rot = [-2.2, 1.6, -1.2, 2.0, -1.5, 1.8][idx % 6];
    const tapeRot = [-4, 3, -3, 2][idx % 4];
    const isTape = idx % 2 === 0;
    const globalIndex = allProjects.findIndex((item) => item.id === p.id);
    const badge = t(p.mediaBadge);
    return `
      <div class="sb-pitem" style="--d:${idx}">
        <article class="sb-pcard" style="--r:${rot}deg;--tr:${tapeRot}deg">
          ${isTape ? '<span class="sb-tape" aria-hidden="true"></span>' : '<span class="sb-pin" aria-hidden="true"></span>'}
          <div class="sb-cover" style="background:${esc(p.color || "#202A40")}">
            <img src="${esc(p.image)}" alt="${esc(p.title)} — ${esc(t(p.summary))}" loading="lazy">
            ${badge ? `<span class="sb-media-badge">${esc(badge)}</span>` : ""}
            <span class="sb-peek" aria-hidden="true">${esc(ui().peekCard)}</span>
          </div>
          <div class="sb-meta">
            <div>
              <h3>${esc(p.title)}</h3>
              <p>${esc(t(p.summary))}</p>
            </div>
            <span class="sb-go" aria-hidden="true">${icons.goArrow}</span>
          </div>
          <button
            class="sb-pc-btn"
            type="button"
            data-open-project="${globalIndex}"
            aria-label="${esc(ui().openCaseStudy)}: ${esc(p.title)}"
          ></button>
        </article>
      </div>
    `;
  };

  const renderPage = () => {
    const u = ui();
    const p = cfg.profile;
    const h = cfg.hero;
    const year = new Date().getFullYear();

    document.documentElement.lang = lang;
    document.title = t(cfg.meta.title);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(cfg.meta.description));

    const brandParts = p.brandName.trim().split(/\s+/);
    const brandFirst = brandParts.slice(0, -1).join(" ");
    const brandLast = brandParts[brandParts.length - 1];

    const todoHtml = t(h.todoItems)
      .map((item) => {
        const done = /[✓✔]\s*$/.test(item);
        const clean = item.replace(/\s*[✓✔]\s*$/, "");
        return done ? `<li><s>${esc(clean)}</s> ✓</li>` : `<li>${esc(clean)}</li>`;
      })
      .join("");

    const filteredProjects = activeCategory
      ? cfg.projects.filter((item) => item.category === activeCategory)
      : cfg.projects;

    const topMarqItems = [...cfg.marquee.top, ...cfg.marquee.top]
      .map((item) => `<span>${esc(item)}</span>${icons.star}`)
      .join("");
    const botMarqList = t(cfg.marquee.bottom);
    const botMarqItems = [...botMarqList, ...botMarqList]
      .map((item) => `<span>${esc(item)}</span><span aria-hidden="true">✦</span>`)
      .join("");

    const socialLinks = [...cfg.socials];
    if (p.zaloUrl) socialLinks.push({ id: "zalo", label: "Zalo", url: p.zaloUrl });
    if (p.phone) socialLinks.push({ id: "phone", label: p.phone, url: `tel:${p.phone.replace(/[^\d+]/g, "")}` });

    const ctaLines = u.contactTitle.split("\n");
    const ctaTitleHtml = ctaLines
      .map((line, i) => {
        if (i === ctaLines.length - 1 && line.endsWith("?")) {
          return `${esc(line.slice(0, -1))}<span class="sb-q">?</span>`;
        }
        return esc(line);
      })
      .join("<br>");

    rootEl.innerHTML = `
      <a class="skip-link" href="#sb-main">${esc(u.skipToMain)}</a>
      <div class="sb-root" style="--accent: ${esc(cfg.theme.accent)};">
        <div class="sb-progress" aria-hidden="true"></div>
        <svg class="sb-grain" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <filter id="sbGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"></feTurbulence>
            <feColorMatrix type="saturate" values="0"></feColorMatrix>
          </filter>
          <rect width="100%" height="100%" filter="url(#sbGrain)" opacity="0.5"></rect>
        </svg>
        <svg width="0" height="0" aria-hidden="true" style="position:absolute">
          <filter id="sbInk">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="n"></feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
          </filter>
        </svg>

        <div class="sb-tf" id="sb-top">
          <header class="sb-nav ${menuOpen ? "sb-open" : ""}" id="sb-header">
            <div class="sb-wrap sb-nav-in">
              <a class="sb-logo" href="#sb-top">
                <b>${esc(p.brandName)}</b>
                <span>${esc(u.subBrand)}</span>
              </a>

              <nav aria-label="Main navigation" class="sb-nav-box" id="sb-nav-box">
                <ul class="sb-nav-links">
                  <li><a class="sb-cur" href="#sb-top" data-nav-section="sb-top">${esc(u.nav.home)}</a></li>
                  <li><a href="#sb-about" data-nav-section="sb-about">${esc(u.nav.about)}</a></li>
                  <li><a href="#sb-stack" data-nav-section="sb-stack">${esc(u.nav.stack)}</a></li>
                  <li><a href="#sb-work" data-nav-section="sb-work">${esc(u.nav.work)}</a></li>
                  <li><a href="#sb-services" data-nav-section="sb-services">${esc(u.nav.services)}</a></li>
                  <li><a href="#sb-process" data-nav-section="sb-process">${esc(u.nav.process)}</a></li>
                  <li><a href="#sb-contact" data-nav-section="sb-contact">${esc(u.nav.contact)}</a></li>
                </ul>
                <div class="sb-nav-actions">
                  <button
                    type="button"
                    class="sb-lang-btn"
                    id="sb-lang-toggle"
                    aria-label="${esc(u.langLabel)}"
                  >${lang === "vi" ? "VI / EN" : "EN / VI"}</button>
                  <a class="sb-btn-sketch" href="#sb-contact">
                    ${esc(u.navCta)} ${icons.arrowRight}
                  </a>
                </div>
              </nav>

              <button
                class="sb-burger"
                type="button"
                id="sb-burger-btn"
                aria-label="${esc(menuOpen ? u.menuClose : u.menuOpen)}"
                aria-expanded="${menuOpen ? "true" : "false"}"
                aria-controls="sb-nav-box"
              ><i></i></button>
            </div>
          </header>

          <main id="sb-main">
            <section class="sb-hero" id="sb-hero" aria-label="${esc(p.fullName)}">
              <div class="sb-stage">
                <svg class="sb-string" viewBox="0 0 1200 760" aria-hidden="true">
                  <path class="sb-ghost" d="M70 210 C 160 150, 220 150, 300 175"></path>
                  <path pathLength="1" d="M215 438 C 170 370, 220 300, 265 258 C 295 222, 282 196, 300 175 C 460 70, 700 30, 885 68 C 990 92, 965 205, 1035 308"></path>
                </svg>

                <div class="sb-st sb-word-w" style="--x:600;--y:118;--dp:-0.35">
                  <h1 class="sb-word sb-ink" style="--fit:1" aria-label="${esc(h.word)} – ${esc(p.fullName)}, ${esc(t(p.role))}">
                    ${renderHeroWord(h.word)}
                  </h1>
                </div>

                <div class="sb-st sb-pin-w" style="--x:287;--y:162;--dp:0.8" aria-hidden="true">
                  <span class="sb-pin" style="--dl:1.1s"></span>
                </div>
                <div class="sb-st sb-pin-w" style="--x:1022;--y:295;--dp:0.9" aria-hidden="true">
                  <span class="sb-pin sb-blue" style="--dl:1.2s"></span>
                </div>

                <div class="sb-st sb-role" style="--y:548;--dp:0.2">
                  <span class="sb-hand">${esc(t(p.role))}</span>
                  <svg viewBox="0 0 330 26" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M6 16 C 80 6, 170 8, 322 12 M40 22 C 120 16, 210 18, 290 19"></path>
                  </svg>
                </div>

                <div class="sb-st sb-n1" style="--x:780;--y:52;--dp:1">
                  <div class="sb-note sb-n-yellow" style="--w:234;--h:118;--r:7deg;--dl:.6s">
                    <span class="sb-pin" aria-hidden="true"></span>
                    <div class="sb-name">${esc(brandFirst)} <em>${esc(brandLast)}</em></div>
                    <small>${esc(t(h.noteIdentitySub))}</small>
                  </div>
                </div>

                <div class="sb-st sb-n3" style="--x:186;--y:250;--dp:0.8">
                  <div class="sb-note sb-n-yellow" style="--w:168;--h:128;--r:-11deg;--dl:.75s">
                    <span class="sb-pin" aria-hidden="true"></span>
                    <div>${esc(t(h.todoTitle))}</div>
                    <ul>${todoHtml}</ul>
                  </div>
                </div>

                <div class="sb-st sb-n2" style="--x:110;--y:428;--dp:1.1">
                  <div class="sb-note sb-n-blue" style="--w:212;--h:136;--r:-6deg;--dl:.9s">
                    <span class="sb-pin" aria-hidden="true"></span>
                    <div>“${esc(t(h.quote))}”</div>
                    <small>— ${esc(t(h.quoteBy))}</small>
                  </div>
                </div>

                <div class="sb-st sb-n4" style="--x:952;--y:300;--dp:0.9">
                  <div class="sb-note sb-n-pink" style="--w:176;--h:140;--r:5deg;--dl:1.05s">
                    <span class="sb-pin sb-blue" aria-hidden="true"></span>
                    <div class="sb-big">${esc(t(h.statusTitle))}</div>
                    <small>${esc(t(h.statusSub))}</small>
                  </div>
                </div>

                <div class="sb-st sb-anno a1" style="--x:20;--y:64;--dp:0.5">
                  <div class="sb-anno-in" style="--dl:1.3s">
                    <b>${esc(t(h.annotations[0].title))}</b>
                    <p>${esc(t(h.annotations[0].text))}</p>
                    <svg viewBox="0 0 90 60" aria-hidden="true"><path d="M8 6 C 20 40, 50 52, 82 46 M70 36 L 83 46 L 70 55"></path></svg>
                  </div>
                </div>

                <div class="sb-st sb-anno a2" style="--x:10;--y:580;--dp:0.5">
                  <div class="sb-anno-in" style="--dl:1.45s">
                    <svg viewBox="0 0 90 60" aria-hidden="true" style="margin:0 0 4px 120px"><path d="M10 54 C 30 20, 60 10, 84 8 M72 2 L 84 8 L 74 18"></path></svg>
                    <b>${esc(t(h.annotations[1].title))}</b>
                    <p>${esc(t(h.annotations[1].text))}</p>
                  </div>
                </div>

                <div class="sb-st sb-anno a3" style="--x:920;--y:462;--dp:0.5">
                  <div class="sb-anno-in" style="--dl:1.6s">
                    <svg viewBox="0 0 90 60" aria-hidden="true"><path d="M80 54 C 60 30, 40 14, 10 8 M22 0 L 9 8 L 20 18"></path></svg>
                    <b>${esc(t(h.annotations[2].title))}</b>
                    <p>${esc(t(h.annotations[2].text))}</p>
                  </div>
                </div>

                <div class="sb-st sb-badge" style="--x:1040;--y:60;--dp:0.6" aria-hidden="true">
                  <svg viewBox="0 0 140 140">
                    <defs><path id="sbCirc" d="M70 70 m-54 0 a54 54 0 1 1 108 0 a54 54 0 1 1 -108 0"></path></defs>
                    <text><textPath href="#sbCirc" textLength="336" lengthAdjust="spacingAndGlyphs">${esc(t(h.badgeText))}${esc(t(h.badgeText))}</textPath></text>
                  </svg>
                  <span class="sb-core">${icons.star}</span>
                </div>

                <svg class="sb-st sb-stain" style="--x:760;--y:600;--dp:0.3" viewBox="0 0 170 170" aria-hidden="true">
                  <circle cx="85" cy="85" r="66" stroke-width="6"></circle>
                  <circle cx="86" cy="83" r="58" stroke-width="1"></circle>
                </svg>

                <div class="sb-st sb-pill-w" style="--y:668">
                  <a class="sb-scrollpill" href="#sb-about">
                    <span class="sb-mouse" aria-hidden="true"></span>${esc(u.scrollPrompt)}
                  </a>
                </div>
              </div>
            </section>

            <div class="sb-marqs ${marqueePaused ? "is-paused" : ""}" id="sb-marqs">
              <div class="sb-marq" aria-hidden="true">
                <div class="sb-marq-track">
                  <div class="sb-marq-group">${topMarqItems}</div>
                  <div class="sb-marq-group">${topMarqItems}</div>
                </div>
              </div>
              <div class="sb-marq sb-b" aria-hidden="true">
                <div class="sb-marq-track">
                  <div class="sb-marq-group">${botMarqItems}</div>
                  <div class="sb-marq-group">${botMarqItems}</div>
                </div>
              </div>
              <div class="sb-marq-controls">
                <button
                  type="button"
                  class="sb-marq-toggle"
                  id="sb-marq-toggle"
                  aria-label="${esc(marqueePaused ? u.marqueePlay : u.marqueePause)}"
                >
                  ${marqueePaused ? icons.play : icons.pause}
                  <span>${esc(marqueePaused ? u.marqueePlayText : u.marqueePauseText)}</span>
                </button>
              </div>
            </div>

            <section class="sb-sec" id="sb-about">
              <div class="sb-wrap sb-about">
                <div class="sb-rev-l sb-pol-w" data-reveal="true">
                  <svg class="sb-crown" viewBox="0 0 70 56" aria-hidden="true">
                    <path pathLength="1" d="M8 46 L 4 12 L 22 28 L 34 4 L 46 26 L 64 10 L 60 46 Z"></path>
                  </svg>
                  <figure class="sb-polaroid sb-paper-sh">
                    <span class="sb-tape" aria-hidden="true"></span>
                    <div class="sb-ph">
                      <img src="${esc(p.avatar)}" alt="${esc(p.fullName)} (${esc(p.brandName)})" loading="lazy">
                    </div>
                    <figcaption class="sb-cap">${esc(t(p.photoCaption))}</figcaption>
                  </figure>
                </div>

                <div class="sb-rev" data-reveal="true" style="--d:1">
                  <span class="sb-kicker">${esc(u.aboutKicker)}</span>
                  <h2 class="sb-hello">${esc(u.aboutHello)}<br>${esc(u.aboutIam)} <span class="sb-mark">${esc(p.fullName)}</span></h2>
                  ${t(cfg.about.paragraphs)
                    .map((para) => `<p class="sb-lead">${esc(para)}</p>`)
                    .join("")}

                  <div class="sb-chips">
                    <svg class="sb-arrow" viewBox="0 0 36 24" aria-hidden="true">
                      <path d="M2 4 C 6 16, 18 18, 32 14 M24 6 L 33 14 L 24 20"></path>
                    </svg>
                    ${cfg.about.chips.map((c) => `<span class="sb-chip">${esc(c)}</span>`).join("")}
                  </div>
                  <div class="sb-tools">
                    <b>${esc(u.toolsLabel)}</b>
                    ${cfg.about.tools.map((tool, i) => `${i > 0 ? '<span aria-hidden="true">·</span>' : ""}<span>${esc(tool)}</span>`).join("")}
                  </div>
                </div>

                <div class="sb-vline" aria-hidden="true"></div>

                <div class="sb-exp-col sb-rev" data-reveal="true" style="--d:2">
                  <h3 class="sb-exp-heading">${esc(u.expHeading)}</h3>
                  <ul class="sb-exp-list">
                    ${(cfg.about.experience || [])
                      .map(
                        (exp) => `
                      <li>
                        <strong>${esc(t(exp.role))}</strong>
                        <span>${esc(t(exp.detail))}</span>
                      </li>
                    `
                      )
                      .join("")}
                  </ul>
                </div>
              </div>
            </section>

            <section class="sb-sec sb-sec-stack" id="sb-stack">
              <div class="sb-wrap">
                <div class="sb-stack-head sb-rev" data-reveal="true">
                  <div>
                    <span class="sb-kicker">${esc(u.stackKicker)}</span>
                    <h2 class="sb-h2">${esc(u.stackTitleLead)} <span class="sb-mark">${esc(u.stackTitleMark)}</span></h2>
                    <svg class="sb-scribble" viewBox="0 0 180 18" preserveAspectRatio="none" aria-hidden="true">
                      <path pathLength="1" d="M4 12 C 50 4, 110 4, 176 9"></path>
                    </svg>
                  </div>
                  <p>${esc(u.stackIntro)}</p>
                </div>

                <div class="sb-stack-grid">
                  ${(cfg.engineeringDepth || [])
                    .map((grp, idx) => {
                      const rot = [-0.75, 0.75, 0.65, -0.65][idx % 4];
                      const hl = ["#E3C64A", "#7FA6DA", "#E59AAE", "#8DBA77"][idx % 4];
                      const proofHtml = (grp.proofProjects || [])
                        .map((pid) => {
                          const pIdx = allProjects.findIndex((item) => item.id === pid);
                          if (pIdx < 0) return "";
                          return `<button type="button" class="sb-proof-btn" data-open-project="${pIdx}">${esc(allProjects[pIdx].title)}</button>`;
                        })
                        .join("");

                      return `
                        <div class="sb-rev sb-paper-sh sb-stack-card-w" data-reveal="true" style="--d:${idx}">
                          <article class="sb-stack-card sb-torn ${esc(grp.tone)}" style="--sr:${rot}deg;--hl:${hl}">
                            <span class="sb-tape" aria-hidden="true"></span>
                            <div class="sb-stack-top">
                              <h3>${esc(t(grp.title))}</h3>
                              <span class="sb-stack-no tabular-nums">${esc(grp.no)}</span>
                            </div>
                            <p class="sb-stack-sub">${esc(t(grp.subtitle))}</p>
                            <ul class="sb-stack-insights">
                              ${t(grp.insights)
                                .map((line) => `<li>${icons.check}<span>${esc(line)}</span></li>`)
                                .join("")}
                            </ul>
                            <div class="sb-stack-meta">
                              <ul class="sb-stack-tech">
                                ${(grp.coreTech || []).map((tech, i) => `${i > 0 ? '<li aria-hidden="true">·</li>' : ""}<li>${esc(tech)}</li>`).join("")}
                              </ul>
                              <div class="sb-stack-proofs">
                                <span class="sb-proof-lbl">${esc(u.stackProofLabel)}</span>
                                ${proofHtml}
                              </div>
                            </div>
                          </article>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </section>

            <section class="sb-sec sb-sec-work" id="sb-work">
              <div class="sb-wrap">
                <div class="sb-proj-head sb-rev" data-reveal="true">
                  <div>
                    <span class="sb-kicker">${esc(u.workKicker)}</span>
                    <h2 class="sb-h2">${esc(u.workTitleLead)} <span class="sb-mark">${esc(u.workTitleMark)}</span></h2>
                    <svg class="sb-scribble" viewBox="0 0 180 18" preserveAspectRatio="none" aria-hidden="true">
                      <path pathLength="1" d="M4 12 C 50 4, 110 4, 176 9"></path>
                    </svg>
                  </div>
                  <p>${esc(u.workIntro)}</p>
                </div>

                ${
                  flagships.length
                    ? `
                  <div class="sb-flagship-grid">
                    ${flagships
                      .map((fl, fIdx) => {
                        const flIdx = allProjects.findIndex((item) => item.id === fl.id);
                        const flBadge = t(fl.mediaBadge);
                        return `
                          <article class="sb-flagship sb-rev" data-reveal="true" style="--d:${fIdx}">
                            <span class="sb-tape" aria-hidden="true"></span>
                            <div class="sb-flagship-media">
                              <img src="${esc(fl.image)}" alt="${esc(fl.title)} — ${esc(t(fl.summary))}" loading="lazy">
                              ${flBadge ? `<span class="sb-media-badge">${esc(flBadge)}</span>` : ""}
                            </div>
                            <div class="sb-flagship-body">
                              <span class="sb-flagship-label">${esc(u.flagshipLabel)} · ${esc(fl.category)}</span>
                              <h3>${esc(fl.title)}</h3>
                              <p>${esc(t(fl.description))}</p>
                              <ul class="sb-flagship-tags">
                                ${fl.tags.slice(0, 6).map((tag) => `<li>${esc(tag)}</li>`).join("")}
                              </ul>
                              <div class="sb-flagship-actions">
                                <button type="button" class="sb-btn-sketch" data-open-project="${flIdx}">
                                  ${esc(u.openCaseStudy)} ${icons.arrowRight}
                                </button>
                                ${
                                  fl.liveUrl
                                    ? `<a class="sb-btn-outline" href="${esc(fl.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.modalLive)}</a>`
                                    : ""
                                }
                                ${
                                  fl.repoUrl
                                    ? `<a class="sb-btn-outline" href="${esc(fl.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.modalRepo)}</a>`
                                    : ""
                                }
                              </div>
                            </div>
                          </article>
                        `;
                      })
                      .join("")}
                  </div>
                `
                    : ""
                }

                <div class="sb-tabs" role="group" aria-label="${esc(u.filterAria)}">
                  <button
                    type="button"
                    class="sb-tab ${activeCategory === "" ? "sb-on" : ""}"
                    aria-pressed="${activeCategory === "" ? "true" : "false"}"
                    data-filter=""
                  >${esc(u.filterAll)} <sup class="tabular-nums">${cfg.projects.length}</sup></button>
                  ${categories
                    .map((cat) => {
                      const count = cfg.projects.filter((pr) => pr.category === cat).length;
                      const active = activeCategory === cat;
                      return `
                        <button
                          type="button"
                          class="sb-tab ${active ? "sb-on" : ""}"
                          aria-pressed="${active ? "true" : "false"}"
                          data-filter="${esc(cat)}"
                        >${esc(cat)} <sup class="tabular-nums">${count}</sup></button>
                      `;
                    })
                    .join("")}
                </div>

                <div class="sb-pgrid" id="sb-pgrid" data-reveal="true">
                  ${filteredProjects.map((pr, idx) => renderProjectCard(pr, idx)).join("")}
                </div>

                <div class="sb-more sb-rev" data-reveal="true">
                  <a class="sb-btn-sketch" href="${esc(p.githubUrl)}?tab=repositories" target="_blank" rel="noopener noreferrer">
                    ${esc(u.githubCta)} ${icons.arrowRight}
                  </a>
                </div>
              </div>
            </section>

            <section class="sb-sec sb-sec-svc" id="sb-services">
              <div class="sb-wrap sb-svc-grid">
                <div class="sb-rev-l sb-paper-sh sb-svc-iw" data-reveal="true">
                  <div class="sb-svc-intro sb-torn">
                    <svg class="sb-clip" viewBox="0 0 46 60" aria-hidden="true">
                      <path d="M6 20 H 40 V 30 H 6 Z" fill="var(--accent)"></path>
                      <path d="M12 22 C 8 6, 38 6, 34 22 M16 28 L 12 56 M30 28 L 34 56" fill="none" stroke="#1C1A16" stroke-width="3" stroke-linecap="round"></path>
                    </svg>
                    <h2 class="sb-h2 sb-h2-s">${esc(u.servicesTitle)}</h2>
                    <p>${esc(u.servicesIntro)}</p>
                    <svg class="sb-arrow" viewBox="0 0 120 60" aria-hidden="true">
                      <path d="M6 40 C 30 10, 70 6, 108 26 M94 14 L 110 27 L 92 36"></path>
                    </svg>
                  </div>
                </div>

                ${cfg.services
                  .map((svc, i) => {
                    const bgClasses = ["sb-bg-y", "sb-bg-b", "sb-bg-p"];
                    const hlColors = ["#E3C64A", "#7FA6DA", "#E59AAE"];
                    const rots = ["-0.9deg", "0.8deg", "-0.6deg"];
                    return `
                      <div class="sb-rev sb-svc-cell" data-reveal="true" style="--d:${i + 1}">
                        <div class="sb-svc-w sb-paper-sh">
                          <div class="sb-svc sb-torn ${bgClasses[i % 3]}" style="--hl:${hlColors[i % 3]};--sr:${rots[i % 3]}">
                            <span class="sb-tape" aria-hidden="true"></span>
                            <span class="sb-no tabular-nums">${String(i + 1).padStart(2, "0")}</span>
                            <svg class="sb-ico" viewBox="0 0 58 58" aria-hidden="true">${icons.services[i % 3]}</svg>
                            <h3>${esc(t(svc.title))}</h3>
                            <p>${esc(t(svc.description))}</p>
                            <ul>
                              ${t(svc.items)
                                .map((item) => `<li>${icons.check}<span>${esc(item)}</span></li>`)
                                .join("")}
                            </ul>
                            <a class="sb-lnk" href="#sb-work"><span>${esc(u.servicesLink)}</span> →</a>
                          </div>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </section>

            <section class="sb-sec sb-sec-proc" id="sb-process">
              <div class="sb-wrap">
                <div class="sb-rev" data-reveal="true">
                  <span class="sb-kicker">${esc(u.processKicker)}</span>
                  <h2 class="sb-h2">${esc(u.processTitleLead)} <span class="sb-mark">${esc(u.processTitleMark)}</span></h2>
                </div>

                <div class="sb-process" data-reveal="true">
                  <svg class="sb-proc-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M10 30 C 120 0, 200 60, 330 28 S 560 0, 660 30 S 880 60, 990 26"></path>
                  </svg>
                  <ol class="sb-steps">
                    ${cfg.process
                      .map(
                        (st, i) => `
                      <li class="sb-step sb-rev" data-reveal="true" style="--d:${i}">
                        <div class="sb-dot tabular-nums">${String(i + 1).padStart(2, "0")}</div>
                        <h3>${esc(t(st.title))}</h3>
                        <span class="sb-hand">${esc(t(st.subtitle))}</span>
                        <p>${esc(t(st.description))}</p>
                      </li>
                    `
                      )
                      .join("")}
                  </ol>
                </div>

                <div class="sb-clients sb-rev" data-reveal="true">
                  <span class="sb-lbl">${esc(u.ecosystemLabel)}</span>
                  ${cfg.ecosystem
                    .map(
                      (item, i) => `
                    <a
                      class="sb-cl sb-${["a", "c", "b", "d"][i % 4]}"
                      href="${esc(item.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >${esc(item.label)}</a>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </section>

            <section class="sb-sec sb-sec-contact" id="sb-contact">
              <div class="sb-wrap sb-contact">
                <div class="sb-rev-l" data-reveal="true">
                  <span class="sb-kicker">${esc(u.contactKicker)}</span>
                  <h2 class="sb-big-cta">${ctaTitleHtml}</h2>
                  <svg class="sb-scribble sb-wide" viewBox="0 0 180 18" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength="1" d="M4 12 C 50 4, 110 4, 176 9"></path>
                  </svg>
                  <p class="sb-lead">${esc(u.contactNote)}</p>

                  <div class="sb-mail-row">
                    <a class="sb-mail" href="mailto:${esc(p.email)}">
                      ${icons.mail}
                      <span>${esc(u.emailCta)}</span>
                      <span class="sb-addr">${esc(p.email)}</span>
                    </a>
                    <button type="button" class="sb-btn-outline" id="sb-copy-email" data-email="${esc(p.email)}">
                      ${icons.copy} <span>${esc(u.copyEmailBtn)}</span>
                    </button>
                  </div>

                  <div class="sb-socials">
                    <span class="sb-lbl">${esc(u.orConnect)}</span>
                    ${socialLinks
                      .map((s) => {
                        const iconSvg = icons.socials[s.id] || icons.socials.github;
                        const isTel = s.url.startsWith("tel:");
                        return `
                          <a
                            class="sb-soc"
                            href="${esc(s.url)}"
                            ${isTel ? "" : 'target="_blank" rel="noopener noreferrer"'}
                            aria-label="${esc(s.label)}"
                            title="${esc(s.label)}"
                          >${iconSvg}</a>
                        `;
                      })
                      .join("")}
                  </div>
                </div>

                <div class="sb-rev-r" data-reveal="true" style="--d:1">
                  <div class="sb-paper-sh">
                    <div class="sb-notebook" id="sb-notebook-box">
                      <span class="sb-tape" aria-hidden="true"></span>
                      <form id="sb-contact-form" novalidate>
                        <h3>${esc(u.formTitle)}</h3>

                        <div class="sb-field">
                          <label for="sb-f-name">${esc(u.formName)}</label>
                          <input
                            id="sb-f-name"
                            name="name"
                            type="text"
                            autocomplete="name"
                            required
                            data-error="sb-err-name"
                          >
                          <div id="sb-err-name" class="sb-error-msg">
                            <span role="img" aria-label="Error">!</span> ${esc(u.formErrRequired)}
                          </div>
                        </div>

                        <div class="sb-field">
                          <label for="sb-f-mail">${esc(u.formEmail)}</label>
                          <span id="sb-mail-hint" class="sb-hint">${esc(u.formEmailHint)}</span>
                          <input
                            id="sb-f-mail"
                            name="email"
                            type="email"
                            autocomplete="email"
                            required
                            aria-describedby="sb-mail-hint"
                            data-error="sb-err-mail"
                          >
                          <div id="sb-err-mail" class="sb-error-msg">
                            <span role="img" aria-label="Error">!</span> ${esc(u.formErrEmail)}
                          </div>
                        </div>

                        <div class="sb-field">
                          <label for="sb-f-type">${esc(u.formType)}</label>
                          <select id="sb-f-type" name="type">
                            <option>Backend &amp; Microservices</option>
                            <option>Full-Stack Web &amp; Mobile</option>
                            <option>VPS, AI Harness &amp; Cloud</option>
                            <option>${lang === "vi" ? "Hợp tác / Tuyển dụng" : "Collaboration / Hiring"}</option>
                          </select>
                        </div>

                        <div class="sb-field">
                          <label for="sb-f-msg">${esc(u.formMsg)}</label>
                          <textarea
                            id="sb-f-msg"
                            name="msg"
                            rows="3"
                            placeholder="${esc(u.formMsgPlaceholder)}"
                            required
                            data-error="sb-err-msg"
                          ></textarea>
                          <div id="sb-err-msg" class="sb-error-msg">
                            <span role="img" aria-label="Error">!</span> ${esc(u.formErrRequired)}
                          </div>
                        </div>

                        <button class="sb-btn-sketch sb-send" type="submit">
                          ${esc(u.formSubmit)} ${icons.arrowRight}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer class="sb-foot">
            <div class="sb-wrap">
              <div class="sb-foot-in">
                <a class="sb-logo" href="#sb-top">
                  <b>${esc(p.brandName)}</b>
                  <span>${esc(u.subBrand)}</span>
                </a>
                <ul class="sb-foot-links">
                  <li><a href="#sb-about">${esc(u.nav.about)}</a></li>
                  <li><a href="#sb-stack">${esc(u.nav.stack)}</a></li>
                  <li><a href="#sb-work">${esc(u.nav.work)}</a></li>
                  <li><a href="#sb-services">${esc(u.nav.services)}</a></li>
                  <li><a href="#sb-process">${esc(u.nav.process)}</a></li>
                  <li><a href="#sb-contact">${esc(u.nav.contact)}</a></li>
                </ul>
                <a class="sb-top" href="#sb-top" aria-label="${esc(u.backToTop)}">${icons.upArrow}</a>
              </div>

              <div class="sb-big" aria-hidden="true" style="--len:${Math.max(6, p.brandName.length)}">${esc(p.brandName.toUpperCase())}</div>
              <small>© ${year} ${esc(p.fullName)} (${esc(p.brandName)}). ${esc(u.footerRights)}</small>
            </div>
          </footer>
        </div>
      </div>
    `;

    attachListeners();
    setupRevealObserver();
    updateScrollSpy();
  };

  const renderModalContent = (index) => {
    const project = allProjects[index];
    if (!project) return;
    const u = ui();
    const prevIdx = (index - 1 + allProjects.length) % allProjects.length;
    const nextIdx = (index + 1) % allProjects.length;
    const prevProj = allProjects[prevIdx];
    const nextProj = allProjects[nextIdx];

    dialogEl.innerHTML = `
      <button type="button" class="sb-modal-x" id="sb-modal-close" aria-label="${esc(u.modalClose)}">
        ${icons.close}
      </button>
      <div class="sb-modal-hero" style="background:${esc(project.color || "#202A40")}">
        <img src="${esc(project.image)}" alt="${esc(project.title)}">
        <span class="sb-cat">${esc(project.category)} · ${esc(t(project.summary))}</span>
        <h1 id="sb-modal-title">${esc(project.title)}</h1>
      </div>
      <div class="sb-modal-body">
        <div>
          <p>${esc(t(project.description))}</p>
          ${project.result ? `<p class="sb-m-res">★ ${esc(t(project.result))}</p>` : ""}
          <div class="sb-mtags">
            ${project.tags.map((tag) => `<span>${esc(tag)}</span>`).join("")}
          </div>
          <div class="sb-m-actions">
            ${
              project.liveUrl
                ? `<a class="sb-btn-sketch" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.modalLive)}</a>`
                : ""
            }
            ${
              project.repoUrl
                ? `<a class="sb-btn-outline" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.modalRepo)}</a>`
                : ""
            }
          </div>
        </div>
        <dl class="sb-mdl">
          <div><dt>${esc(u.modalClient)}</dt><dd>${esc(t(project.client))}</dd></div>
          <div><dt>${esc(u.modalYear)}</dt><dd class="tabular-nums">${esc(project.year)}</dd></div>
          <div><dt>${esc(u.modalRole)}</dt><dd>${esc(t(project.roleIn))}</dd></div>
          <div><dt>${esc(u.modalScope)}</dt><dd>${esc(t(project.duration))}</dd></div>
        </dl>
        <div class="sb-mnav">
          <button type="button" class="sb-mbtn" data-modal-jump="${prevIdx}">← ${esc(prevProj.title)}</button>
          <button type="button" class="sb-mbtn" data-modal-jump="${nextIdx}">${esc(nextProj.title)} →</button>
        </div>
      </div>
    `;

    const closeBtn = dialogEl.querySelector("#sb-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", () => closeTopLayer(dialogEl));
    dialogEl.querySelectorAll("[data-modal-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalIndex = Number(btn.getAttribute("data-modal-jump"));
        renderModalContent(modalIndex);
        dialogEl.scrollTop = 0;
      });
    });
  };

  const openModal = (index) => {
    modalIndex = index;
    dialogEl.removeAttribute("data-closing");
    renderModalContent(index);
    if (!dialogEl.open) dialogEl.showModal();
    dialogEl.scrollTop = 0;
  };

  // Native <dialog> close + animated top-layer cancel/light-dismiss handling
  dialogEl.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeTopLayer(dialogEl);
  });

  dialogEl.addEventListener("close", () => {
    dialogEl.removeAttribute("data-closing");
    dialogEl.returnValue = "";
    modalIndex = null;
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialogEl.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialogEl.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialogEl);
    });
  }

  let revealObserver = null;
  const setupRevealObserver = () => {
    if (revealObserver) revealObserver.disconnect();
    const els = Array.from(rootEl.querySelectorAll("[data-reveal]"));
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    els.forEach((el) => revealObserver.observe(el));
  };

  const renderFormSentState = () => {
    const u = ui();
    const box = document.getElementById("sb-notebook-box");
    if (!box) return;
    box.innerHTML = `
      <span class="sb-tape" aria-hidden="true"></span>
      <div class="sb-sent" role="status">
        <svg viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="36"></circle>
          <path d="M26 44 L 37 55 L 58 30"></path>
        </svg>
        <b>${esc(u.formSentTitle)}</b>
        <p>${esc(u.formSentDesc)}</p>
        <div class="sb-sent-actions">
          <button type="button" class="sb-btn-outline" id="sb-copy-draft">${icons.copy} <span>${esc(u.formCopyMsg)}</span></button>
          <button type="button" class="sb-mbtn" id="sb-reset-form">${esc(u.formAgain)}</button>
        </div>
      </div>
    `;

    const copyBtn = box.querySelector("#sb-copy-draft");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastDraftBody);
          const span = copyBtn.querySelector("span");
          if (span) {
            span.textContent = u.formCopiedMsg;
            window.setTimeout(() => {
              span.textContent = u.formCopyMsg;
            }, 2200);
          }
        } catch {
          // Clipboard blocked
        }
      });
    }

    const resetBtn = box.querySelector("#sb-reset-form");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => renderPage());
    }
  };

  const attachListeners = () => {
    const langBtn = document.getElementById("sb-lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        lang = lang === "vi" ? "en" : "vi";
        try {
          localStorage.setItem(STORAGE_LANG_KEY, lang);
        } catch {
          // Ignore storage errors
        }
        renderPage();
        if (modalIndex !== null && dialogEl.open) renderModalContent(modalIndex);
      });
    }

    const burgerBtn = document.getElementById("sb-burger-btn");
    const headerEl = document.getElementById("sb-header");
    if (burgerBtn && headerEl) {
      burgerBtn.addEventListener("click", () => {
        menuOpen = !menuOpen;
        headerEl.classList.toggle("sb-open", menuOpen);
        burgerBtn.setAttribute("aria-expanded", menuOpen ? "true" : "false");
        burgerBtn.setAttribute("aria-label", menuOpen ? ui().menuClose : ui().menuOpen);
      });
    }

    rootEl.querySelectorAll(".sb-nav-links a, .sb-nav-actions a").forEach((link) => {
      link.addEventListener("click", () => {
        if (menuOpen && headerEl && burgerBtn) {
          menuOpen = false;
          headerEl.classList.remove("sb-open");
          burgerBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    const marqBtn = document.getElementById("sb-marq-toggle");
    const marqs = document.getElementById("sb-marqs");
    if (marqBtn && marqs) {
      marqBtn.addEventListener("click", () => {
        marqueePaused = !marqueePaused;
        marqs.classList.toggle("is-paused", marqueePaused);
        marqBtn.setAttribute("aria-label", marqueePaused ? ui().marqueePlay : ui().marqueePause);
        marqBtn.innerHTML = `${marqueePaused ? icons.play : icons.pause}<span>${esc(
          marqueePaused ? ui().marqueePlayText : ui().marqueePauseText
        )}</span>`;
      });
    }

    rootEl.querySelectorAll("[data-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCategory = tab.getAttribute("data-filter") || "";
        const grid = document.getElementById("sb-pgrid");
        if (!grid) return;
        rootEl.querySelectorAll("[data-filter]").forEach((btn) => {
          const isMatch = (btn.getAttribute("data-filter") || "") === activeCategory;
          btn.classList.toggle("sb-on", isMatch);
          btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
        const items = activeCategory
          ? cfg.projects.filter((pr) => pr.category === activeCategory)
          : cfg.projects;
        grid.classList.remove("is-in");
        grid.innerHTML = items.map((pr, idx) => renderProjectCard(pr, idx)).join("");
        void grid.offsetWidth;
        grid.classList.add("is-in");
        bindProjectButtons();
      });
    });

    bindProjectButtons();

    const copyEmailBtn = document.getElementById("sb-copy-email");
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        const email = copyEmailBtn.getAttribute("data-email") || "";
        const span = copyEmailBtn.querySelector("span");
        try {
          await navigator.clipboard.writeText(email);
          if (span) {
            span.textContent = ui().emailCopied;
            window.setTimeout(() => {
              span.textContent = ui().copyEmailBtn;
            }, 2200);
          }
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    }

    const form = document.getElementById("sb-contact-form");
    if (form) {
      bindFormValidation(form);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          const firstInvalid = form.querySelector(":invalid");
          form.querySelectorAll("input, select, textarea").forEach((el) => {
            if (!el.validity.valid) {
              if (!supportsUserInvalid) {
                dirtyMap.set(el, { interacted: true, blurred: true });
                el.classList.add("user-invalid-fallback");
                el.classList.remove("user-valid-fallback");
              }
              syncFieldAria(el, false);
            }
          });
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        const fd = new FormData(form);
        const name = String(fd.get("name") || "").trim();
        const email = String(fd.get("email") || "").trim();
        const type = String(fd.get("type") || "").trim();
        const msg = String(fd.get("msg") || "").trim();
        lastDraftBody = `${msg}\n\n— ${name}${email ? ` (${email})` : ""}\n${ui().formType}: ${type}`;
        const subject = `[Portfolio] ${type} — ${name}`;
        window.location.href = `mailto:${cfg.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastDraftBody)}`;
        renderFormSentState();
      });
    }

    const hero = document.getElementById("sb-hero");
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hero && !reduced) {
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        hero.style.setProperty("--py", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      });
      hero.addEventListener("pointerleave", () => {
        hero.style.setProperty("--px", "0");
        hero.style.setProperty("--py", "0");
      });
    }
  };

  const bindProjectButtons = () => {
    rootEl.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-open-project"));
        if (Number.isInteger(idx)) openModal(idx);
      });
    });
  };

  const sectionOrder = ["sb-top", "sb-about", "sb-stack", "sb-work", "sb-services", "sb-process", "sb-contact"];
  const updateScrollSpy = () => {
    const marker = window.innerHeight * 0.35;
    let activeId = "sb-top";
    for (const id of sectionOrder) {
      const target = document.getElementById(id === "sb-top" ? "sb-hero" : id);
      if (!target) continue;
      const rect = target.getBoundingClientRect();
      if (rect.top <= marker) activeId = id;
    }
    rootEl.querySelectorAll("[data-nav-section]").forEach((link) => {
      link.classList.toggle("sb-cur", link.getAttribute("data-nav-section") === activeId);
    });
  };

  let scrollRaf = 0;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const doc = document.scrollingElement || document.documentElement;
        const maxScroll = doc.scrollHeight - doc.clientHeight || 1;
        const ratio = Math.min(1, Math.max(0, doc.scrollTop / maxScroll));
        const sbRoot = rootEl.querySelector(".sb-root");
        if (sbRoot) {
          sbRoot.style.setProperty("--sp", ratio.toFixed(4));
          sbRoot.classList.toggle("sb-scrolled", doc.scrollTop > 30);
        }
        updateScrollSpy();
      });
    },
    { passive: true }
  );

  window.addEventListener("keydown", (e) => {
    if (dialogEl.open && (e.key === "ArrowRight" || e.key === "ArrowLeft") && modalIndex !== null) {
      const dir = e.key === "ArrowRight" ? 1 : -1;
      modalIndex = (modalIndex + dir + allProjects.length) % allProjects.length;
      renderModalContent(modalIndex);
      dialogEl.scrollTop = 0;
    }
  });

  renderPage();
})();
