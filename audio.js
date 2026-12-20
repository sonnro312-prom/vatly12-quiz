/* ============================================================
   Vật Lý 12 · Gentle Web Audio Engine (iOS Safari & Zalo safe)
   Singleton AudioContext, warm sine/triangle tones, zero assets
   ============================================================ */

(function () {
  "use strict";

  var ctx = null;
  var enabled = true;
  var lastTapAt = 0;

  function getContext() {
    try {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") {
        var p = ctx.resume();
        if (p && typeof p.catch === "function") p.catch(function () {});
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type, peakGain) {
    if (!enabled) return;
    try {
      var c = getContext();
      if (!c) return;
      var now = c.currentTime + (startOffset || 0);
      var dur = Math.max(0.03, duration || 0.12);
      var peak = Math.min(0.18, Math.max(0.01, peakGain || 0.12));

      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.015, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(c.destination);

      osc.onended = function () {
        try { osc.disconnect(); } catch (e) {}
        try { gain.disconnect(); } catch (e) {}
      };

      osc.start(now);
      osc.stop(now + dur + 0.015);
    } catch (e) {
      // Silently ignore on restricted WebViews
    }
  }

  window.QUIZ_AUDIO = {
    isEnabled: function () {
      return enabled;
    },
    setEnabled: function (val) {
      enabled = !!val;
    },
    unlock: function () {
      if (enabled) {
        try { getContext(); } catch (e) {}
      }
    },
    tap: function () {
      if (!enabled) return;
      var now = Date.now();
      if (now - lastTapAt < 40) return;
      lastTapAt = now;
      playTone(460, 0, 0.055, "triangle", 0.08);
    },
    correct: function (combo) {
      if (!enabled) return;
      var step = Math.min(6, Math.max(0, (combo || 1) - 1));
      var base = 523.25 * Math.pow(1.06, step); // Gentle pitch rise with combo
      playTone(base, 0, 0.11, "sine", 0.13);
      playTone(base * 1.25, 0.075, 0.16, "triangle", 0.14);
    },
    wrong: function () {
      if (!enabled) return;
      playTone(230, 0, 0.13, "triangle", 0.11);
      playTone(185, 0.08, 0.18, "sine", 0.1);
    },
    roundClear: function () {
      if (!enabled) return;
      playTone(523.25, 0, 0.11, "sine", 0.12);
      playTone(659.25, 0.08, 0.11, "sine", 0.12);
      playTone(783.99, 0.16, 0.22, "triangle", 0.14);
    },
    victory: function () {
      if (!enabled) return;
      playTone(523.25, 0.0, 0.14, "triangle", 0.13);
      playTone(659.25, 0.09, 0.14, "triangle", 0.13);
      playTone(783.99, 0.18, 0.16, "triangle", 0.14);
      playTone(1046.5, 0.28, 0.36, "sine", 0.16);
    }
  };
})();
