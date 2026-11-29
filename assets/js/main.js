/* =====================================================================
   main.js — بيبني الموقع من data.js. ما بتحتاج تعدّل هون عادةً.
   ===================================================================== */
(() => {
  "use strict";

  const S = window.SITE;
  const T = S.ui;
  const root = document.documentElement;
  root.lang = S.lang || "en";
  root.dir = S.dir || "ltr";
  const ARROW = root.dir === "rtl" ? "↖" : "↗";
  const skip = document.querySelector(".skip-link");
  if (skip) skip.textContent = T.skip;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const pad = (n) => String(n).padStart(2, "0");
  const ratioCss = (r) => (r || "16:9").replace(":", " / ");

  const ACCENTS = { amber: "#ffb547", teal: "#4fd1c5", rose: "#ff6b8b", violet: "#9b8cff", lime: "#c6f36b" };

  /* ---------- قطع مشتركة ---------- */

  // إطار فيديو: placeholder بيظهر لحد ما الملف يحمّل
  function frame({ src, poster, label, ratio = "16:9", cls = "" }) {
    return `
      <figure class="frame ${cls}" style="--ratio:${ratioCss(ratio)}" data-frame>
        <div class="frame__ph">
          <span class="frame__ph-label">${esc(label)}</span>
          <code dir="ltr">${esc(src)}</code>
        </div>
        ${poster ? `<img class="frame__poster" alt="" src="${esc(poster)}" loading="lazy" decoding="async">` : ""}
        <video muted loop playsinline preload="none" data-src="${esc(src)}" aria-label="${esc(label)}"></video>
        <span class="frame__tc" dir="ltr">REC ● <b data-tc>00:00:00</b></span>
        <i class="frame__c frame__c--tl"></i><i class="frame__c frame__c--tr"></i>
        <i class="frame__c frame__c--bl"></i><i class="frame__c frame__c--br"></i>
      </figure>`;
  }

  /* ---------- الأقسام ---------- */

  // أيقونات التواصل (SVG بسيطة)
  const ICONS = {
    email: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor"/></svg>',
  };
  const iconFor = (label) => ICONS[label.toLowerCase()] || ICONS.email;

  function header() {
    return `
      <header class="site-header">
        <div class="site-header__id">
          <a class="wordmark" href="#about" aria-label="${esc(T.toTop)}">
            <img class="wordmark__logo" src="${esc(S.logo)}" alt="" hidden>
            <span class="wordmark__dot" aria-hidden="true"></span>
            <span dir="ltr">${esc(S.name)}</span>
          </a>
          <div class="quick-contact">
            ${S.contact.links
              .map(
                (l, i) => `
              <div class="qc">
                <button class="qc__btn" type="button" aria-expanded="false" aria-controls="qc-${i}" aria-label="${esc(l.label)}">${iconFor(l.label)}</button>
                <div class="qc__pop" id="qc-${i}" hidden>
                  <span class="qc__label" dir="ltr">${esc(l.label)}</span>
                  <strong class="qc__value" dir="ltr">${esc(l.value)}</strong>
                  <div class="qc__actions">
                    <a href="${esc(l.url)}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(T.open)} ${ARROW}</a>
                    <button type="button" data-copy="${esc(l.value)}">${esc(T.copy)}</button>
                  </div>
                </div>
              </div>`,
              )
              .join("")}
          </div>
        </div>
        <div class="site-header__meta"><span dir="ltr">${esc(S.role)}</span><i></i><button class="header-cv" type="button" data-cv>CV</button></div>
        <div class="progress" aria-hidden="true"><span></span></div>
      </header>`;
  }

  function manifesto() {
    const m = S.manifesto;
    if (m.hidden) return "";
    return `
      <section id="manifesto" class="manifesto scene" data-scene="manifesto" data-accent="violet">
        <p class="eyebrow">${esc(m.eyebrow)}</p>
        ${m.lines.map((l, i) => `<p class="manifesto__line" style="--i:${i}">${esc(l)}</p>`).join("")}
      </section>`;
  }

  function project(p, i) {
    const n = pad(i + 1);
    const base = `media/02-projects/${p.folder}`;
    const vertical = p.format === "9:16";
    return `
      <section id="${esc(p.folder)}" class="case scene ${vertical ? "case--vertical" : ""}" data-scene="${esc(p.folder)}" data-accent="${esc(p.accent)}" style="--accent:${ACCENTS[p.accent] || ACCENTS.amber}">
        <span class="case__num" dir="ltr" aria-hidden="true">${n}</span>
        <div class="case__copy">
          <p class="eyebrow" data-reveal><span dir="ltr">${n}</span> · ${esc(p.eyebrow)}</p>
          <h2 data-reveal>${esc(p.title)}</h2>
          <p class="case__lead" data-reveal>${esc(p.lead)}</p>
          <dl class="case__meta" data-reveal>
            ${[[T.role, p.role], [T.task, p.task], [T.result, p.result], [T.tools, p.tools, true]]
              .filter(([, v]) => v) // السطر الفاضي "" ما بيظهر
              .map(([k, v, ltr]) => `<div><dt>${esc(k)}</dt><dd${ltr ? ' dir="ltr"' : ""}>${esc(v)}</dd></div>`)
              .join("")}
          </dl>
          <button class="button button--ghost" type="button" data-watch="${esc(base)}/video.mp4" data-ratio="${esc(p.format)}" data-title="${esc(p.title)}" data-reveal>
            ${esc(T.watch)} <span aria-hidden="true">▶</span>
          </button>
        </div>
        <div class="case__media" data-reveal>
          ${frame({ src: `${base}/video.mp4`, poster: `${base}/poster.jpg`, label: p.title, ratio: p.format })}
          <span class="case__format" dir="ltr">${esc(p.format)}</span>
        </div>
      </section>`;
  }

  function formats() {
    const f = S.formats;
    return `
      <section id="formats" class="formats scene" data-scene="formats" data-accent="teal">
        <div class="formats__head">
          <p class="eyebrow" data-reveal>${esc(f.eyebrow)}</p>
          ${f.title ? `<h2 data-reveal>${esc(f.title)}<br><span>${esc(f.titleAccent)}</span></h2>` : ""}
        </div>
        <div class="format-reel">
          ${f.groups
            .map(
              (g) => `
            <button class="format-card format-card--${esc(g.id)}" type="button" data-format="${esc(g.id)}" data-reveal>
              <span class="format-card__badge" dir="ltr">${esc(g.badge)}</span>
              <strong dir="ltr">${esc(g.title)}</strong>
              <span class="format-card__thumb" style="--ratio:${ratioCss(g.ratio)}" aria-hidden="true">
                <img src="${esc(`${g.folder}/${g.clips[0]}.jpg`)}" alt="" loading="lazy" onerror="this.parentElement.remove()">
                <i>▶</i>
              </span>
              <small>${esc(T.openGallery)} <b aria-hidden="true">${ARROW}</b> · ${g.clips.length === 1 ? esc(T.oneClip) : `<span dir="ltr">${g.clips.length}</span> ${esc(T.clips)}`}</small>
            </button>`,
            )
            .join("")}
        </div>
      </section>`;
  }

  function beforeAfter() {
    const b = S.beforeAfter;
    return `
      <section id="before-after" class="ba scene" data-scene="before-after" data-accent="rose">
        <div class="ba__head">
          <p class="eyebrow" data-reveal>${esc(b.eyebrow)}</p>
          <h2 data-reveal>${esc(b.title)}</h2>
          <p class="ba__note" data-reveal>${esc(b.note)}</p>
        </div>
        <div class="ba__stage" style="--pos:50%;--ratio:${ratioCss(b.ratio || "16:9")}" data-reveal dir="ltr">
          <div class="ba__ph"><span>${esc(T.baPh)}</span><code>${esc(b.before)}<br>${esc(b.after)}</code></div>
          ${
            b.beforeVideo && b.afterVideo
              ? `<video class="ba__img ba__img--before" src="${esc(b.beforeVideo)}" poster="${esc(b.before)}" muted loop playsinline preload="auto" aria-label="${esc(T.before)}"></video>
                 <video class="ba__img ba__img--after" src="${esc(b.afterVideo)}" poster="${esc(b.after)}" muted loop playsinline preload="auto" aria-label="${esc(T.after)}"></video>`
              : `<img class="ba__img ba__img--before" src="${esc(b.before)}" alt="${esc(T.before)}" loading="lazy">
                 <img class="ba__img ba__img--after" src="${esc(b.after)}" alt="${esc(T.after)}" loading="lazy">`
          }
          <span class="ba__tag ba__tag--before">BEFORE</span><span class="ba__tag ba__tag--after">AFTER</span>
          <span class="ba__handle" aria-hidden="true"><i></i></span>
          <input class="ba__range" type="range" min="0" max="100" value="50" aria-label="${esc(T.baLabel)}">
        </div>
      </section>`;
  }

  function about() {
    const a = S.about;
    return `
      <section id="about" class="about scene" data-scene="about" data-accent="lime">
        <figure class="photo-slot" data-reveal>
          <div class="photo-slot__ph">
            <span>${esc(T.photoPh)}</span>
            <code dir="ltr">${esc(a.photo)}</code>
          </div>
          <img src="${esc(a.photo)}" alt="${esc(S.name)}" loading="lazy" onload="this.parentElement.classList.add('has-photo')" onerror="this.remove()">
          <i class="frame__c frame__c--tl"></i><i class="frame__c frame__c--tr"></i>
          <i class="frame__c frame__c--bl"></i><i class="frame__c frame__c--br"></i>
        </figure>
        <div class="about__copy">
          <p class="eyebrow" data-reveal>${esc(a.eyebrow)}</p>
          <h2 data-reveal dir="ltr">${esc(S.nameAr)}</h2>
          <p class="about__role" data-reveal dir="ltr">${esc(S.role)}</p>
          <p class="about__text" data-reveal>${esc(a.text)}</p>
          <ul class="chips" dir="ltr" data-reveal>${a.skills.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          <button class="cv-card" type="button" data-cv data-reveal>
            <span class="cv-card__icon" aria-hidden="true">CV</span>
            <span class="cv-card__body"><strong>${esc(S.cv.cardTitle)}</strong><small>${esc(S.cv.cardText)}</small></span>
            <span class="cv-card__arrow" aria-hidden="true">${ARROW}</span>
          </button>
          <ol class="services" data-reveal>${a.services.map((s, i) => `<li><span dir="ltr">${pad(i + 1)}</span>${esc(s)}</li>`).join("")}</ol>
        </div>
      </section>`;
  }

  function contact() {
    const c = S.contact;
    return `
      <section id="contact" class="contact scene" data-scene="contact" data-accent="amber">
        <p class="eyebrow" data-reveal>${esc(T.finalShot)}</p>
        <h2 data-reveal>${esc(c.title)}<br><span>${esc(c.titleAccent)}</span></h2>
        <p class="contact__statement" data-reveal>${esc(c.statement)}</p>
        <nav class="contact__links" aria-label="${esc(T.contactNav)}">
          ${c.links
            .map(
              (l, i) => `
            <a class="contact__link" href="${esc(l.url)}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} data-reveal>
              <span class="contact__i" dir="ltr">${pad(i + 1)}</span>
              <span class="contact__label" dir="ltr">${esc(l.label)}</span>
              <span class="contact__value" dir="ltr">${esc(l.value)}</span>
              <span aria-hidden="true">${ARROW}</span>
            </a>`,
            )
            .join("")}
        </nav>
        <a class="button button--ghost" href="#about">${esc(T.backStart)} <span aria-hidden="true">↑</span></a>
        <p class="contact__legal" dir="ltr">© ${esc(S.year)} ${esc(S.name)}</p>
      </section>`;
  }

  function filmstrip() {
    const items = [
      { id: "about", t: T.nav.about, thumb: S.about.photo },
      S.manifesto.hidden ? null : { id: "manifesto", t: T.nav.manifesto },
      ...S.projects.map((p) => ({ id: p.folder, t: p.navTitle, thumb: `media/02-projects/${p.folder}/poster.jpg` })),
      { id: "formats", t: T.nav.formats },
      { id: "before-after", t: T.nav.beforeAfter, thumb: S.beforeAfter.after },
      { id: "contact", t: T.nav.contact },
    ]
      .filter(Boolean)
      .map((it, i) => ({ ...it, n: pad(i) }));
    return `
      <nav class="filmstrip" aria-label="${esc(T.sections)}">
        ${items
          .map(
            (it) => `
          <a href="#${esc(it.id)}" data-link="${esc(it.id)}" title="${esc(it.t)}">
            <span class="filmstrip__thumb">${it.thumb ? `<img src="${esc(it.thumb)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>
            <span class="filmstrip__n" dir="ltr">${it.n}</span>
            <span class="filmstrip__t">${esc(it.t)}</span>
          </a>`,
          )
          .join("")}
      </nav>`;
  }

  function modal() {
    return `
      <dialog class="modal" aria-label="${esc(T.player)}">
        <div class="modal__bar"><strong class="modal__title"></strong><button class="modal__close" type="button" aria-label="${esc(T.close)}">✕</button></div>
        <div class="modal__body"></div>
      </dialog>`;
  }

  /* ---------- البناء ---------- */
  $("#app").innerHTML = `
    ${header()}
    <main id="main">
      ${about()}
      ${manifesto()}
      ${S.projects.map(project).join("")}
      ${formats()}
      ${beforeAfter()}
      ${contact()}
    </main>
    ${filmstrip()}
    ${modal()}`;

  /* ---------- عدّاد الزوار (GoatCounter: بدون كوكيز وبدون بيانات شخصية) ---------- */
  const track = (() => {
    const isLocal = /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === "file:";
    if (!S.analytics || isLocal) return () => {};
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${S.analytics}.goatcounter.com/count`;
    document.head.append(s);
    const sent = new Set();
    // event: اسم الحدث (مشاهدة قسم، تشغيل فيديو، فتح CV…)؛ كل حدث بينحسب مرة وحدة بالزيارة
    return (path, title) => {
      if (sent.has(path)) return;
      sent.add(path);
      const go = () => window.goatcounter?.count?.({ path, title, event: true });
      window.goatcounter?.count ? go() : s.addEventListener("load", go, { once: true });
    };
  })();

  /* ---------- اللوجو: بيظهر بس لو الملف موجود ---------- */
  const logo = $(".wordmark__logo");
  logo.addEventListener("load", () => { logo.hidden = false; $(".wordmark__dot").remove(); });
  logo.addEventListener("error", () => logo.remove());

  /* ---------- أيقونات التواصل بالهيدر ---------- */
  const qcs = $$(".qc");
  const closeQc = (except) =>
    qcs.forEach((q) => {
      if (q === except) return;
      $(".qc__pop", q).hidden = true;
      $(".qc__btn", q).setAttribute("aria-expanded", "false");
    });
  qcs.forEach((q) => {
    const btn = $(".qc__btn", q);
    const pop = $(".qc__pop", q);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeQc(q);
      pop.hidden = !pop.hidden;
      btn.setAttribute("aria-expanded", String(!pop.hidden));
    });
    pop.addEventListener("click", (e) => e.stopPropagation());
    $("[data-copy]", q).addEventListener("click", async (e) => {
      const b = e.currentTarget;
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = T.copied;
      } catch {
        b.textContent = T.copyFail;
      }
      setTimeout(() => (b.textContent = T.copy), 1500);
    });
  });
  document.addEventListener("click", () => closeQc());

  // ضغطات التواصل (إيميل / واتساب / إنستغرام / PDF) — بنعرف شو كبسوا، مش مين
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".contact__link, .qc__actions a, .cv__head a");
    if (!a) return;
    const label = a.querySelector(".contact__label")?.textContent || a.closest(".qc")?.querySelector(".qc__label")?.textContent || "CV PDF";
    track(`click/${label.toLowerCase().replace(/\s+/g, "-")}`, `Clicked: ${label}`);
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeQc());

  /* ---------- الإطارات: إخفاء placeholder لما الصورة أو الفيديو يحمّل ---------- */
  $$("[data-frame]").forEach((fr) => {
    const img = $(".frame__poster", fr);
    const vid = $("video", fr);
    if (img) {
      img.addEventListener("load", () => fr.classList.add("has-poster"));
      img.addEventListener("error", () => img.remove());
    }
    vid.addEventListener("loadeddata", () => fr.classList.add("has-video"));
    vid.addEventListener("error", () => (vid.dataset.failed = "1"));
    const tc = $("[data-tc]", fr);
    vid.addEventListener("timeupdate", () => {
      const t = vid.currentTime;
      tc.textContent = `${pad(Math.floor(t / 60))}:${pad(Math.floor(t % 60))}:${pad(Math.floor((t % 1) * 25))}`;
    });
  });

  // تشغيل الفيديو بس لما يكون ظاهر بالشاشة (توفير باندويث)
  const videoIO = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: vid, isIntersecting }) => {
        if (isIntersecting) {
          if (vid.dataset.failed) return;
          if (!vid.getAttribute("src")) vid.src = vid.dataset.src;
          if (!reduced) vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }
      });
    },
    { threshold: 0.35 },
  );
  $$("[data-frame] video").forEach((v) => videoIO.observe(v));

  /* ---------- ظهور العناصر مع السكرول ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), revealIO.unobserve(e.target))),
    { rootMargin: "0px 0px -12% 0px" },
  );
  $$("[data-reveal]").forEach((el) => revealIO.observe(el));

  /* ---------- القسم النشط: لون + فيلم ستريب ---------- */
  const links = $$("[data-link]");
  let accent = ACCENTS.amber;
  const sceneIO = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!vis) return;
      const id = vis.target.dataset.scene;
      track(`view/${id}`, `Viewed: ${vis.target.querySelector("h2")?.textContent || id}`);
      accent = ACCENTS[vis.target.dataset.accent] || ACCENTS.amber;
      root.style.setProperty("--accent", accent);
      links.forEach((l) => (l.dataset.link === id ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")));
    },
    { rootMargin: "-35% 0px -50%", threshold: [0, 0.2, 0.5] },
  );
  $$("[data-scene]").forEach((s) => sceneIO.observe(s));

  /* ---------- شريط التقدم + أسطر البيان ---------- */
  const bar = $(".progress span");
  const mLines = $$(".manifesto__line");
  const manifestoEl = $(".manifesto");
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (manifestoEl) {
      const r = manifestoEl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height * 0.8)));
      mLines.forEach((l, i) => l.classList.toggle("is-lit", p > (i + 0.5) / mLines.length));
    }
    root.classList.toggle("scrolled", scrollY > 40);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- قبل / بعد ---------- */
  const ba = $(".ba__stage");
  $(".ba__range", ba).addEventListener("input", (e) => ba.style.setProperty("--pos", `${e.target.value}%`));
  let baLoaded = 0;
  $$(".ba__img", ba).forEach((el) => {
    el.addEventListener(el.tagName === "VIDEO" ? "loadeddata" : "load", () => ++baLoaded === 2 && ba.classList.add("is-ready"));
    el.addEventListener("error", () => el.remove());
  });
  // فيديو قبل/بعد: الاثنين بيشتغلوا مع بعض ومتزامنين، وبيوقفوا لما تطلع من القسم
  const baBefore = $("video.ba__img--before", ba);
  const baAfter = $("video.ba__img--after", ba);
  if (baBefore && baAfter) {
    baAfter.addEventListener("timeupdate", () => {
      if (Math.abs(baBefore.currentTime - baAfter.currentTime) > 0.08) baBefore.currentTime = baAfter.currentTime;
    });
    new IntersectionObserver(([e]) => {
      [baBefore, baAfter].forEach((v) => (e.isIntersecting && !reduced ? v.play().catch(() => {}) : v.pause()));
    }, { threshold: 0.3 }).observe(ba);
  }

  /* ---------- النافذة (Modal) ---------- */
  const dlg = $(".modal");
  const body = $(".modal__body", dlg);
  const openModal = (title, html, cls = "") => {
    $(".modal__title", dlg).textContent = title;
    body.className = `modal__body ${cls}`;
    body.innerHTML = html;
    dlg.showModal();
    root.classList.add("modal-open");
  };
  const missing = (src) => `<div class="modal__missing">${esc(T.missing)}<code dir="ltr">${esc(src)}</code></div>`;
  const player = (src, ratio, poster = "") => `
    <div class="player" style="--ratio:${ratioCss(ratio)}">
      <video controls playsinline preload="metadata" ${poster ? `poster="${esc(poster)}"` : ""} src="${esc(src)}"
        onerror="this.parentElement.innerHTML=this.parentElement.dataset.missing"></video>
    </div>`;

  dlg.addEventListener("close", () => {
    $$("video", body).forEach((v) => v.pause());
    body.innerHTML = "";
    root.classList.remove("modal-open");
  });
  $(".modal__close", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());

  // "شوف بالصوت"
  $$("[data-watch]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const src = btn.dataset.watch;
      track(`watch/${src.split("/").slice(-2, -1)[0]}`, `Watched with sound: ${btn.dataset.title}`);
      openModal(btn.dataset.title, player(src, btn.dataset.ratio, src.replace("video.mp4", "poster.jpg")), btn.dataset.ratio === "9:16" ? "is-vertical" : "");
      const p = $(".player", body);
      p.dataset.missing = missing(src);
      $("video", p).play().catch(() => {});
    }),
  );

  // السيرة الذاتية
  const openCv = () => {
    track("cv/open", "Opened CV");
    const c = S.cv;
    const html = `
      <article class="cv" dir="ltr" lang="en">
        <header class="cv__head">
          <div>
            <h3>${esc(c.title)}</h3>
            <p class="cv__sub">${esc(c.subtitle)} · ${esc(c.location)}</p>
          </div>
          <a class="button button--primary" href="${esc(c.pdf)}" target="_blank" rel="noopener">PDF ↓</a>
        </header>
        <p class="cv__summary">${esc(c.summary)}</p>
        <h4>Professional Experience</h4>
        ${c.experience
          .map(
            (e) => `
          <div class="cv__item">
            <div class="cv__row"><strong>${esc(e.role)}</strong><span>${esc(e.date)}</span></div>
            <p class="cv__org">${esc(e.org)}</p>
            <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          </div>`,
          )
          .join("")}
        <h4>Film Work</h4>
        ${c.films.map((f) => `<div class="cv__item"><div class="cv__row"><strong>${esc(f.title)}</strong><span>${esc(f.role)}</span></div><p class="cv__org">${esc(f.note)}</p></div>`).join("")}
        <h4>Core Skills</h4>
        <dl class="cv__skills">${c.skills.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.text)}</dd></div>`).join("")}</dl>
        <h4>Education</h4>
        <p>${esc(c.education)}</p>
      </article>`;
    openModal(T.cvTitle, html, "is-cv");
  };
  $$("[data-cv]").forEach((b) => b.addEventListener("click", openCv));

  // معارض الصيغ
  $$("[data-format]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const g = S.formats.groups.find((x) => x.id === btn.dataset.format);
      track(`gallery/${g.id}`, `Opened gallery: ${g.title}`);
      const grid = g.clips
        .map((c) => `<div class="gallery__item">${frame({ src: `${g.folder}/${c}.mp4`, poster: `${g.folder}/${c}.jpg`, label: c, ratio: g.ratio })}</div>`)
        .join("");
      openModal(g.title, `<div class="gallery" style="--cols:${Math.min(g.ratio === "9:16" ? 3 : 2, g.clips.length)}${g.ratio === "9:16" ? ";--colmax:min(22rem, 42vh)" : ""}">${grid}</div>`, "is-gallery");
      $$("[data-frame]", body).forEach((fr) => {
        const img = $(".frame__poster", fr);
        const vid = $("video", fr);
        img?.addEventListener("load", () => fr.classList.add("has-poster"));
        img?.addEventListener("error", () => img.remove());
        vid.addEventListener("loadedmetadata", () => fr.classList.add("has-video"));
        vid.controls = true;
        vid.muted = false;
        vid.preload = "metadata";
        vid.src = vid.dataset.src;
        // تشغيل مقطع واحد بنفس الوقت
        vid.addEventListener("play", () => $$("video", body).forEach((o) => o !== vid && o.pause()));
      });
    }),
  );

  /* ---------- الخلفية المتحركة (جزيئات غبار ضوئي) ---------- */
  const cvs = $("#bg-canvas");
  const ctx = cvs.getContext("2d");
  let W, H, dots;
  const DPR = Math.min(devicePixelRatio || 1, 2);
  const resize = () => {
    W = cvs.width = innerWidth * DPR;
    H = cvs.height = innerHeight * DPR;
    const count = Math.round(Math.min(90, (innerWidth * innerHeight) / 16000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.15 * DPR, vy: (Math.random() - 0.5) * 0.15 * DPR,
      r: (Math.random() * 1.4 + 0.4) * DPR,
    }));
  };
  resize();
  addEventListener("resize", resize);
  let last = 0;
  const draw = (t) => {
    if (document.hidden) return requestAnimationFrame(draw);
    if (t - last < 32) return requestAnimationFrame(draw); // ~30fps يكفي للخلفية
    last = t;
    ctx.clearRect(0, 0, W, H);
    const parallax = scrollY * 0.05 * DPR;
    const link = 130 * DPR;
    ctx.fillStyle = accent;
    ctx.strokeStyle = accent;
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      a.x = (a.x + a.vx + W) % W;
      a.y = (a.y + a.vy + H) % H;
      const ay = (a.y - parallax + H * 10) % H;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(a.x, ay, a.r, 0, 6.283);
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j];
        const by = (b.y - parallax + H * 10) % H;
        const d = Math.hypot(a.x - b.x, ay - by);
        if (d < link) {
          ctx.globalAlpha = (1 - d / link) * 0.16;
          ctx.lineWidth = DPR * 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, ay);
          ctx.lineTo(b.x, by);
          ctx.stroke();
        }
      }
    }
    if (!reduced) requestAnimationFrame(draw);
  };
  if (reduced) {
    draw(100); // إطار واحد ثابت بدون حركة
  } else {
    requestAnimationFrame(draw);
  }

  /* ---------- إخفاء شاشة التحميل ---------- */
  requestAnimationFrame(() => {
    setTimeout(() => root.classList.add("app-ready"), reduced ? 0 : 650);
    setTimeout(() => $("#boot")?.remove(), reduced ? 50 : 1400);
  });
})();
