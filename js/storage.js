(function (global) {
  const SH = (global.ShadowHouse = global.ShadowHouse || {});
  const KEY_BEST = 'g0229_shadow_house_best_score_v1';
  const KEY_MUTE = 'g0229_shadow_house_muted_v1';

  function safeGet(key, fallback) {
    try {
      const value = global.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (_err) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      global.localStorage.setItem(key, String(value));
    } catch (_err) {
      // Storage may be unavailable in restricted contexts.
    }
  }

  SH.storage = {
    getBestScore() {
      const parsed = parseInt(safeGet(KEY_BEST, '0'), 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    },

    saveBestScore(score) {
      const clean = Math.max(0, Math.floor(score));
      const best = this.getBestScore();
      if (clean > best) {
        safeSet(KEY_BEST, clean);
        return clean;
      }
      return best;
    },

    getMuted() {
      return safeGet(KEY_MUTE, '0') === '1';
    },

    setMuted(muted) {
      safeSet(KEY_MUTE, muted ? '1' : '0');
    },
  };
})(window);
