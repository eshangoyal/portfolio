(() => {
  const S = window.SITE;
  S.email = S.emailParts.join(String.fromCharCode(64));
  const F = window.FILMS, R = window.REELS || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = n => String(n).padStart(2, "0");
  gsap.registerPlugin(ScrollTrigger);

  /* ── fill content from films.js ── */
  ["#barName", "#posterName", "#footName"].forEach(s => ($(s).textContent = S.name));
  $("#heroName").textContent = S.name.charAt(0) + S.name.slice(1).toLowerCase();
  $("#heroTag").textContent = S.tagline;
  $("#year").textContent = new Date().getFullYear();
  $("#heroVideo").src = S.heroVideo;
  const A = S.about;
  $("#aboutTitle").innerHTML = A.title;
  $("#aboutBio").innerHTML = A.bio.map(t => `<p>${t}</p>`).join("");
  $("#aboutChips").innerHTML = A.chips.map(t => `<li>${t}</li>`).join("");
  $("#aboutPhoto").src = S.aboutPhoto;
  if (!S.bounty) $(".poster__bounty").innerHTML = `<span class="poster__doa">DEAD OR ALIVE</span>`;
  if (S.photo) $("#posterPhoto").innerHTML = `<img src="${S.photo}" alt="${S.name}">`;
  $("#travelHandles").innerHTML = S.travel.map(t => `<a class="link" href="${t.url}" target="_blank" rel="noopener">${t.handle}</a>`).join(" &amp; "); $("#travelBtn").href = S.travel[0].url;

  $("#flags").innerHTML = S.accounts.map(a => `
    <a class="flag" href="${a.url}" target="_blank" rel="noopener">
      <span class="flag__pole"></span>
      <span class="flag__cloth">
        <span class="flag__platform"><span class="flag__dot" style="background:${a.color};color:${a.color}"></span>${a.platform}</span>
        ${a.count ? `<span class="flag__count">${a.count}<small> followers</small></span><span class="flag__handle">${a.handle}</span>`
                  : `<span class="flag__count flag__count--handle">${a.handle}</span>`}
        <span class="flag__what">${a.what} ↗</span>
      </span>
    </a>`).join("");

  if (S.brands && S.brands.length) $("#brandList").innerHTML = S.brands.map(b => `<li>${b}</li>`).join("");
  else $("#brands").remove();

  $("#filmList").innerHTML = F.map((f, i) => `
    <article class="film" id="film-${f.id}">
      <div class="film__media">
        <video muted playsinline loop preload="metadata" poster="${f.poster}" data-src="${f.video}"></video>
      </div>
      <div class="film__slash"></div>
      <button class="film__hit" data-video="${f.full || f.video}" aria-label="Watch ${f.title}"></button>
      <div class="film__body">
        <div>
          <p class="film__no">Film ${pad(i + 1)} of ${pad(F.length)} · ${f.tag}</p>
          <h3 class="film__title">${f.title.split(" ").map(w => `<span style="display:inline-block;white-space:nowrap">${[...w].map(c => `<span class="ch">${c}</span>`).join("")}</span>`).join(" ")}</h3>
          <button class="btn film__watch" data-video="${f.full || f.video}">▶ Watch with sound</button>
        </div>
        <div class="log">
          <div class="log__head"><span>${f.prompt ? "Prompt I used" : "About this film"}</span><span>${f.full ? "" : ""}</span></div>
          <p class="log__text">${(f.prompt || f.about).split(" ").map(w => `<span class="w">${w}</span>`).join(" ")}</p>
        </div>
      </div>
    </article>`).join("");

  $("#reels").innerHTML = R.map(r => `
    <figure class="reel" data-video="${r.full || r.video}">
      <span class="reel__no">${String(R.indexOf(r) + 1).padStart(2, "0")}</span>
      <div class="reel__phone">
        <video muted playsinline loop preload="metadata" poster="${r.poster}" data-src="${r.video}"></video>
        <span class="reel__play">▶</span>
      </div>
      <figcaption><b class="reel__title">${r.title || ""}</b><span class="reel__place"><span class="reel__pin">${r.icon || "📍"}</span>${r.place}${r.link && r.link !== "#" ? ` <a href="${r.link}" target="_blank" rel="noopener" class="link">↗</a>` : ""}</span></figcaption>
    </figure>`).join("");

  /* ── smooth scroll ── */
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const t = a.getAttribute("href"); if (t.length > 1) { e.preventDefault(); lenis.scrollTo(t === "#top" ? 0 : t, { duration: 1.5, offset: -10 }); }
  }));

  /* ── intro: prompt → reality (short) ── */
  const prompt = `prompt: "${(F[0].prompt || "a traveller on the Varanasi ghats at sunrise, a monkey steals his camera").split(",")[0]}"`;
  let introDone = false, typer;
  function endIntro() {
    if (introDone) return; introDone = true; clearInterval(typer);
    gsap.timeline({ onComplete: () => { $("#intro").remove(); document.body.classList.remove("is-loading"); lenis.start(); } })
      .to(".intro__prompt", { opacity: 0, filter: "blur(12px)", scale: 1.05, duration: .5, ease: "power2.in" })
      .to("#intro", { opacity: 0, duration: 1, ease: "power2.inOut" }, "-=.1")
      .fromTo("#heroVideo", { filter: "blur(30px) contrast(2) saturate(0)" }, { filter: "blur(0px) contrast(1) saturate(1)", duration: 2, ease: "power2.out" }, "<")
      .add(heroIn, "<.3");
  }
  // intro plays only on the first visit; returning visitors go straight to the hero
  let seen = false;
  try { seen = localStorage.getItem("introSeen") === "1"; localStorage.setItem("introSeen", "1"); } catch (e) {}
  if (reduce || seen) {
    introDone = true; $("#intro").remove(); document.body.classList.remove("is-loading"); lenis.start(); heroIn();
  } else {
    // the full line is laid out from the start (untyped part invisible), so it stays
    // on ONE line, centered, and never shifts while typing
    const box = $("#introPrompt"), rest = $("#introRest");
    rest.textContent = prompt;
    const fit = () => {
      if (!box.isConnected) return removeEventListener("resize", fit);
      box.style.fontSize = "";
      const max = innerWidth - 2 * parseFloat(getComputedStyle(box.parentElement).paddingLeft || 16);
      const w = box.scrollWidth;
      if (w > max) box.style.fontSize = (parseFloat(getComputedStyle(box).fontSize) * max / w) + "px";
    };
    fit(); addEventListener("resize", fit);
    let i = 0;
    typer = setInterval(() => {
      i++; $("#introText").textContent = prompt.slice(0, i); rest.textContent = prompt.slice(i);
      if (i >= prompt.length) { clearInterval(typer); setTimeout(endIntro, 500); }
    }, 28);
  }
  $("#introSkip")?.addEventListener("click", endIntro);
  addEventListener("keydown", e => { if (e.key === "Escape" || e.key === "Enter") endIntro(); }, { once: true });

  /* ── hero entrance ── */
  function heroIn() {
    const tl = gsap.timeline();
    tl.from("#poster", { y: "-120vh", rotation: -18, duration: 1.1, ease: "power3.in" })
      .to("#poster", { keyframes: [{ rotation: 9, duration: .25 }, { rotation: -6, duration: .35 }, { rotation: 3.5, duration: .4 }, { rotation: -1.5, duration: .45 }, { rotation: 0, duration: .5 }], ease: "sine.inOut" })
      .from(".hero__title span", { yPercent: 110, opacity: 0, stagger: .12, duration: .9, ease: "power4.out" }, .5)
      .from([".eyebrow", ".hero__tag", ".hero__btns"], { y: 20, opacity: 0, stagger: .1, duration: .7 }, 1)
      .from(".bar", { y: -40, opacity: 0, duration: .7 }, 1);
    const b = { v: 0 };
    if (S.bounty) tl.to(b, { v: S.bounty, duration: 2.2, ease: "power3.out", onUpdate: () => ($("#bounty").textContent = Math.round(b.v).toLocaleString("en-US")) }, 1);
    gsap.to("#poster", { rotation: 1.2, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 3.4 });
  }
  gsap.to(".hero__video", { yPercent: 18, scale: 1.18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__inner", { yPercent: -20, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "30% top", end: "bottom top", scrub: true } });

  /* ── about ── */
  gsap.fromTo(".about__photo", { clipPath: "inset(18% 18% 18% 18% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none", scrollTrigger: { trigger: ".about", start: "top 85%", end: "top 25%", scrub: true } });
  gsap.fromTo("#aboutPhoto", { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from([".about__title", "#aboutBio p", "#aboutChips li"], { y: 30, opacity: 0, stagger: .08, duration: .8, ease: "power3.out", scrollTrigger: { trigger: ".about__text", start: "top 75%" } });

  /* ── section heads + flags ── */
  $$(".sec-title span").forEach(el => gsap.from(el, { yPercent: 100, opacity: 0, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  $$(".sec-sub,.sec-kicker").forEach(el => gsap.from(el, { y: 20, opacity: 0, duration: .8, scrollTrigger: { trigger: el, start: "top 90%" } }));
  gsap.from(".flag", { y: 60, opacity: 0, rotation: -4, stagger: .12, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".flags", start: "top 85%" } });

  /* play muted loops only while on screen */
  const autoplay = (trigger, v) => ScrollTrigger.create({ trigger, start: "top bottom", end: "bottom top",
    onToggle: s => { if (s.isActive) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); } });

  /* ── films ── */
  $$(".film").forEach(film => {
    autoplay(film, $("video", film));
    gsap.fromTo($(".film__slash", film),
      { clipPath: "polygon(-20% 0,130% 0,110% 100%,-40% 100%)" },
      { clipPath: "polygon(130% 0,130% 0,110% 100%,110% 100%)", ease: "power2.inOut", scrollTrigger: { trigger: film, start: "top 85%", end: "top 15%", scrub: .6 } });
    gsap.fromTo($(".film__media", film), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: film, start: "top bottom", end: "top top", scrub: true } });
    gsap.from($$(".ch", film), { yPercent: 120, rotation: 8, opacity: 0, stagger: .025, duration: .9, ease: "power4.out", scrollTrigger: { trigger: film, start: "top 40%" } });
    gsap.from([$(".film__no", film), $(".film__watch", film)], { opacity: 0, y: 16, duration: .7, stagger: .15, scrollTrigger: { trigger: film, start: "top 40%" } });
    gsap.from($(".log", film), { y: 80, rotation: 6, opacity: 0, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: film, start: "top 30%" } });
    const words = $$(".log__text .w", film);
    ScrollTrigger.create({ trigger: film, start: "top 30%", end: "top -30%", scrub: true,
      onUpdate: s => { const n = Math.round(s.progress * words.length * 1.15); words.forEach((w, k) => w.classList.toggle("on", k < n)); } });
  });

  /* ── side progress (ship) — same as the live site, films only ── */
  const route = $("#route"), ship = $("#routeShip");
  $("#isles").innerHTML = F.map((f, i) => `<button class="isle" style="top:${F.length > 1 ? (i / (F.length - 1)) * 100 : 50}%" data-t="#film-${f.id}"><span>${f.title}</span></button>`).join("");
  const isles = $$(".isle");
  isles.forEach(b => b.addEventListener("click", () => lenis.scrollTo(b.dataset.t, { duration: 1.5 })));
  ScrollTrigger.create({ trigger: "#filmList", start: "top center", end: "bottom center",
    onToggle: s => route.classList.toggle("on", s.isActive),
    onUpdate: s => { ship.style.top = s.progress * 100 + "%"; const c = Math.min(F.length - 1, Math.floor(s.progress * F.length)); isles.forEach((el, k) => el.classList.toggle("on", k === c)); } });

  // sections used by the Sea Chart map
  const stops = [
    { name: "About me", sub: "Who I am", t: "#about" },
    ...F.map(f => ({ name: f.title, sub: "AI film", t: `#film-${f.id}` })),
    { name: "Life on camera", sub: "Reels", t: "#travel" },
    { name: "Contact", sub: "Say hello", t: "#contact" },
  ];

  /* ── travel reels ── */
  const reels = $$(".reel");
  // play only reels actually on screen
  const io = new IntersectionObserver(es => es.forEach(e => { const v = $("video", e.target);
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
  reels.forEach(r => io.observe(r));
  gsap.from(reels, { y: 120, rotation: (i) => (i % 2 ? 6 : -6), opacity: 0, stagger: .08, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: "#reels", start: "top 85%" } });

  /* ── ship button → sea chart (site map) ── */
  const chart = $("#chart"), sea = $("#chartSea"), cship = $("#chartShip");
  $("#chartIsles").innerHTML = stops.map((s, i) => `
    <button class="cisle" data-i="${i}"><span class="cisle__shape"></span>
      <span class="cisle__name">${s.name}</span><span class="cisle__sub">${s.sub}</span></button>`).join("");
  const isleEls = $$(".cisle");
  const wideSpots = [[10, 30], [27, 72], [44, 28], [60, 70], [76, 30], [90, 74], [50, 50]];
  const tallSpots = [[28, 8], [72, 22], [28, 37], [72, 52], [28, 67], [72, 84], [50, 50]];
  let pts = [];
  function layoutChart() {
    const W = sea.clientWidth, H = sea.clientHeight, spots = W / H > 1 ? wideSpots : tallSpots;
    pts = stops.map((_, i) => { const [x, y] = spots[i % spots.length]; return [x / 100 * W, y / 100 * H]; });
    isleEls.forEach((el, i) => { el.style.left = pts[i][0] + "px"; el.style.top = pts[i][1] + "px"; });
    $(".chart__route").setAttribute("viewBox", `0 0 ${W} ${H}`);
    $("#chartPath").setAttribute("d", pts.map((p, i) => i
      ? `Q ${(pts[i - 1][0] + p[0]) / 2 + (i % 2 ? -1 : 1) * W * .06} ${(pts[i - 1][1] + p[1]) / 2 + (i % 2 ? 1 : -1) * H * .08} ${p[0]} ${p[1]}`
      : `M ${p[0]} ${p[1]}`).join(" "));
  }
  const currentStop = () => { let c = 0; stops.forEach((s, i) => { const el = $(s.t); if (el && el.getBoundingClientRect().top < innerHeight * .5) c = i; }); return c; };
  let chartOpen = false, sailing = false;
  function openChart() {
    chartOpen = true; chart.style.visibility = "visible"; chart.setAttribute("aria-hidden", "false"); lenis.stop();
    layoutChart();
    const c = currentStop(); isleEls.forEach((el, i) => el.classList.toggle("is-here", i === c));
    gsap.set(cship, { x: pts[c][0], y: pts[c][1] });
    const path = $("#chartPath"), len = path.getTotalLength();
    gsap.timeline()
      .to(chart, { opacity: 1, duration: .3 })
      .fromTo(".chart__paper", { scaleY: .05, rotationX: 70 }, { scaleY: 1, rotationX: 0, duration: .8, ease: "power3.out" }, 0)
      .fromTo(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", onComplete: () => { path.style.strokeDasharray = "6 8"; } }, .35)
      .fromTo(isleEls, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: .07, duration: .5, ease: "back.out(2)" }, .45)
      .fromTo(cship, { opacity: 0 }, { opacity: 1, duration: .4 }, .9);
  }
  function closeChart(target) {
    chartOpen = false; chart.setAttribute("aria-hidden", "true");
    gsap.to(chart, { opacity: 0, duration: .35, onComplete: () => { chart.style.visibility = "hidden"; lenis.start(); if (target) lenis.scrollTo(target, { duration: 1.6, offset: -10 }); } });
  }
  isleEls.forEach((el, i) => el.addEventListener("click", () => {
    if (sailing) return; sailing = true;
    isleEls.forEach(x => x.classList.toggle("is-here", x === el));
    gsap.to(cship, { x: pts[i][0], y: pts[i][1], duration: 1, ease: "power2.inOut",
      onComplete: () => { sailing = false; closeChart(stops[i].t); } });
  }));
  $("#openChart").addEventListener("click", openChart);
  $("#closeChart").addEventListener("click", () => closeChart());
  chart.addEventListener("click", e => { if (e.target === chart) closeChart(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && chartOpen) closeChart(); });
  addEventListener("resize", () => { if (chartOpen) layoutChart(); });

  /* ── lightbox (films + reels) ── */
  const lb = $("#lightbox"), lbv = $("#lbVideo");
  const openLb = (src, vertical) => { lbv.src = src; lbv.muted = false; lb.classList.toggle("is-vertical", !!vertical); lb.classList.add("on"); lbv.play().catch(() => {}); lenis.stop(); };
  const closeLb = () => { lb.classList.remove("on"); lbv.pause(); lbv.removeAttribute("src"); lenis.start(); };
  $$(".film__hit,.film__watch").forEach(b => b.addEventListener("click", () => openLb(b.dataset.video)));
  reels.forEach(r => $(".reel__phone", r).addEventListener("click", () => openLb(r.dataset.video, true)));
  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && lb.classList.contains("on")) closeLb(); });

  /* ── custom cursor + magnetic buttons ── */
  const cur = $(".cursor");
  if (matchMedia("(hover:hover)").matches) {
    const xTo = gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }), yTo = gsap.quickTo(cur, "y", { duration: .35, ease: "power3" });
    addEventListener("mousemove", e => { xTo(e.clientX); yTo(e.clientY); });
    $$(".film__hit,.reel__phone").forEach(b => {
      b.addEventListener("mouseenter", () => cur.classList.add("is-play"));
      b.addEventListener("mouseleave", () => cur.classList.remove("is-play"));
    });
    $$(".btn,.bar__map").forEach(b => {
      b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
      b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }));
    });
  }

  /* ── contact ── */
  gsap.from(".contact__card > *", { y: 40, opacity: 0, stagger: .1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });
  gsap.from("#bottle", { x: -200, rotation: -40, opacity: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });
  const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 2800); };
  $("#mailLink").textContent = S.email; $("#mailLink").href = `mailto:${S.email}`;
  const sendBottle = () => gsap.timeline()
    .to(".bottle__svg .cork", { y: -40, rotation: 30, opacity: 0, duration: .5, transformOrigin: "50% 50%" })
    .to("#bottle", { x: 300, rotation: 20, opacity: 0, duration: 1.2, ease: "power2.in" })
    .set("#bottle", { x: 0, rotation: 0, opacity: 1 }).set(".bottle__svg .cork", { y: 0, rotation: 0, opacity: 1 });
  $("#form").addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.target, btn = $("button[type=submit]", form), d = new FormData(form);
    if (d.get("botcheck")) return;
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: S.web3formsKey,
          subject: `New message from ${d.get("name")} (portfolio website)`,
          from_name: "Portfolio website",
          name: d.get("name"), email: d.get("email"), message: d.get("message"),
        }),
      });
      const out = await res.json();
      if (!out.success) throw new Error(out.message || "failed");
      sendBottle(); form.reset();
      toast("Thanks! Your message is on its way. I'll reply soon.");
    } catch (err) {
      toast(`Couldn't send right now. Please email ${S.email}`);
    } finally { btn.disabled = false; btn.textContent = label; }
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
