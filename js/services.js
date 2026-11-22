/*
 * Trésors de la Sunnah — Services : stockage local, sons, vibrations
 */
(function (TS) {
  "use strict";

  /* ───────── Stockage local ───────── */
  var KEY = "tresors-sunnah:v1";
  var defaults = {
    lastSetup: null,      // { count, names[], category, level, total, streakBonus, faceToFace }
    best: {},             // nom (minuscule) → { name, best, games, wins, correct }
    soloBest: 0,
    sound: true,
    seen: []              // identifiants des questions déjà posées (rotation)
  };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaults));
      return Object.assign(JSON.parse(JSON.stringify(defaults)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(defaults));
    }
  }
  var data = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* stockage indisponible */ }
  }

  TS.Store = {
    get: function (k) { return data[k]; },
    set: function (k, v) { data[k] = v; save(); },

    recordGame: function (players, isSolo) {
      var winnerScore = Math.max.apply(null, players.map(function (p) { return p.score; }));
      players.forEach(function (p) {
        var key = p.name.trim().toLowerCase();
        if (!key) return;
        var e = data.best[key] || { name: p.name, best: null, games: 0, wins: 0, correct: 0 };
        e.name = p.name;
        e.games++;
        e.correct += p.correct;
        if (!isSolo && p.score === winnerScore) e.wins++;
        var isRecord = e.best === null || p.score > e.best;
        if (isRecord) e.best = p.score;
        p.isRecord = isRecord && e.games > 1;
        data.best[key] = e;
      });
      var newSoloRecord = false;
      if (isSolo && players[0].score > data.soloBest) {
        data.soloBest = players[0].score;
        newSoloRecord = true;
      }
      save();
      return { newSoloRecord: newSoloRecord };
    },

    topScores: function (n) {
      return Object.keys(data.best).map(function (k) { return data.best[k]; })
        .filter(function (e) { return e.best !== null; })
        .sort(function (a, b) { return b.best - a.best; })
        .slice(0, n || 5);
    },

    markSeen: function (ids) {
      var seen = data.seen.filter(function (id) { return ids.indexOf(id) === -1; }).concat(ids);
      data.seen = seen.slice(-400);
      save();
    },

    resetScores: function () {
      data.best = {};
      data.soloBest = 0;
      save();
    }
  };

  /* ───────── Sons (synthétisés, aucun fichier externe) ───────── */
  var ctx = null;
  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, opts) {
    var c = ac();
    if (!c) return;
    opts = opts || {};
    var t0 = c.currentTime + (start || 0);
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t0 + dur);
    var vol = opts.vol || 0.12;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  var sounds = {
    launch: function () { tone(523, 0, 0.18); tone(659, 0.12, 0.18); tone(784, 0.24, 0.3); },
    buzz: function () { tone(220, 0, 0.32, { type: "triangle", vol: 0.22, to: 330 }); tone(440, 0, 0.25, { vol: 0.1 }); },
    tick: function () { tone(880, 0, 0.06, { vol: 0.05, type: "square" }); },
    correct: function () { tone(587, 0, 0.16); tone(740, 0.1, 0.16); tone(880, 0.2, 0.4, { vol: 0.14 }); },
    wrong: function () { tone(311, 0, 0.25, { type: "triangle", vol: 0.15 }); tone(233, 0.18, 0.4, { type: "triangle", vol: 0.15 }); },
    timeout: function () { tone(392, 0, 0.2, { type: "triangle" }); tone(294, 0.2, 0.35, { type: "triangle" }); },
    flip: function () { tone(1200, 0, 0.12, { vol: 0.04, to: 600 }); },
    tap: function () { tone(660, 0, 0.05, { vol: 0.04 }); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.13, 0.35, { vol: 0.12 }); }); }
  };

  TS.Sound = {
    unlock: function () { if (data.sound) ac(); },
    play: function (name) {
      if (!data.sound || !sounds[name]) return;
      try { sounds[name](); } catch (e) { /* audio indisponible */ }
    },
    enabled: function () { return !!data.sound; },
    toggle: function () {
      data.sound = !data.sound;
      save();
      if (data.sound) ac();
      return data.sound;
    }
  };

  TS.vibrate = function (pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* non supporté */ }
  };
})(window.TS = window.TS || {});
