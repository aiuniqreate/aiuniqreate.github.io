const POSES = {
  pointing: {
    src: "assets/mascots/mascot-pointing-green.webp",
    alt: "AIUNIQREATE hoodie mascot pointing forward",
  },
  present: {
    src: "assets/mascots/mascot-present-white.webp",
    alt: "AIUNIQREATE hoodie mascot presenting",
  },
  idea: {
    src: "assets/mascots/mascot-idea-green.webp",
    alt: "AIUNIQREATE hoodie mascot with an idea",
  },
  wave: {
    src: "assets/mascots/mascot-wave-white.webp",
    alt: "AIUNIQREATE hoodie mascot waving",
  },
};

const REELS = [
  {
    title: "Neon Bike — 10-Step Cinematic 3D Pipeline",
    href: "https://www.instagram.com/reel/DhZvqKGhVhd/",
    keyword: "NEON",
    proof: "Flagship Viral Launch · Live 10-Step Claude Skill · Zero-Shoot 3D",
    cover: "/reels/reel-0-neon-bike.jpg",
    alt: "Instagram Reel cover for the Neon Bike 10-step cinematic 3D pipeline",
    flagship: true,
    links: [
      { label: "Live 10-step demo →", href: "https://aiuniqreate.github.io/make-3d-look-real/example/" },
      { label: "Open-source Claude skill →", href: "https://github.com/aiuniqreate/make-3d-look-real" },
      { label: "Playable Neon Bike Ride →", href: "https://aiuniqreate.github.io/neon-bike-ride/" },
    ],
  },
  {
    title: "Studio Animation System",
    href: "https://www.instagram.com/reel/DhICsEuu4T8/",
    keyword: "STUDIO",
    proof: "Claude Automation Workflow · Instant DM Lead Capture",
    cover: "/reels/reel-1-studio.jpg",
    alt: "Instagram Reel cover for the studio animation system",
    flagship: true,
  },
  {
    title: "Cinematic 3D Film Pipeline",
    href: "https://www.instagram.com/reel/DhPwuU0NPYl/",
    keyword: "CINEMA",
    proof: "Cinematic 3D Pipeline · Zero-Shoot Film",
    cover: "/reels/reel-2-cinema.jpg",
    alt: "Instagram Reel cover for the cinematic 3D film pipeline",
  },
  {
    title: "AAA Worlds Production Study",
    href: "https://www.instagram.com/reel/Dg4Q-KUBcMg/",
    keyword: "GAME",
    proof: "Playable World Study · Browser 3D",
    cover: "/reels/reel-3-aaa-worlds.jpg",
    alt: "Instagram Reel cover for the AAA worlds production study",
  },
  {
    title: "Pixel Game Build",
    href: "https://www.instagram.com/reel/DhKnOj-ztOl/",
    keyword: "GAME",
    proof: "Playable Game Build · Zero-Shoot",
    cover: "/reels/reel-4-pixel-game.jpg",
    alt: "Instagram Reel cover for the pixel game build",
  },
  {
    title: "One Idea to 3D Film",
    href: "https://www.instagram.com/reel/DguQcg3zzIB/",
    keyword: "STUDIO",
    proof: "Concept to 3D Film · Zero-Shoot",
    cover: "/reels/reel-5-3d-film.jpg",
    alt: "Instagram Reel cover for One Idea to 3D Film",
  },
];

