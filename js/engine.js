/*
 * Trésors de la Sunnah — Moteur de jeu
 * ------------------------------------
 * Logique pure (aucun accès au DOM) : phases, buzzers, chronomètres, scores.
 *
 * Phases d'une question :
 *   ready     → question affichée, buzzers inactifs, bouton « Lancer »
 *   open      → chronomètre général (20 s) en cours, buzzers actifs
 *   answering → un joueur a buzzé, chronomètre de réponse (10 s)
 *   reveal    → carte « Afficher la réponse » (responder = joueur ou null)
 *   rebound   → transition courte avant réouverture des buzzers
 *   judged    → réponse validée, bouton « Question suivante »
 *   finished  → partie terminée
 */
(function (TS) {
  "use strict";

  var now = function () {
    return (window.performance && performance.now) ? performance.now() : Date.now();
  };

  /* ───────── Compte à rebours précis (basé sur l'horloge, pas sur les ticks) ───────── */
  function Countdown(onTick, onEnd) {
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.duration = 0;
    this.remaining = 0;
    this.running = false;
    this._endAt = 0;
    this._iv = null;
  }
  Countdown.prototype.start = function (ms) {
    this.stop();
    this.duration = ms;
    this.remaining = ms;
    this.resume();
  };
  Countdown.prototype.resume = function () {
    if (this.running || this.remaining <= 0) return;
    var self = this;
    this.running = true;
    this._endAt = now() + this.remaining;
    this._iv = setInterval(function () { self._tick(); }, 50);
    this._tick();
  };
  Countdown.prototype._tick = function () {
    if (!this.running) return;
    this.remaining = Math.max(0, this._endAt - now());
    if (this.onTick) this.onTick(this.remaining, this.duration);
    if (this.remaining <= 0) {
      this.stop();
      if (this.onEnd) this.onEnd();
    }
  };
  Countdown.prototype.pause = function () {
    if (!this.running) return;
    this.remaining = Math.max(0, this._endAt - now());
    this.running = false;
    clearInterval(this._iv);
    this._iv = null;
  };
  Countdown.prototype.stop = function () {
    this.running = false;
    clearInterval(this._iv);
    this._iv = null;
  };

  /* ───────── Partie ───────── */
  var POINTS_CORRECT = 10;
  var POINTS_WRONG = -5;
  var STREAK_SIZE = 3;
  var STREAK_BONUS = 5;

  function Game(opts) {
    var self = this;
    this.settings = Object.assign({
      mainTime: 20,        // secondes pour buzzer
      answerTime: 10,      // secondes pour répondre
      streakBonus: true,   // +5 toutes les 3 bonnes réponses consécutives
      rebound: true        // les autres joueurs peuvent buzzer après une erreur
    }, opts.settings || {});

    this.players = opts.players.map(function (p, i) {
      return {
        id: i, name: p.name, color: p.color, symbol: p.symbol,
        score: 0, correct: 0, wrong: 0, noAnswer: 0, buzzes: 0,
        streak: 0, bestStreak: 0, bonus: 0
      };
    });
    this.questions = opts.questions;
    this.index = -1;
    this.phase = "idle";
    this.responder = null;
    this.attempted = {};
    this.log = [];
    this._listeners = {};
    this._reboundTimer = null;

    this.mainTimer = new Countdown(
      function (r, d) { self.emit("tick-main", { remaining: r, duration: d }); },
      function () { self._onMainEnd(); }
    );
    this.answerTimer = new Countdown(
      function (r, d) { self.emit("tick-answer", { remaining: r, duration: d }); },
      function () { self._onAnswerEnd(); }
    );
  }

  Game.POINTS_CORRECT = POINTS_CORRECT;
  Game.POINTS_WRONG = POINTS_WRONG;
  Game.STREAK_SIZE = STREAK_SIZE;
  Game.STREAK_BONUS = STREAK_BONUS;

  Game.prototype.on = function (evt, fn) {
    (this._listeners[evt] = this._listeners[evt] || []).push(fn);
    return this;
  };
  Game.prototype.emit = function (evt, data) {
    var list = this._listeners[evt] || [];
    for (var i = 0; i < list.length; i++) list[i](data || {}, this);
  };
  Game.prototype._setPhase = function (phase, extra) {
    this.phase = phase;
    this.emit("phase", Object.assign({ phase: phase }, extra || {}));
  };

  Game.prototype.current = function () { return this.questions[this.index]; };
  Game.prototype.currentLog = function () { return this.log[this.index]; };
  Game.prototype.isSolo = function () { return this.players.length === 1; };

  Game.prototype.eligiblePlayers = function () {
    var self = this;
    return this.players.filter(function (p) { return !self.attempted[p.id]; });
  };
  Game.prototype.isEligible = function (pid) {
    return !!this.players[pid] && !this.attempted[pid];
  };

  /* Démarrage / question suivante */
  Game.prototype.start = function () {
    this.index = -1;
    this.next();
  };

  Game.prototype.next = function () {
    if (this.phase !== "idle" && this.phase !== "judged" && this.phase !== "reveal") return false;
    if (this.phase === "reveal" && this.responder !== null) return false; // validation requise
    this._clearTimers();
    if (this.index + 1 >= this.questions.length) {
      this._setPhase("finished");
      this.emit("end", {});
      return true;
    }
    this.index++;
    this.responder = null;
    this.attempted = {};
    this.log[this.index] = {
      question: this.current(), buzzOrder: [], correctBy: null, wrongBy: [], noAnswerBy: []
    };
    this.emit("question", { index: this.index, question: this.current() });
    this._setPhase("ready");
    return true;
  };

  /* Étape 2 : lancement de la question */
  Game.prototype.launch = function () {
    if (this.phase !== "ready") return false;
    this._openBuzzers(this.settings.mainTime * 1000, false);
    return true;
  };

  Game.prototype._openBuzzers = function (ms, isRebound) {
    this.responder = null;
    this.mainTimer.start(ms);
    this._setPhase("open", { rebound: !!isRebound });
  };

  /*
   * Étape 3 : buzz.
   * JavaScript traite les événements un par un sur un seul fil d'exécution :
   * le premier appel qui trouve la phase « open » la bascule immédiatement en
   * « answering » ; tout appel suivant (même quasi simultané) est refusé.
   */
  Game.prototype.buzz = function (pid) {
    if (this.phase !== "open") return false;
    if (!this.isEligible(pid)) return false;
    this.phase = "answering";                // verrou immédiat
    this.responder = pid;
    this.mainTimer.pause();
    var p = this.players[pid];
    p.buzzes++;
    this.currentLog().buzzOrder.push(pid);
    this.answerTimer.start(this.settings.answerTime * 1000);
    this.emit("buzz", { pid: pid, at: now() });
    this._setPhase("answering", { pid: pid });
    return true;
  };

  /* Le chronomètre général s'est écoulé sans buzz */
  Game.prototype._onMainEnd = function () {
    if (this.phase !== "open") return;
    this.responder = null;
    this.emit("main-timeout", {});
    this._setPhase("reveal", { reason: "timeout" });
  };

  /* Le joueur n'a pas répondu dans le temps imparti : réponse non donnée (0 point) */
  Game.prototype._onAnswerEnd = function () {
    if (this.phase !== "answering") return;
    var pid = this.responder;
    var p = this.players[pid];
    this.attempted[pid] = true;
    p.noAnswer++;
    p.streak = 0;
    this.currentLog().noAnswerBy.push(pid);
    this.emit("answer-timeout", { pid: pid });
    this._afterFailure(pid, "noanswer");
  };

  /* Étape 4 : l'animateur indique que le joueur a répondu oralement */
  Game.prototype.answerGiven = function () {
    if (this.phase !== "answering") return false;
    this.answerTimer.stop();
    this._setPhase("reveal", { reason: "answered", pid: this.responder });
    return true;
  };

  /* Étape 5 : validation manuelle */
  Game.prototype.judge = function (correct) {
    if (this.phase !== "reveal" || this.responder === null) return false;
    var pid = this.responder;
    var p = this.players[pid];
    var log = this.currentLog();
    if (correct) {
      var bonus = 0;
      p.correct++;
      p.streak++;
      p.bestStreak = Math.max(p.bestStreak, p.streak);
      if (this.settings.streakBonus && p.streak % STREAK_SIZE === 0) bonus = STREAK_BONUS;
      p.bonus += bonus;
      p.score += POINTS_CORRECT + bonus;
      log.correctBy = pid;
      this.emit("score", { pid: pid, delta: POINTS_CORRECT + bonus, bonus: bonus, correct: true });
      this._setPhase("judged", { pid: pid, correct: true });
    } else {
      p.wrong++;
      p.streak = 0;
      p.score += POINTS_WRONG;
      this.attempted[pid] = true;
      log.wrongBy.push(pid);
      this.emit("score", { pid: pid, delta: POINTS_WRONG, bonus: 0, correct: false });
      this._afterFailure(pid, "wrong");
    }
    return true;
  };

  /* Après une erreur ou une absence de réponse : rebond prioritaire pour les joueurs restants */
  Game.prototype._afterFailure = function (pid, kind) {
    var self = this;
    var eligible = this.eligiblePlayers();
    if (this.settings.rebound && eligible.length > 0 && this.players.length > 1) {
      var remaining = Math.max(this.mainTimer.remaining, 10000);
      this.responder = null;
      this._setPhase("rebound", { pid: pid, kind: kind, eligible: eligible.map(function (p) { return p.id; }) });
      this._reboundTimer = setTimeout(function () {
        self._reboundTimer = null;
        if (self.phase === "rebound") self._openBuzzers(remaining, true);
      }, 1800);
    } else if (kind === "wrong") {
      this._setPhase("judged", { pid: pid, correct: false });
    } else {
      this.responder = null;
      this._setPhase("reveal", { reason: "noanswer", pid: pid });
    }
  };

  Game.prototype.ranking = function () {
    return this.players.slice().sort(function (a, b) {
      return (b.score - a.score) || (b.correct - a.correct) || (a.wrong - b.wrong) || (a.id - b.id);
    });
  };

  /* Questions à revoir : personne n'a trouvé, ou au moins une mauvaise réponse */
  Game.prototype.reviewList = function () {
    return this.log.filter(function (l) {
      return l && (l.correctBy === null || l.wrongBy.length > 0);
    });
  };

  Game.prototype._clearTimers = function () {
    this.mainTimer.stop();
    this.answerTimer.stop();
    if (this._reboundTimer) { clearTimeout(this._reboundTimer); this._reboundTimer = null; }
  };

  Game.prototype.destroy = function () {
    this._clearTimers();
    this._listeners = {};
    this.phase = "finished";
  };

  TS.Countdown = Countdown;
  TS.Game = Game;
})(window.TS = window.TS || {});
