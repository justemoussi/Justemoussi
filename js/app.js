/*
 * Trésors de la Sunnah — Interface
 * --------------------------------
 * Relie le moteur (engine.js) au DOM : navigation entre écrans, configuration,
 * zones de buzzers, chronomètres, carte retournable, résultats, bibliothèque.
 */
(function (TS) {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const qsa = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Texte français : la formule ﷺ est rendue avec une police arabe adaptée */
  const rich = (s) => esc(s).replace(/ﷺ/g, '<span class="saw">ﷺ</span>');

  /* Identité de chaque joueur : couleur + symbole distincts */
  const PLAYER_STYLES = [
    { color: "#127A5C", soft: "#E2EFE8", symbol: "star8", label: "Étoile" },
    { color: "#B08A45", soft: "#F4EAD6", symbol: "crescent", label: "Croissant" },
    { color: "#2E6A7E", soft: "#E0ECEF", symbol: "diamond", label: "Losange" },
    { color: "#A35A3F", soft: "#F3E3DB", symbol: "hexagon", label: "Hexagone" }
  ];
  const symbolSvg = (sym, cls) =>
    `<svg class="${cls || "sym"}" viewBox="${sym === "star8" ? "0 0 100 100" : "0 0 24 24"}" aria-hidden="true"><use href="#i-${sym}"/></svg>`;

  /* Version : « mobile » (smartphone, buzzers tactiles) ou « desktop » (ordinateur, clavier) */
  const DESKTOP = TS.LAYOUT === "desktop";
  /* Touches de buzzer sur ordinateur : réparties sur le clavier pour 4 joueurs côte à côte */
  const BUZZ_KEYS = ["a", "f", "j", "l"];

  const catById = {};
  TS.CATEGORIES.forEach((c) => { catById[c.id] = c; });

  /* ═════════ État de l'application ═════════ */
  const saved = TS.Store.get("lastSetup") || {};
  const setup = {
    count: saved.count || 1,
    names: saved.names || ["", "", "", ""],
    category: saved.category || "all",
    level: saved.level || 0,
    total: saved.total || 10,
    streakBonus: saved.streakBonus !== undefined ? saved.streakBonus : true,
    faceToFace: !!saved.faceToFace
  };
  let game = null;
  let lastConfig = null;
  let flipped = false;
  let hiddenJudge = false;
  let lastTickSecond = null;
  let libraryBuilt = false;

  /* ═════════ Navigation ═════════ */
  function show(name) {
    qsa(".screen").forEach((s) => s.classList.toggle("is-active", s.id === "screen-" + name));
    const screen = $("screen-" + name);
    const sc = screen && screen.querySelector(".scroll");
    if (sc) sc.scrollTop = 0;
    if (name === "home") renderHonor();
    if (name === "setup") renderSetup();
    if (name === "library") renderLibrary();
  }

  /* ═════════ Accueil : tableau d'honneur ═════════ */
  function renderHonor() {
    const top = TS.Store.topScores(5);
    const solo = TS.Store.get("soloBest");
    const box = $("home-honor");
    if (!top.length) { box.hidden = true; return; }
    box.hidden = false;
    $("honor-list").innerHTML =
      top.map((e, i) => `
        <li class="honor-item">
          <span class="honor-rank">${i + 1}</span>
          <span class="honor-name">${esc(e.name)}</span>
          <span class="honor-meta">${e.games} partie${e.games > 1 ? "s" : ""}</span>
          <span class="honor-score">${e.best}</span>
        </li>`).join("") +
      (solo > 0 ? `<li class="honor-item honor-solo"><span class="honor-rank">${symbolSvg("star8", "sym sym-xs")}</span><span class="honor-name">Record solo</span><span class="honor-meta"></span><span class="honor-score">${solo}</span></li>` : "") +
      `<li class="honor-reset"><button class="link-btn link-btn-small" data-action="reset-scores">Effacer les scores</button></li>`;
  }

  /* ═════════ Configuration ═════════ */
  function renderSetup() {
    qsa("#count-seg button").forEach((b) => b.classList.toggle("is-on", +b.dataset.count === setup.count));
    $("count-hint").textContent = DESKTOP
      ? (setup.count === 1
        ? "Mode solo : buzzez avec la touche A, la barre d'espace ou la souris."
        : "Chaque joueur buzze avec sa touche : " + BUZZ_KEYS.slice(0, setup.count).map((k) => k.toUpperCase()).join(", ") + " (ou d'un clic).")
      : setup.count === 1
      ? "Mode solo : un grand buzzer, vous vous évaluez honnêtement."
      : setup.count === 2 ? "Écran partagé en deux zones de buzzer."
      : setup.count === 3 ? "Écran partagé en trois zones équilibrées."
      : "Écran partagé en grille 2 × 2.";

    $("players-edit").innerHTML = Array.from({ length: setup.count }, (_, i) => {
      const st = PLAYER_STYLES[i];
      return `
        <label class="player-row" style="--pc:${st.color};--ps:${st.soft}">
          <span class="player-badge">${symbolSvg(st.symbol)}</span>
          <span class="player-field">
            <small>Joueur ${i + 1} · ${st.label}${DESKTOP ? ` · touche <kbd>${BUZZ_KEYS[i].toUpperCase()}</kbd>` : ""}</small>
            <input type="text" maxlength="16" data-name-index="${i}" placeholder="Joueur ${i + 1}" value="${esc(setup.names[i] || "")}" autocomplete="off" enterkeyhint="done">
          </span>
        </label>`;
    }).join("");

    $("cat-chips").innerHTML = [{ id: "all", short: "Toutes" }].concat(TS.CATEGORIES).map((c) =>
      `<button class="chip ${setup.category === c.id ? "is-on" : ""}" data-cat="${c.id}" title="${esc(c.name || "Toutes les catégories")}">${esc(c.short)}</button>`
    ).join("");

    qsa("#level-seg button").forEach((b) => b.classList.toggle("is-on", +b.dataset.level === setup.level));
    qsa("#total-seg button").forEach((b) => b.classList.toggle("is-on", +b.dataset.total === setup.total));
    $("opt-streak").checked = setup.streakBonus;
    $("opt-face").checked = setup.faceToFace;
    qsa("[data-multi-only]").forEach((el) => { el.hidden = setup.count === 1 || DESKTOP; });
    updateAvailable();
  }

  function filteredQuestions(cat, level) {
    return TS.QUESTIONS.filter((q) => (cat === "all" || q.cat === cat) && (!level || q.lvl === level));
  }

  function updateAvailable() {
    const n = filteredQuestions(setup.category, setup.level).length;
    const hint = $("available-hint");
    const btn = document.querySelector('[data-action="launch-game"]');
    btn.disabled = n === 0;
    if (n === 0) hint.textContent = "Aucune question ne correspond à ces critères.";
    else if (n < setup.total) hint.textContent = `${n} question${n > 1 ? "s" : ""} disponible${n > 1 ? "s" : ""} pour ces critères : la partie en comptera ${n}.`;
    else hint.textContent = `${n} questions disponibles pour ces critères.`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* Priorité aux questions jamais vues, puis progression de difficulté */
  function pickQuestions(cat, level, total) {
    const pool = filteredQuestions(cat, level);
    const seen = TS.Store.get("seen") || [];
    const fresh = shuffle(pool.filter((q) => seen.indexOf(q.id) === -1));
    const old = pool.filter((q) => seen.indexOf(q.id) !== -1)
      .sort((a, b) => seen.indexOf(a.id) - seen.indexOf(b.id)); // les plus anciennes d'abord
    return fresh.concat(old).slice(0, total).sort((a, b) => a.lvl - b.lvl);
  }

  function persistSetup() {
    TS.Store.set("lastSetup", Object.assign({}, setup));
  }

  function configFromSetup() {
    return {
      players: Array.from({ length: setup.count }, (_, i) => Object.assign({
        name: (setup.names[i] || "").trim() || `Joueur ${i + 1}`
      }, PLAYER_STYLES[i])),
      category: setup.category,
      level: setup.level,
      total: setup.total,
      streakBonus: setup.streakBonus,
      faceToFace: !DESKTOP && setup.faceToFace && setup.count > 1
    };
  }

  /* ═════════ Partie ═════════ */
  function startGame(config) {
    if (game) game.destroy();
    lastConfig = config;
    const questions = pickQuestions(config.category, config.level, config.total);
    if (!questions.length) { toast("Aucune question disponible."); return; }

    game = new TS.Game({
      players: config.players,
      questions: questions,
      settings: { streakBonus: config.streakBonus, rebound: true }
    });
    game.config = config;

    game.on("question", onQuestion)
      .on("phase", onPhase)
      .on("tick-main", onTickMain)
      .on("tick-answer", onTickAnswer)
      .on("buzz", onBuzz)
      .on("score", onScore)
      .on("answer-timeout", onAnswerTimeout)
      .on("main-timeout", () => { TS.Sound.play("timeout"); })
      .on("end", onEnd);

    buildZones(config);
    renderRanking(true);
    show("game");
    game.start();
  }

  /* Zones de buzzers adaptées au nombre de joueurs */
  function buildZones(config) {
    const n = config.players.length;
    const top = config.faceToFace ? game.players.slice(Math.ceil(n / 2)) : [];
    const bottom = game.players.filter((p) => top.indexOf(p) === -1);
    const screen = $("screen-game");
    screen.dataset.players = n;
    screen.classList.toggle("is-face", top.length > 0);
    screen.classList.toggle("is-solo", n === 1);

    const zoneHtml = (p, flippedZone) => `
      <div class="zone ${flippedZone ? "is-flipped" : ""}" data-pid="${p.id}" style="--pc:${p.color};--ps:${p.soft || PLAYER_STYLES[p.id].soft}">
        <div class="zone-head">
          <span class="zone-sym">${symbolSvg(p.symbol)}</span>
          <span class="zone-name">${esc(p.name)}</span>
          ${DESKTOP ? `<kbd class="zone-key" title="Touche de buzzer">${BUZZ_KEYS[p.id].toUpperCase()}</kbd>` : ""}
          <span class="zone-score" data-score>0</span>
        </div>
        <div class="buzzer" role="button" aria-label="Buzzer de ${esc(p.name)}">
          <span class="buzzer-ring"></span>
          <span class="buzzer-cap">${symbolSvg(p.symbol, "sym buzzer-sym")}</span>
        </div>
        <span class="zone-status" data-status></span>
        <span class="zone-bar"><span data-bar></span></span>
        <span class="zone-float" data-float></span>
      </div>`;

    const fill = (el, list, flip) => {
      el.innerHTML = list.map((p) => zoneHtml(p, flip)).join("");
      el.style.setProperty("--cols", list.length === 4 && !DESKTOP ? 2 : Math.max(1, list.length));
      el.hidden = list.length === 0;
    };
    fill($("zones-top"), top, true);
    fill($("zones-bottom"), bottom, false);

    qsa(".zone").forEach((z) => {
      const pid = +z.dataset.pid;
      z.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        tryBuzz(pid);
      });
      z.addEventListener("contextmenu", (e) => e.preventDefault());
    });
  }

  const zoneEl = (pid) => document.querySelector(`.zone[data-pid="${pid}"]`);

  function tryBuzz(pid) {
    if (!game) return;
    TS.Sound.unlock();
    if (game.phase === "open" && !game.isEligible(pid)) {
      const z = zoneEl(pid);
      if (z) { z.classList.remove("nudge"); void z.offsetWidth; z.classList.add("nudge"); }
      return;
    }
    game.buzz(pid);
  }

  /* ─── Événements du moteur ─── */
  function onQuestion({ index, question }) {
    const total = game.questions.length;
    $("progress-label").textContent = `Question ${index + 1} / ${total}`;
    $("progress-fill").style.width = `${((index) / total) * 100}%`;
    const cat = catById[question.cat];
    $("q-cat").textContent = cat ? cat.short : "";
    $("q-level").textContent = TS.LEVELS[question.lvl];
    $("q-level").dataset.level = question.lvl;
    $("q-text").innerHTML = rich(question.q);
    const card = $("q-card");
    card.classList.remove("enter");
    void card.offsetWidth;
    card.classList.add("enter");
    resetFlip(true);
    $("launch-hint").textContent = DESKTOP
      ? (game.isSolo()
        ? "Lisez la question, puis lancez le chronomètre (Espace)."
        : "Lisez la question à voix haute, puis lancez-la (Espace) : les touches de buzzer s'activeront.")
      : game.isSolo()
      ? "Lisez la question, puis lancez le chronomètre."
      : "Lisez la question à voix haute, puis lancez-la : les buzzers s'activeront.";
    $("stage").scrollTop = 0;
  }

  function showPanel(name) {
    ["launch", "timer", "answer", "rebound", "reveal"].forEach((p) => {
      $("panel-" + p).hidden = p !== name;
    });
  }

  function onPhase(data) {
    const phase = data.phase;
    const screen = $("screen-game");
    screen.dataset.phase = phase;
    updateZones();

    switch (phase) {
      case "ready":
        showPanel("launch");
        break;

      case "open": {
        showPanel("timer");
        lastTickSecond = null;
        setRing("main", 1, game.settings.mainTime);
        const label = $("timer-label");
        if (data.rebound) {
          const names = game.eligiblePlayers().map((p) => p.name).join(", ");
          label.innerHTML = `<span class="label-strong">Rebond !</span> À vous : ${esc(names)}`;
          TS.Sound.play("tap");
        } else {
          label.innerHTML = game.isSolo()
            ? `<span class="label-strong">Buzzez</span> dès que vous connaissez la réponse`
            : `<span class="label-strong">Buzzez !</span> Le plus rapide prend la main`;
          TS.Sound.play("launch");
        }
        break;
      }

      case "answering": {
        showPanel("answer");
        const p = game.players[game.responder];
        const banner = $("answer-banner");
        banner.style.setProperty("--pc", p.color);
        $("answer-who").innerHTML = `${symbolSvg(p.symbol)} ${esc(p.name)}`;
        banner.classList.remove("pop");
        void banner.offsetWidth;
        banner.classList.add("pop");
        setRing("answer", 1, game.settings.answerTime);
        break;
      }

      case "rebound": {
        showPanel("rebound");
        resetFlip(false);
        const p = game.players[data.pid];
        const why = data.kind === "wrong" ? "mauvaise réponse" : "temps de réponse écoulé";
        $("rebound-text").innerHTML =
          `<strong>${esc(p.name)}</strong> : ${why}.<br>Les buzzers se rouvrent pour les autres joueurs…`;
        break;
      }

      case "reveal":
        showPanel("reveal");
        $("stage").scrollTop = 0;
        prepareReveal(data);
        break;

      case "judged":
        showPanel("reveal");
        if (!flipped) flipCard();
        renderRevealActions();
        break;

      default:
        break;
    }
  }

  function updateZones() {
    if (!game) return;
    const phase = game.phase;
    game.players.forEach((p) => {
      const z = zoneEl(p.id);
      if (!z) return;
      const out = !game.isEligible(p.id);
      const isResponder = game.responder === p.id;
      z.classList.toggle("is-armed", phase === "open" && !out);
      z.classList.toggle("is-out", out && (phase === "open" || phase === "rebound" || phase === "answering"));
      z.classList.toggle("is-winner", isResponder && (phase === "answering" || phase === "reveal"));
      z.classList.toggle("is-dim", phase === "answering" && !isResponder);
      z.classList.toggle("is-compact", phase === "reveal" || phase === "judged" || (phase === "answering" && game.players.length >= 3));
      const status = z.querySelector("[data-status]");
      let txt = "";
      if (phase === "answering" && isResponder) txt = "C'est à toi de répondre !";
      else if (phase === "open" && !out) txt = "";
      else if (out && (phase === "open" || phase === "rebound")) txt = "A déjà répondu";
      else if (phase === "ready") txt = "En attente…";
      status.textContent = txt;
      if (phase !== "answering") z.querySelector("[data-bar]").style.width = "0%";
    });
  }

  function setRing(which, pct, seconds) {
    const ring = $(which + "-ring");
    ring.querySelector(".ring-fg").style.strokeDashoffset = String(100 - pct * 100);
    $(which + "-value").textContent = seconds;
    ring.classList.toggle("is-warn", seconds <= 10 && seconds > 5 && which === "main");
    ring.classList.toggle("is-danger", seconds <= (which === "main" ? 5 : 3));
  }

  function onTickMain({ remaining, duration }) {
    const sec = Math.ceil(remaining / 1000);
    setRing("main", remaining / (game.settings.mainTime * 1000), sec);
    if (sec !== lastTickSecond) {
      if (lastTickSecond !== null && sec <= 5 && sec > 0) TS.Sound.play("tick");
      lastTickSecond = sec;
    }
  }

  function onTickAnswer({ remaining, duration }) {
    const sec = Math.ceil(remaining / 1000);
    const pct = remaining / duration;
    setRing("answer", pct, sec);
    const z = zoneEl(game.responder);
    if (z) z.querySelector("[data-bar]").style.width = `${pct * 100}%`;
  }

  function onBuzz({ pid }) {
    TS.Sound.play("buzz");
    TS.vibrate(60);
    const z = zoneEl(pid);
    if (z) { z.classList.remove("buzzed"); void z.offsetWidth; z.classList.add("buzzed"); }
  }

  function onAnswerTimeout({ pid }) {
    TS.Sound.play("timeout");
    TS.vibrate([40, 60, 40]);
    toast(`${game.players[pid].name} : temps écoulé, réponse non donnée.`);
  }

  function onScore({ pid, delta, bonus, correct }) {
    const p = game.players[pid];
    const z = zoneEl(pid);
    if (z) {
      z.querySelector("[data-score]").textContent = p.score;
      const f = z.querySelector("[data-float]");
      f.textContent = (delta > 0 ? "+" : "−") + Math.abs(delta) + (bonus ? " ★" : "");
      f.className = "zone-float " + (correct ? "is-good" : "is-bad");
      void f.offsetWidth;
      f.classList.add("go");
      z.classList.remove("is-correct", "is-wrong");
      void z.offsetWidth;
      z.classList.add(correct ? "is-correct" : "is-wrong");
    }
    if (correct) {
      TS.Sound.play("correct");
      burst(z);
      if (bonus) toast(`Série de ${TS.Game.STREAK_SIZE} ! Bonus de +${bonus} pour ${p.name}`);
    } else {
      TS.Sound.play("wrong");
      TS.vibrate([30, 50, 30]);
    }
    renderRanking(false);
  }

  /* ─── Carte retournable ─── */
  function resetFlip(immediate) {
    const card = $("flip-card");
    hiddenJudge = false;
    if (!flipped && !card.classList.contains("is-flipped")) {
      $("flip-back").innerHTML = "";
      return;
    }
    flipped = false;
    card.classList.remove("is-flipped");
    // le contenu de la réponse est retiré du DOM après le retournement
    const clear = () => { if (!flipped) $("flip-back").innerHTML = ""; };
    if (immediate) clear(); else setTimeout(clear, 700);
  }

  function prepareReveal(data) {
    const status = $("reveal-status");
    if (data.reason === "answered") {
      const p = game.players[game.responder];
      status.innerHTML = `Réponse de <strong style="color:${p.color}">${esc(p.name)}</strong>`;
    } else if (data.reason === "timeout") {
      status.textContent = game.isSolo() ? "Temps écoulé !" : "Temps écoulé : personne n'a buzzé.";
    } else {
      status.textContent = game.isSolo() ? "Temps de réponse écoulé." : "Aucune bonne réponse donnée.";
    }
    resetFlip(true);
    renderRevealActions();
  }

  function buildBack(q) {
    const h = q.h ? TS.HADITHS[q.h] : null;
    let html = `<div class="back-scroll">
      <span class="back-label reveal-item">${symbolSvg("star8", "sym sym-xs")} Bonne réponse</span>
      <p class="back-answer reveal-item">${rich(q.a)}</p>
      <div class="back-expl reveal-item"><span class="tag">Explication</span><p>${rich(q.ex)}</p></div>`;
    if (h) {
      html += `<div class="back-hadith reveal-item">
        <span class="tag tag-type tag-${h.type}">${esc(TS.HADITH_TYPES[h.type])}</span>
        <p class="ar" dir="rtl" lang="ar">${esc(h.ar)}</p>
        <p class="fr">« ${rich(h.fr)} »</p>
        <p class="ref"><strong>${esc(TS.formatRef(h))}</strong> · ${esc(h.livre)} · Rapporté par ${esc(h.rapporteur)}</p>
      </div>`;
    }
    if (q.ref) html += `<p class="ref reveal-item"><strong>Source :</strong> ${esc(q.ref)}</p>`;
    html += `</div>`;
    return html;
  }

  function flipCard() {
    if (!game || flipped) return;
    if (game.phase !== "reveal" && game.phase !== "judged") return;
    flipped = true;
    $("flip-back").innerHTML = buildBack(game.current());
    $("flip-back").scrollTop = 0;
    $("flip-card").classList.add("is-flipped");
    TS.Sound.play("flip");
    renderRevealActions();
    setTimeout(() => {
      const a = $("reveal-actions");
      if (a && a.scrollIntoView) a.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 900);
  }

  function renderRevealActions() {
    const box = $("reveal-actions");
    const phase = game.phase;
    const isLast = game.index + 1 >= game.questions.length;
    const nextBtn = `<button class="btn btn-gold btn-xl btn-block" data-action="next-question">
        ${isLast ? "Voir les résultats" : "Question suivante"} <svg class="ico"><use href="#i-next"/></svg></button>`;

    if (phase === "judged") {
      const log = game.currentLog();
      let fb = "";
      if (log.correctBy !== null) {
        const p = game.players[log.correctBy];
        fb = `<p class="feedback is-good">${symbolSvg("star8", "sym sym-xs")} Bravo ${esc(p.name)} ! Masha'Allah.</p>`;
      } else {
        fb = `<p class="feedback is-bad">La bonne réponse est affichée ci-dessus.</p>`;
      }
      box.innerHTML = fb + nextBtn;
      return;
    }

    if (phase === "reveal" && game.responder === null) {
      box.innerHTML = flipped ? nextBtn
        : `<p class="hint center">Touchez la carte pour découvrir la réponse.</p>`;
      return;
    }

    if (phase === "reveal") {
      if (flipped || hiddenJudge) {
        box.innerHTML = `
          <div class="judge">
            <button class="btn btn-good btn-lg" data-action="judge" data-correct="1"><svg class="ico"><use href="#i-check"/></svg> Bonne réponse</button>
            <button class="btn btn-bad btn-lg" data-action="judge" data-correct="0"><svg class="ico"><use href="#i-x"/></svg> Mauvaise réponse</button>
          </div>`;
      } else {
        const canRebound = !game.isSolo() && game.eligiblePlayers().length > 1;
        box.innerHTML = `<p class="hint center">Touchez la carte pour révéler la réponse, puis validez.</p>` +
          (canRebound ? `<button class="link-btn link-btn-small center-block" data-action="hidden-judge"><svg class="ico"><use href="#i-eye"/></svg> Valider sans révéler (animateur)</button>` : "");
      }
    }
  }

  /* ─── Classement dynamique (avec animation de réordonnancement) ─── */
  function renderRanking(initial) {
    const strip = $("rank-strip");
    if (!game) return;
    if (game.isSolo()) {
      const p = game.players[0];
      const best = TS.Store.get("soloBest") || 0;
      strip.innerHTML = `
        <span class="solo-stat"><small>Score</small><strong>${p.score}</strong></span>
        <span class="solo-stat"><small>Série</small><strong>${p.streak}</strong></span>
        <span class="solo-stat"><small>Bonnes</small><strong>${p.correct}</strong></span>
        <span class="solo-stat"><small>Record</small><strong>${Math.max(best, p.score)}</strong></span>`;
      return;
    }
    const before = {};
    qsa(".rank-chip", strip).forEach((c) => { before[c.dataset.pid] = c.getBoundingClientRect().left; });
    const ranking = game.ranking();
    strip.innerHTML = ranking.map((p, i) => `
      <span class="rank-chip ${i === 0 && p.score > 0 ? "is-lead" : ""}" data-pid="${p.id}" style="--pc:${p.color}">
        <span class="rank-pos">${i + 1}</span>${symbolSvg(p.symbol, "sym sym-xs")}
        <span class="rank-name">${esc(p.name)}</span><strong class="rank-score">${p.score}</strong>
      </span>`).join("");
    if (initial) return;
    qsa(".rank-chip", strip).forEach((c) => {
      const old = before[c.dataset.pid];
      if (old === undefined) return;
      const dx = old - c.getBoundingClientRect().left;
      if (!dx) return;
      c.animate([{ transform: `translateX(${dx}px)` }, { transform: "translateX(0)" }],
        { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }

  /* ─── Effets ─── */
  function burst(anchor) {
    const layer = $("fx-layer");
    const host = $("screen-game").getBoundingClientRect();
    const r = (anchor || $("stage")).getBoundingClientRect();
    const cx = r.left + r.width / 2 - host.left;
    const cy = r.top + r.height / 2 - host.top;
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.className = "spark" + (i % 3 === 0 ? " spark-star" : "");
      const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.4;
      const dist = 60 + Math.random() * 90;
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      s.style.setProperty("--dy", Math.sin(angle) * dist - 30 + "px");
      s.style.setProperty("--rot", Math.random() * 360 + "deg");
      layer.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  function confirmModal(title, text, okLabel) {
    return new Promise((resolve) => {
      const m = $("modal");
      $("modal-title").textContent = title;
      $("modal-text").textContent = text;
      $("modal-ok").textContent = okLabel || "Confirmer";
      m.hidden = false;
      const done = (v) => {
        m.hidden = true;
        $("modal-ok").onclick = $("modal-cancel").onclick = m.onclick = null;
        resolve(v);
      };
      $("modal-ok").onclick = () => done(true);
      $("modal-cancel").onclick = () => done(false);
      m.onclick = (e) => { if (e.target === m) done(false); };
    });
  }

  /* ─── Réponse pour l'animateur (appui maintenu) ─── */
  function showPeek() {
    if (!game || !game.current()) return;
    $("peek-answer").innerHTML = rich(game.current().a);
    $("peek").hidden = false;
  }
  function hidePeek() { $("peek").hidden = true; }

  function bindPeek() {
    const btn = $("peek-btn");
    const peek = $("peek");
    const open = (e) => { e.preventDefault(); showPeek(); };
    const close = hidePeek;
    btn.addEventListener("pointerdown", open);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, close));
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
    btn.addEventListener("click", () => { if (peek.hidden === false) setTimeout(close, 1200); });
  }

  /* ═════════ Résultats ═════════ */
  function onEnd() {
    const players = game.players;
    const solo = game.isSolo();
    const ranking = game.ranking();
    const rec = TS.Store.recordGame(players, solo);
    TS.Store.markSeen(game.questions.map((q) => q.id));
    TS.Sound.play("win");

    const hero = $("results-hero");
    if (solo) {
      const p = players[0];
      const total = game.questions.length;
      hero.innerHTML = `
        <div class="results-emblem">${symbolSvg("star8", "sym")}</div>
        <p class="results-kicker">Partie terminée</p>
        <h2 class="results-title">${esc(p.name)}</h2>
        <p class="results-score">${p.score}<small> pts</small></p>
        <p class="results-sub">${p.correct} bonne${p.correct > 1 ? "s" : ""} réponse${p.correct > 1 ? "s" : ""} sur ${total}</p>
        ${rec.newSoloRecord ? `<p class="record-badge">Nouveau record personnel !</p>` : `<p class="results-sub">Record : ${TS.Store.get("soloBest")} pts</p>`}`;
    } else {
      const w = ranking[0];
      const tie = ranking[1] && ranking[1].score === w.score && ranking[1].correct === w.correct;
      hero.innerHTML = `
        <div class="results-emblem" style="--pc:${w.color}">${symbolSvg(w.symbol, "sym")}</div>
        <p class="results-kicker">${tie ? "Égalité au sommet !" : "Le grand gagnant"}</p>
        <h2 class="results-title">${tie ? ranking.filter((p) => p.score === w.score && p.correct === w.correct).map((p) => esc(p.name)).join(" & ") : esc(w.name)}</h2>
        <p class="results-score">${w.score}<small> pts</small></p>
        <p class="results-sub">Qu'Allah vous accorde une science utile.</p>`;
    }

    $("results-list").innerHTML = ranking.map((p, i) => `
      <li class="result-row ${i === 0 ? "is-first" : ""}" style="--pc:${p.color};--ps:${PLAYER_STYLES[p.id].soft}">
        <span class="result-rank">${i + 1}</span>
        <span class="result-sym">${symbolSvg(p.symbol)}</span>
        <div class="result-main">
          <span class="result-name">${esc(p.name)}${p.isRecord ? ` <em class="mini-badge">record</em>` : ""}</span>
          <span class="result-stats">
            <span title="Bonnes réponses">✓ ${p.correct}</span>
            <span title="Mauvaises réponses">✗ ${p.wrong}</span>
            <span title="Buzzers remportés">◉ ${p.buzzes} buzz</span>
            ${p.bonus ? `<span title="Bonus de série">★ +${p.bonus}</span>` : ""}
          </span>
        </div>
        <strong class="result-score">${p.score}</strong>
      </li>`).join("") +
      `<li class="result-legend">✓ bonnes · ✗ mauvaises · ◉ buzzers remportés${players.some((p) => p.bonus) ? " · ★ bonus de série" : ""}</li>`;

    const review = game.reviewList();
    $("review-list").innerHTML = review.length ? review.map((l) => {
      const q = l.question;
      const h = q.h ? TS.HADITHS[q.h] : null;
      const who = [];
      l.wrongBy.forEach((pid) => who.push(`${esc(game.players[pid].name)} (mauvaise réponse)`));
      l.noAnswerBy.forEach((pid) => who.push(`${esc(game.players[pid].name)} (sans réponse)`));
      return `
        <details class="review-item">
          <summary><span class="pill">${esc(catById[q.cat].short)}</span><span class="review-q">${rich(q.q)}</span></summary>
          <div class="review-body">
            <p class="review-a"><strong>Réponse :</strong> ${rich(q.a)}</p>
            <p>${rich(q.ex)}</p>
            ${h ? `<p class="ar" dir="rtl" lang="ar">${esc(h.ar)}</p><p class="ref"><strong>${esc(TS.formatRef(h))}</strong> · ${esc(h.livre)}</p>` : ""}
            ${q.ref ? `<p class="ref"><strong>Source :</strong> ${esc(q.ref)}</p>` : ""}
            ${who.length ? `<p class="review-who">${who.join(" · ")}</p>` : `<p class="review-who">Personne n'a trouvé.</p>`}
          </div>
        </details>`;
    }).join("") : `<p class="empty">Aucune question à revoir : un sans-faute, masha'Allah !</p>`;

    setTimeout(() => show("results"), 350);
  }

  /* ═════════ Bibliothèque ═════════ */
  let libFilter = "all";
  function renderLibrary() {
    if (!libraryBuilt) {
      const filters = [
        { id: "all", label: "Tous" },
        { id: "parole", label: "Paroles prophétiques" },
        { id: "qudsi", label: "Hadiths qudsi" },
        { id: "description", label: "Récits de compagnons" },
        { id: "muslim", label: "Sahih Muslim" }
      ];
      $("lib-filters").innerHTML = filters.map((f) =>
        `<button class="chip ${f.id === libFilter ? "is-on" : ""}" data-lib-filter="${f.id}">${f.label}</button>`).join("");
      libraryBuilt = true;
    }
    const term = $("lib-search").value.trim().toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "");
    const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const usage = {};
    TS.QUESTIONS.forEach((q) => { if (q.h) usage[q.h] = (usage[q.h] || 0) + 1; });

    const list = Object.keys(TS.HADITHS).map((k) => Object.assign({ key: k }, TS.HADITHS[k]))
      .filter((h) => {
        if (libFilter === "muslim" && h.source !== "Sahih Muslim") return false;
        if (["parole", "qudsi", "description"].indexOf(libFilter) !== -1 && h.type !== libFilter) return false;
        if (!term) return true;
        return norm([h.fr, h.ar, h.theme, h.num, h.rapporteur, h.livre, h.commentaire, h.source].join(" ")).indexOf(term) !== -1;
      })
      .sort((a, b) => (a.source === b.source ? a.num - b.num : a.source === "Sahih al-Boukhari" ? -1 : 1));

    $("lib-list").innerHTML = list.length ? list.map((h) => `
      <article class="lib-card">
        <header class="lib-head">
          <span class="lib-num">${esc(h.source.replace("Sahih ", ""))} <strong>n° ${h.num}</strong></span>
          <span class="tag tag-type tag-${h.type}">${esc(TS.HADITH_TYPES[h.type])}</span>
        </header>
        <h4 class="lib-theme">${esc(h.theme)}</h4>
        <p class="ar" dir="rtl" lang="ar">${esc(h.ar)}</p>
        <p class="fr">« ${rich(h.fr)} »</p>
        <p class="ref"><strong>${esc(TS.formatRef(h))}</strong> · Livre : ${esc(h.livre)} · Rapporté par ${esc(h.rapporteur)}</p>
        <div class="lib-comment"><span class="tag">Explication (commentaire)</span><p>${rich(h.commentaire)}</p></div>
        ${usage[h.key] ? `<p class="lib-usage">Utilisé dans ${usage[h.key]} question${usage[h.key] > 1 ? "s" : ""} du jeu</p>` : ""}
      </article>`).join("") : `<p class="empty">Aucun hadith ne correspond à votre recherche.</p>`;
  }

  /* ═════════ Actions (délégation d'événements) ═════════ */
  const actions = {
    "go": (el) => show(el.dataset.target),
    "start-game": () => { show("setup"); },
    "setup-solo": () => { setup.count = 1; show("setup"); },
    "setup-multi": () => { if (setup.count < 2) setup.count = 2; show("setup"); },
    "launch-game": () => { persistSetup(); startGame(configFromSetup()); },
    "replay": () => { if (lastConfig) startGame(lastConfig); },
    "launch-question": () => { TS.Sound.unlock(); game && game.launch(); },
    "answer-given": () => { game && game.answerGiven(); },
    "judge": (el) => { game && game.judge(el.dataset.correct === "1"); },
    "hidden-judge": () => { hiddenJudge = true; renderRevealActions(); },
    "next-question": () => { game && game.next(); },
    "toggle-sound": () => {
      const on = TS.Sound.toggle();
      updateSoundIcons();
      toast(on ? "Son activé" : "Son coupé");
    },
    "quit-game": async () => {
      const ok = await confirmModal("Quitter la partie ?", "La progression de cette partie sera perdue.", "Quitter");
      if (ok && game) { game.destroy(); game = null; show("home"); }
    },
    "reset-scores": async () => {
      const ok = await confirmModal("Effacer les scores ?", "Le tableau d'honneur et le record solo seront supprimés de cet appareil.", "Effacer");
      if (ok) { TS.Store.resetScores(); renderHonor(); toast("Scores effacés"); }
    }
  };

  function updateSoundIcons() {
    const on = TS.Sound.enabled();
    qsa('[data-action="toggle-sound"] use').forEach((u) => u.setAttribute("href", on ? "#i-sound" : "#i-mute"));
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (el && actions[el.dataset.action]) {
      if (el.disabled) return;
      actions[el.dataset.action](el, e);
      return;
    }
    const countBtn = e.target.closest("[data-count]");
    if (countBtn) { setup.count = +countBtn.dataset.count; renderSetup(); persistSetup(); return; }
    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) { setup.category = catBtn.dataset.cat; renderSetup(); persistSetup(); return; }
    const lvlBtn = e.target.closest("[data-level]");
    if (lvlBtn && lvlBtn.closest("#level-seg")) { setup.level = +lvlBtn.dataset.level; renderSetup(); persistSetup(); return; }
    const totBtn = e.target.closest("[data-total]");
    if (totBtn) { setup.total = +totBtn.dataset.total; renderSetup(); persistSetup(); return; }
    const libBtn = e.target.closest("[data-lib-filter]");
    if (libBtn) {
      libFilter = libBtn.dataset.libFilter;
      qsa("[data-lib-filter]").forEach((b) => b.classList.toggle("is-on", b === libBtn));
      renderLibrary();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.dataset.nameIndex !== undefined) {
      setup.names[+e.target.dataset.nameIndex] = e.target.value;
      persistSetup();
    } else if (e.target.id === "lib-search") {
      renderLibrary();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "opt-streak") { setup.streakBonus = e.target.checked; persistSetup(); }
    if (e.target.id === "opt-face") { setup.faceToFace = e.target.checked; persistSetup(); }
  });

  /* Carte : toucher ou clavier */
  $("flip-card").addEventListener("click", flipCard);
  $("flip-card").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipCard(); }
  });

  /* Raccourcis clavier
   *  Buzzers : 1-4 (les deux versions) ; A, F, J, L (version ordinateur)
   *  Animateur : Espace = lancer / retourner / continuer · Entrée = réponse donnée
   *              R = retourner la carte · V = bonne réponse · X = mauvaise réponse
   *              K (maintenir) = voir la réponse · Échap = quitter */
  const canJudge = () => game && game.phase === "reveal" && game.responder !== null && (flipped || hiddenJudge);
  document.addEventListener("keydown", (e) => {
    if (!game || !$("screen-game").classList.contains("is-active")) return;
    if (e.target.tagName === "INPUT" || !$("modal").hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const ph = game.phase;

    let buzzIndex = /^[1-4]$/.test(k) ? +k - 1 : (DESKTOP ? BUZZ_KEYS.indexOf(k) : -1);
    if (buzzIndex >= game.players.length) buzzIndex = -1;
    if (DESKTOP && game.isSolo() && k === " " && ph === "open") buzzIndex = 0;
    if (buzzIndex !== -1) {
      e.preventDefault();
      if (!e.repeat) tryBuzz(buzzIndex);
      return;
    }

    if (k === "k") { if (!e.repeat) showPeek(); return; }
    if (k === "Escape") { actions["quit-game"](); return; }
    if (k === "v" && canJudge()) { game.judge(true); return; }
    if (k === "x" && canJudge()) { game.judge(false); return; }
    if (k === "r" && (ph === "reveal" || ph === "judged") && !flipped) { flipCard(); return; }

    if (k === " " || k === "Enter") {
      if (e.target.closest && e.target.closest("button, [role=button]") && e.target.id !== "flip-card") return;
      e.preventDefault();
      if (e.repeat) return;
      if (ph === "ready") game.launch();
      else if (ph === "answering") game.answerGiven();
      else if ((ph === "reveal" && game.responder === null) || ph === "judged") {
        if (!flipped) flipCard(); else game.next();
      } else if (ph === "reveal" && !flipped) flipCard();
    }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key && e.key.toLowerCase() === "k") hidePeek();
  });

  /* Empêche le zoom par double-tap pendant la partie (iOS) */
  let lastTouch = 0;
  if (!DESKTOP) $("screen-game").addEventListener("touchend", (e) => {
    const t = Date.now();
    if (t - lastTouch < 350) e.preventDefault();
    lastTouch = t;
  }, { passive: false });

  bindPeek();
  updateSoundIcons();
  document.body.classList.toggle("is-desktop", DESKTOP);
  show("home");

  /* Application installable (si servie en http/https) */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})(window.TS = window.TS || {});