const TRACKS = {
  reels: {
    name: "AI Launch Reels",
    detail: "Studio launch films crafted from product UI, website, and launch assets",
  },
  playable: {
    name: "Playable 3D Web Demo",
    detail: "Branded browser experience for a product launch or campaign",
  },
  dm: {
    name: "Custom Claude Skills & DM Systems",
    detail: "Bespoke Claude Skills plus automated comment-to-DM pipelines",
  },
  retainer: {
    name: "Agency White-Label / Retainer",
    detail: "Ongoing production for agency or in-house brand teams",
  },
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const GIFT_RUSH_EMBED = "https://itch.io/embed-upload/21852603?color=07060c";
let giftRushTimer = 0;
let giftRushPlaying = false;

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function setGiftRushCover(failed = false) {
  const frame = $("#rushFrame");
  const cover = $("#rushCover");
  const play = $("#rushPlay");
  const fallback = $("#rushFallback");
  const exit = $("#rushExit");
  $("#giftRushFrame")?.remove();
  giftRushPlaying = false;
  clearTimeout(giftRushTimer);
  giftRushTimer = 0;
  if (cover) cover.hidden = false;
  if (play) play.hidden = failed;
  if (fallback) fallback.hidden = !failed;
  if (exit) exit.hidden = true;
  frame?.classList.toggle("is-fallback", failed);
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
}

function showGiftRushFallback() {
  setGiftRushCover(true);
}

function exitGiftRush() {
  if (!giftRushPlaying && !$("#giftRushFrame")) return;
  setGiftRushCover(false);
}

function playGiftRush() {
  const frame = $("#rushFrame");
  if (!frame || giftRushPlaying) return;
  if (!hasWebGL()) {
    showGiftRushFallback();
    return;
  }
  const iframe = document.createElement("iframe");
  iframe.id = "giftRushFrame";
  iframe.className = "rush-iframe";
  iframe.title = "Gift Rush — 3D Christmas Arcade Game by AIUNIQreate";
  iframe.allow = "autoplay; fullscreen *; gamepad; cross-origin-isolated; web-share";
  iframe.allowFullscreen = true;
  iframe.src = frame.dataset.embed || GIFT_RUSH_EMBED;
  let settled = false;
  const fail = () => {
    if (settled) return;
    settled = true;
    showGiftRushFallback();
  };
  iframe.addEventListener("error", fail);
  iframe.addEventListener("load", () => {
    settled = true;
    clearTimeout(giftRushTimer);
    giftRushTimer = 0;
  });
  giftRushTimer = setTimeout(fail, 12000);
  $("#rushCover").hidden = true;
  $("#rushFallback").hidden = true;
  $("#rushPlay").hidden = true;
  $("#rushExit").hidden = false;
  frame.append(iframe);
  giftRushPlaying = true;
}

function bindGiftRush() {
  const cabinet = $("#rushCabinet");
  const button = $("#rushFullscreen");
  if (!cabinet || !button) return;
  $("#rushPlay")?.addEventListener("click", playGiftRush);
  $("#rushExit")?.addEventListener("click", exitGiftRush);
  button.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await cabinet.requestFullscreen();
    } catch {
      $("#giftRushFrame")?.requestFullscreen?.();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    button.textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
  });
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !giftRushPlaying) return;
    event.preventDefault();
    exitGiftRush();
  }, true);
}

function bindSheen(root = document) {
  if (reduceMotion() || !finePointer()) return;
  $$(".sheen", root).forEach((card) => {
    if (card.dataset.sheenBound) return;
    card.dataset.sheenBound = "1";
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

async function copyText(value, button, idleLabel) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  button.textContent = "Copied ✓";
  button.classList.add("is-copied");
  clearTimeout(button._t);
  button._t = setTimeout(() => {
    button.textContent = idleLabel;
    button.classList.remove("is-copied");
  }, 1600);
}

function reelCard(reel, index) {
  const article = document.createElement("article");
  article.className = reel.flagship ? "reel-card reel-card-flagship sheen" : "reel-card sheen";
  article.dataset.reveal = "";
  article.style.setProperty("--reveal-delay", `${index * 40}ms`);
  article.setAttribute("aria-label", reel.title);

  const preview = document.createElement("a");
  preview.className = "reel-preview";
  preview.href = reel.href;
  preview.target = "_blank";
  preview.rel = "noopener noreferrer";
  preview.setAttribute("aria-label", `Watch ${reel.title} on Instagram`);

  const cover = document.createElement("img");
  cover.className = "reel-cover";
  cover.src = reel.cover;
  cover.alt = reel.alt;
  cover.width = 361;
  cover.height = 640;
  preview.append(cover);

  const meta = document.createElement("div");
  meta.className = "reel-meta";
  const title = document.createElement("strong");
  title.textContent = reel.title;
  const proof = document.createElement("span");
  proof.className = "reel-proof";
  proof.textContent = reel.proof;
  const chip = document.createElement("button");
  chip.className = "reel-chip";
  chip.type = "button";
  chip.dataset.label = `Live DM Funnel Keyword: ${reel.keyword}`;
  chip.textContent = chip.dataset.label;
  chip.setAttribute("aria-label", `Copy keyword ${reel.keyword}`);
  chip.addEventListener("click", () => copyText(reel.keyword, chip, chip.dataset.label));
  meta.append(title, proof, chip);

  const actions = document.createElement("div");
  actions.className = "reel-actions";
  const open = document.createElement("a");
  open.className = "btn";
  open.href = reel.href;
  open.target = "_blank";
  open.rel = "noopener noreferrer";
  open.textContent = "Watch on Instagram →";
  actions.append(open);
  (reel.links || []).forEach((link) => {
    const extra = document.createElement("a");
    extra.className = "text-link reel-extra";
    extra.href = link.href;
    extra.target = "_blank";
    extra.rel = "noopener noreferrer";
    extra.textContent = link.label;
    actions.append(extra);
  });

  if (reel.flagship) {
    const body = document.createElement("div");
    body.className = "reel-body";
    body.append(meta, actions);
    article.append(preview, body);
  } else {
    article.append(preview, meta, actions);
  }
  return article;
}

function renderReels() {
  const flagships = $("#reelFlagships");
  const track = $("#reelTrack");
  if (!flagships || !track) return;
  flagships.replaceChildren();
  track.replaceChildren();
  REELS.forEach((reel, index) => {
    const card = reelCard(reel, index);
    (reel.flagship ? flagships : track).appendChild(card);
  });
  bindSheen(flagships);
  bindSheen(track);
}

let revealObserver = null;

function revealNow(items) {
  items.forEach((el) => el.classList.add("is-in"));
}

function bindReveal() {
  const items = $$("[data-reveal]");
  if (reduceMotion()) {
    revealNow(items);
    return;
  }
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  items.forEach((el) => revealObserver.observe(el));
}

function bindPoses() {
  const image = $("#heroMascot");
  const buttons = $$("[data-pose]");
  if (!image || !buttons.length) return;
  const order = buttons.map((button) => button.dataset.pose);
  let index = 0;
  let timer = 0;

  const show = (pose) => {
    const next = POSES[pose];
    if (!next) return;
    image.src = next.src;
    image.alt = next.alt;
    buttons.forEach((button) => {
      const on = button.dataset.pose === pose;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    index = Math.max(0, order.indexOf(pose));
  };

  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };

  const start = () => {
    if (reduceMotion() || timer) return;
    timer = setInterval(() => {
      index = (index + 1) % order.length;
      show(order[index]);
    }, 5200);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      show(button.dataset.pose);
      stop();
      start();
    });
  });

  const stage = $(".hero-stage");
  stage?.addEventListener("pointerenter", stop);
  stage?.addEventListener("pointerleave", start);
  start();
}

