(function (global) {
  const SH = (global.ShadowHouse = global.ShadowHouse || {});

  SH.CONFIG = {
    WIDTH: 960,
    HEIGHT: 600,
    WALL_MARGIN: 44,
    TILE_SIZE: 48,
    MAX_DT: 0.05,

    PLAYER: {
      RADIUS: 16,
      SPEED: 205,
      BOOST_SPEED: 165,
      FUEL_MAX: 100,
      FUEL_DRAIN_IDLE: 0.55,
      FUEL_DRAIN_MOVE: 1.0,
      FUEL_DRAIN_IGNITE: 7.5,
      FUEL_REGEN_IN_LIGHT: 5.2,
      SANITY_MAX: 3,
      INVULN_TIME: 1.5,
      LANTERN_MIN_RADIUS: 82,
      LANTERN_MAX_RADIUS: 185,
      INTERACT_RADIUS: 68,
    },

    LAMP: {
      RADIUS: 20,
      IGNITE_RATE_ACTIVE: 58,
      IGNITE_RATE_PASSIVE: 16,
      LIT_THRESHOLD: 35,
      MAX_FUEL: 100,
      LIGHT_MIN_RADIUS: 42,
      LIGHT_MAX_RADIUS: 180,
    },

    OIL: {
      RADIUS: 12,
      FUEL_RESTORE: 48,
      SPAWN_INTERVAL: 11.5,
      MAX_ACTIVE: 2,
      SCORE_VALUE: 50,
    },

    WISP: {
      RADIUS: 16,
      LAMP_DRAIN_RATE: 14,
      STUN_FROM_BOOST: 1.8,
    },

    SCORE: {
      RELIGHT_LAMP: 120,
      SUSTAIN_TICK: 10,
      LEVEL_CLEAR_BASE: 400,
      TIME_BONUS_PER_SEC: 12,
      SANITY_BONUS: 150,
    },

    PALETTE: {
      woodDark: '#231814',
      woodMid: '#31211b',
      woodLight: '#3c2820',
      woodSeam: '#170f0c',
      wallOuter: '#14111a',
      wallTop: '#2a2230',
      wallPaper: '#382d3f',
      wallStripe: '#2f2536',
      wainscot: '#493126',
      wainscotDark: '#2f1f17',
      rugBase: '#5d212b',
      rugInner: '#782c36',
      rugTrim: '#c89b4b',
      brass: '#d9a441',
      brassDark: '#7d561c',
      flameCore: '#fff6d1',
      flameOuter: '#ffaa36',
      darknessRgb: '7, 6, 12',
      wispCore: '#a9f3e7',
      wispGlow: '#43b7ac',
      danger: '#e25f5f',
    },
  };
})(window);