function bindScrollProgress() {
  const bar = $("#scrollProgress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function briefState() {
  const track = $(".track-card.is-on")?.dataset.track || "reels";
  return {
    track,
    timeline: $("[data-timeline].is-on")?.dataset.timeline || "Not chosen",
    budget: $("[data-budget].is-on")?.dataset.budget || "Not chosen",
    brand: $("#briefBrand")?.value.trim() || "",
    goal: $("#briefGoal")?.value.trim() || "",
    notes: $("#briefNotes")?.value.trim() || "",
  };
}

function draftEmail() {
  const state = briefState();
  const track = TRACKS[state.track];
  const who = state.brand || "a new studio project";
  const subject = `${track.name} — ${who}`;
  const body = [
    "Hello AIUNIQREATE studio,",
    "",
    `We would like to discuss ${track.name} for ${who}.`,
    "",
    `Engagement: ${track.name}`,
    `Scope: ${track.detail}`,
    `Company / Agency: ${state.brand || "[Company or agency name]"}`,
    `Website / Product URL: ${state.goal || "[Website or product URL]"}`,
    `Timeline: ${state.timeline}`,
    `Budget: ${state.budget}`,
    `Brief notes: ${state.notes || "[Launch goal, audience, and deliverables]"}`,
    "",
    "Please confirm scope, timeline, and rate by email.",
    "",
    "Thank you,",
    state.brand || "[Company or agency name]",
  ].join("\n");
  return { subject, body };
}

function renderDraft() {
  if (!$("#draftSubject")) return;
  const draft = draftEmail();
  $("#draftSubject").textContent = draft.subject;
  $("#draftBody").textContent = draft.body;
  $("#openDraft").href = `mailto:aiuniqreate@gmail.com?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
}

function selectTrack(track, scroll = false) {
  $$("[data-track]").forEach((card) => {
    const on = card.dataset.track === track;
    card.classList.toggle("is-on", on);
    card.setAttribute("aria-pressed", String(on));
  });
  renderDraft();
  if (scroll) $("#brief")?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
}

function bindBrief() {
  if (!$("#brief")) return;
  $$("[data-track]").forEach((card) => {
    card.addEventListener("click", () => selectTrack(card.dataset.track));
  });
  $$("[data-select-track]").forEach((button) => {
    button.addEventListener("click", () => selectTrack(button.dataset.selectTrack, true));
  });
  const bindExclusive = (selector) => {
    $$(selector).forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(selector).forEach((other) => {
          const on = other === chip;
          other.classList.toggle("is-on", on);
          other.setAttribute("aria-pressed", String(on));
        });
        renderDraft();
      });
    });
  };
  bindExclusive("[data-timeline]");
  bindExclusive("[data-budget]");
  ["briefBrand", "briefGoal", "briefNotes"].forEach((id) => {
    $(`#${id}`)?.addEventListener("input", renderDraft);
  });
  $("#copyDraft")?.addEventListener("click", async () => {
    const draft = draftEmail();
    const text = `To: aiuniqreate@gmail.com\nSubject: ${draft.subject}\n\n${draft.body}`;
    await copyText(text, $("#copyDraft"), "Copy Brief");
  });
  renderDraft();
}

function bindMenu() {
  const menuBtn = $("#menuBtn");
  const menu = $("#mobileMenu");
  if (!menuBtn || !menu) return;
  menuBtn.addEventListener("click", () => {
    const open = menu.hasAttribute("hidden");
    menu.toggleAttribute("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#mobileMenu a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function init() {
  bindMenu();
  bindGiftRush();
  $$(".faq-item").forEach((item) => {
    item.querySelector("summary")?.addEventListener("click", () => {
      if (item.open) return;
      $$(".faq-item").forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  renderReels();
  bindPoses();
  bindSheen();
  bindReveal();
  bindScrollProgress();
  bindBrief();
}

init();
