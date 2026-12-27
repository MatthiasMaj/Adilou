window.Adilou = window.Adilou || {};

window.Adilou.Voxel = {
  WX: 32,
  WY: 20,
  WZ: 32,

  // Block definitions (tile index in 16x16 atlas = id-based slots)
  BLOCKS: [
    { id: 1, name: 'Herbe', top: 0, side: 1, bot: 2, solid: true },
    { id: 2, name: 'Terre', top: 2, side: 2, bot: 2, solid: true },
    { id: 3, name: 'Pierre', top: 3, side: 3, bot: 3, solid: true },
    { id: 4, name: 'Bois', top: 5, side: 4, bot: 5, solid: true },
    { id: 5, name: 'Planches', top: 6, side: 6, bot: 6, solid: true },
    { id: 6, name: 'Briques', top: 7, side: 7, bot: 7, solid: true },
    { id: 7, name: 'Sable', top: 8, side: 8, bot: 8, solid: true },
    { id: 8, name: 'Verre', top: 9, side: 9, bot: 9, solid: true, trans: true },
    { id: 9, name: 'Feuilles', top: 10, side: 10, bot: 10, solid: true },
    { id: 10, name: 'Eau', top: 11, side: 11, bot: 11, solid: false, trans: true },
    { id: 11, name: 'Neige', top: 12, side: 12, bot: 12, solid: true },
    { id: 12, name: 'Or', top: 13, side: 13, bot: 13, solid: true },
    { id: 13, name: 'Diamant', top: 14, side: 14, bot: 14, solid: true },
    { id: 14, name: 'Lampe', top: 15, side: 15, bot: 15, solid: true, glow: true },
    { id: 15, name: 'Fleurs', top: 16, side: 17, bot: 2, solid: true },
    { id: 16, name: 'Confetti', top: 18, side: 19, bot: 18, solid: true, festive: true }
  ],

  MISSIONS: [
    { id: 'place_5', text: 'Pose 5 blocs', goal: 5, reward: 10 },
    { id: 'break_5', text: 'Casse 5 blocs', goal: 5, reward: 10 },
    { id: 'place_briques', text: 'Pose 3 Briques', blockId: 6, goal: 3, reward: 10 },
    { id: 'place_verre', text: 'Pose 2 blocs de Verre', blockId: 8, goal: 2, reward: 10 },
    { id: 'place_diamant', text: 'Pose 1 bloc Diamant ou Or', anyOf: [12, 13], goal: 1, reward: 10 },
    { id: 'place_lampe', text: 'Pose une Lampe la nuit', blockId: 14, requireNight: true, goal: 1, reward: 10 },
    { id: 'build_high', text: 'Pose un bloc en hauteur', requireY: 9, goal: 1, reward: 10 },
    { id: 'festive_pop', text: 'Utilise le bloc Confetti !', blockId: 16, goal: 1, reward: 10 }
  ],

  state: null,
  rafId: null,
  resizeHandler: null,
  keyUpHandler: null,
  atlasCanvas: null,
  blockIcons: null,

  getBlock(id) {
    return this.BLOCKS[id - 1] || null;
  },

  // --------------------------------------------------------------------------
  // PROCEDURAL 16x16 PIXEL-ART ATLAS (256x256, 16x16 grid of tiles)
  // --------------------------------------------------------------------------
  buildAtlas() {
    if (this.atlasCanvas) return this.atlasCanvas;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const S = 16;

    const tile = (idx, drawFn) => {
      const ox = (idx % 16) * S;
      const oy = Math.floor(idx / 16) * S;
      ctx.save();
      ctx.translate(ox, oy);
      drawFn(ctx, S);
      ctx.restore();
    };
    const px = (x, y, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); };
    const noise = (cols, seed, alpha = 1) => {
      let s = seed;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      ctx.globalAlpha = alpha;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          px(x, y, cols[Math.floor(rnd() * cols.length)]);
        }
      }
      ctx.globalAlpha = 1;
    };

    // 0: Grass top
    tile(0, () => noise(['#4ade80', '#22c55e', '#16a34a', '#65a30d'], 11));
    // 1: Grass side
    tile(1, () => {
      noise(['#92400e', '#78350f', '#a16207', '#b45309'], 23);
      for (let x = 0; x < S; x++) {
        const drop = 3 + ((x * 7 + 3) % 3);
        for (let y = 0; y < drop; y++) {
          px(x, y, (x + y) % 3 === 0 ? '#4ade80' : '#22c55e');
        }
        px(x, drop, '#15803d');
      }
    });
    // 2: Dirt
    tile(2, () => noise(['#92400e', '#78350f', '#a16207', '#b45309'], 31));
    // 3: Stone
    tile(3, () => noise(['#94a3b8', '#64748b', '#cbd5e1', '#475569'], 47));
    // 4: Wood bark side
    tile(4, () => {
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const cols = ['#78350f', '#5c2d0c', '#92400e', '#6c340e'];
          px(x, y, cols[(x + (y % 4 === 0 ? 1 : 0)) % cols.length]);
        }
      }
    });
    // 5: Wood top (rings)
    tile(5, () => {
      ctx.fillStyle = '#5c2d0c'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#d97706'; ctx.fillRect(1, 1, S - 2, S - 2);
      ctx.fillStyle = '#92400e'; ctx.fillRect(3, 3, S - 6, S - 6);
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(5, 5, S - 10, S - 10);
      ctx.fillStyle = '#b45309'; ctx.fillRect(7, 7, 2, 2);
    });
    // 6: Planks
    tile(6, () => {
      noise(['#f59e0b', '#d97706', '#eab308', '#b45309'], 61);
      ctx.fillStyle = '#78350f';
      for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 1);
      ctx.fillRect(7, 0, 1, 4); ctx.fillRect(12, 4, 1, 4); ctx.fillRect(4, 8, 1, 4); ctx.fillRect(10, 12, 1, 4);
    });
    // 7: Bricks
    tile(7, () => {
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, S, S);
      const bCols = ['#dc2626', '#ef4444', '#b91c1c'];
      for (let r = 0; r < 4; r++) {
        const y = r * 4;
        const off = (r % 2) * 4;
        for (let bx = -4; bx < S; bx += 8) {
          ctx.fillStyle = bCols[Math.abs(r + bx) % bCols.length];
          ctx.fillRect(bx + off + 1, y + 1, 7, 3);
        }
      }
    });
    // 8: Sand
    tile(8, () => noise(['#fde68a', '#fcd34d', '#fbbf24', '#fef3c7'], 83));
    // 9: Glass (translucent)
    tile(9, () => {
      ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = 'rgba(186,230,253,0.42)'; ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, S - 1, S - 1);
      px(3, 3, '#fff'); px(4, 3, '#fff'); px(3, 4, '#fff');
      px(11, 12, '#fff'); px(12, 11, '#fff');
    });
    // 10: Leaves
    tile(10, () => noise(['#16a34a', '#15803d', '#22c55e', '#4ade80', '#166534'], 101));
    // 11: Water (translucent)
    tile(11, () => {
      ctx.clearRect(0, 0, S, S);
      noise(['#0ea5e9', '#38bdf8', '#0284c7', '#7dd3fc'], 111, 0.72);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(2, 4, 5, 1); ctx.fillRect(9, 10, 4, 1);
    });
    // 12: Snow
    tile(12, () => noise(['#ffffff', '#f1f5f9', '#e2e8f0', '#f8fafc'], 127));
    // 13: Gold
    tile(13, () => {
      noise(['#facc15', '#eab308', '#fde047', '#ca8a04'], 139);
      ctx.strokeStyle = '#fff9c4'; ctx.lineWidth = 1; ctx.strokeRect(1.5, 1.5, S - 3, S - 3);
      px(4, 4, '#fff'); px(5, 4, '#fff'); px(10, 11, '#fff');
    });
    // 14: Diamond
    tile(14, () => {
      noise(['#22d3ee', '#06b6d4', '#67e8f9', '#0891b2'], 149);
      ctx.strokeStyle = '#cffafe'; ctx.lineWidth = 1; ctx.strokeRect(1.5, 1.5, S - 3, S - 3);
      px(4, 3, '#fff'); px(5, 3, '#fff'); px(4, 4, '#fff'); px(11, 10, '#fff');
    });
    // 15: Glowing Lantern
    tile(15, () => {
      ctx.fillStyle = '#92400e'; ctx.fillRect(0, 0, S, S);
      noise(['#fef08a', '#fde047', '#fffbeb', '#fbbf24'], 157);
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, S - 2, S - 2);
      ctx.fillStyle = '#b45309'; ctx.fillRect(7, 1, 2, 14); ctx.fillRect(1, 7, 14, 2);
    });
    // 16: Flower top
    tile(16, () => {
      noise(['#22c55e', '#4ade80', '#16a34a'], 163);
      const fl = (cx, cy, col) => { px(cx, cy, '#fde047'); px(cx - 1, cy, col); px(cx + 1, cy, col); px(cx, cy - 1, col); px(cx, cy + 1, col); };
      fl(4, 4, '#ec4899'); fl(11, 6, '#fff'); fl(6, 12, '#f97316'); fl(12, 12, '#a855f7');
    });
    // 17: Flower side
    tile(17, () => {
      noise(['#78350f', '#92400e', '#a16207'], 173);
      for (let x = 0; x < S; x++) {
        for (let y = 0; y < 4; y++) px(x, y, '#22c55e');
        if (x % 4 === 1) px(x, 1, '#ec4899');
        if (x % 4 === 3) px(x, 2, '#fde047');
      }
    });
    // 18: Confetti top/bot
    tile(18, () => {
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, S, S);
      ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#ec4899'].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect((i * 3 + 1) % 13, (i * 5 + 2) % 13, 3, 2);
      });
    });
    // 19: Confetti side (festive TNT style)
    tile(19, () => {
      ctx.fillStyle = '#ef4444'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#fde047'; ctx.fillRect(0, 0, S, 2); ctx.fillRect(0, 14, S, 2);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 5, S, 6);
      ctx.fillStyle = '#ec4899'; ctx.fillRect(2, 6, 3, 4);
      ctx.fillStyle = '#3b82f6'; ctx.fillRect(6, 6, 4, 4);
      ctx.fillStyle = '#22c55e'; ctx.fillRect(11, 6, 3, 4);
    });

    this.atlasCanvas = c;
    return c;
  },

  getBlockIconUrl(block) {
    if (!this.blockIcons) this.blockIcons = {};
    if (this.blockIcons[block.id]) return this.blockIcons[block.id];
    const atlas = this.buildAtlas();
    const ic = document.createElement('canvas');
    ic.width = 48;
    ic.height = 48;
    const ctx = ic.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const t = block.side;
    ctx.drawImage(atlas, (t % 16) * 16, Math.floor(t / 16) * 16, 16, 16, 0, 0, 48, 48);
    const url = ic.toDataURL();
    this.blockIcons[block.id] = url;
    return url;
  },

  // --------------------------------------------------------------------------
  // WORLD GENERATION
  // --------------------------------------------------------------------------
  idx(x, y, z) {
    return x + this.WX * (z + this.WZ * y);
  },

  inBounds(x, y, z) {
    return x >= 0 && x < this.WX && y >= 0 && y < this.WY && z >= 0 && z < this.WZ;
  },

  generateWorld(seed, edits) {
    const data = new Uint8Array(this.WX * this.WY * this.WZ);
    let s = Math.max(1, seed | 0);
    const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

    const set = (x, y, z, id) => {
      if (this.inBounds(x, y, z)) data[this.idx(x, y, z)] = id;
    };

    const heightMap = [];
    for (let z = 0; z < this.WZ; z++) {
      for (let x = 0; x < this.WX; x++) {
        const dx = (x - 16) / 10;
        const dz = (z - 16) / 10;
        const pond = Math.hypot(x - 22, z - 21);
        let h = 6 + Math.round(Math.sin((x + seed) * 0.24) * 1.4 + Math.cos((z + seed) * 0.22) * 1.3);
        if (pond < 5.5) h = 4;
        else if (pond < 7.2) h = 5;
        // Gentle rocky corner hill
        if (x < 9 && z < 9) h += Math.max(0, 3 - Math.floor(Math.hypot(x - 3, z - 3) * 0.45));
        h = Math.max(3, Math.min(11, h));
        heightMap[x + z * this.WX] = h;
        void dx; void dz;

        for (let y = 0; y <= h; y++) {
          if (y === 0) set(x, y, z, 3);
          else if (h <= 5 && y === h) set(x, y, z, 7); // sand near pond
          else if (h >= 9 && y === h) set(x, y, z, 11); // snow cap
          else if (h >= 8 && y >= h - 1) set(x, y, z, 3); // stone
          else if (y === h) set(x, y, z, rnd() < 0.08 ? 15 : 1); // grass or flowers
          else if (y >= h - 2) set(x, y, z, 2); // dirt
          else set(x, y, z, 3); // stone
        }
        // Water in pond
        for (let y = h + 1; y <= 5; y++) {
          set(x, y, z, 10);
        }
      }
    }

    // Add a few trees
    const treeSpots = [[6, 18], [11, 24], [14, 8], [26, 10], [27, 26], [8, 12]];
    for (const [tx, tz] of treeSpots) {
      const th = heightMap[tx + tz * this.WX];
      if (th <= 5 || th >= 9) continue;
      for (let y = 1; y <= 4; y++) set(tx, th + y, tz, 4);
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          for (let ly = 3; ly <= 5; ly++) {
            if (Math.abs(lx) + Math.abs(lz) + (ly === 5 ? 1 : 0) <= 3) {
              if (data[this.idx(tx + lx, th + ly, tz + lz)] === 0) {
                set(tx + lx, th + ly, tz + lz, 9);
              }
            }
          }
        }
      }
    }

    // Sparkling treasure corner (gold & diamond blocks to discover!)
    const gH = heightMap[4 + 4 * this.WX];
    set(4, gH + 1, 4, 12);
    set(5, gH + 1, 4, 13);
    set(4, gH + 1, 5, 14);

    // Apply child's saved edits
    if (edits && typeof edits === 'object') {
      for (const [k, val] of Object.entries(edits)) {
        const [ex, ey, ez] = k.split(',').map(Number);
        set(ex, ey, ez, val | 0);
      }
    }
    return { data, heightMap };
  },

  // --------------------------------------------------------------------------
  // OPEN / CLOSE
  // --------------------------------------------------------------------------
  open() {
    this.stop();
    window.Adilou.Minigames.mode = 'voxel';
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!profile) return;
    if (!profile.voxelWorld) {
      window.Adilou.Storage.ensureMigrations(profile);
    }

    const container = document.getElementById('screen-minigames');
    if (!container) return;

    const hotbarHtml = this.BLOCKS.map((b, i) => `
      <button type="button" class="voxel-slot ${i === 5 ? 'active' : ''}" data-block-id="${b.id}" title="${b.name}">
        <img src="${this.getBlockIconUrl(b)}" alt="${b.name}">
        <span>${b.name}</span>
      </button>
    `).join('');

    container.innerHTML = `
      <div class="voxel-world">
        <div class="voxel-topbar">
          <button type="button" class="btn btn-cream btn-sm" id="vx-back">⬅️ Fête Foraine</button>
          <span class="voxel-mission-pill" id="vx-mission">🎯 Défi…</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
            <button type="button" class="btn btn-yellow btn-sm" id="vx-daynight">☀️ Jour</button>
            <button type="button" class="btn btn-purple btn-sm" id="vx-fly">🪽 Voler</button>
            <button type="button" class="btn btn-cream btn-sm" id="vx-reset">🔄 Monde</button>
          </div>
        </div>

        <div class="voxel-canvas-wrap" id="voxel-canvas-wrap">
          <canvas id="voxel-canvas"></canvas>
          <div class="voxel-crosshair" aria-hidden="true">+</div>

          <!-- Left touch D-pad -->
          <div class="voxel-dpad" aria-label="Déplacements">
            <div></div>
            <button type="button" class="vx-pad-btn" data-move="fwd" aria-label="Avancer">▲</button>
            <div></div>
            <button type="button" class="vx-pad-btn" data-move="left" aria-label="Gauche">◀</button>
            <button type="button" class="vx-pad-btn" data-move="back" aria-label="Reculer">▼</button>
            <button type="button" class="vx-pad-btn" data-move="right" aria-label="Droite">▶</button>
          </div>

          <!-- Right touch actions -->
          <div class="voxel-actions">
            <button type="button" class="vx-act-btn vx-break" id="vx-break-btn">🔨<span>Casser</span></button>
            <button type="button" class="vx-act-btn vx-place" id="vx-place-btn">🧱<span>Poser</span></button>
            <button type="button" class="vx-act-btn vx-jump" id="vx-jump-btn">⬆️<span>Sauter</span></button>
            <button type="button" class="vx-act-btn vx-down hidden" id="vx-down-btn">⬇️<span>Bas</span></button>
          </div>

          <div id="vx-webgl-fallback" class="voxel-fallback hidden">
            <h3>😢 WebGL indisponible</h3>
            <p>Cet appareil ne supporte pas la 3D WebGL.</p>
          </div>
        </div>

        <div class="voxel-hotbar" id="voxel-hotbar">${hotbarHtml}</div>
      </div>
    `;

    this.initEngine(profile);
  },

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
    if (this.keyUpHandler) {
      window.removeEventListener('keyup', this.keyUpHandler);
      this.keyUpHandler = null;
    }
    if (this.state) {
      this.state.active = false;
      this.state = null;
    }
  },

  // --------------------------------------------------------------------------
  // WEBGL 1.0 ENGINE
  // --------------------------------------------------------------------------
  initEngine(profile) {
    const canvas = document.getElementById('voxel-canvas');
    const wrap = document.getElementById('voxel-canvas-wrap');
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) {
      document.getElementById('vx-webgl-fallback')?.classList.remove('hidden');
      document.getElementById('vx-back')?.addEventListener('click', () => window.Adilou.Minigames.renderHub());
      return;
    }

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec2 aUV;
      attribute float aShade;
      attribute float aGlow;
      uniform mat4 uMVP;
      uniform vec3 uCamPos;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        gl_Position = uMVP * vec4(aPos, 1.0);
        vUV = aUV;
        vShade = aShade;
        vGlow = aGlow;
        vDist = length(aPos - uCamPos);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform vec3 uFogColor;
      uniform float uAmbient;
      varying vec2 vUV;
      varying float vShade;
      varying float vGlow;
      varying float vDist;
      void main() {
        vec4 c = texture2D(uTex, vUV);
        if (c.a < 0.08) discard;
        float light = mix(vShade * uAmbient, 1.0, vGlow);
        vec3 lit = c.rgb * light;
        float fog = clamp((vDist - 16.0) / 22.0, 0.0, 1.0);
        gl_FragColor = vec4(mix(lit, uFogColor, fog), c.a);
      }
    `;
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const loc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      aUV: gl.getAttribLocation(prog, 'aUV'),
      aShade: gl.getAttribLocation(prog, 'aShade'),
      aGlow: gl.getAttribLocation(prog, 'aGlow'),
      uMVP: gl.getUniformLocation(prog, 'uMVP'),
      uCamPos: gl.getUniformLocation(prog, 'uCamPos'),
      uTex: gl.getUniformLocation(prog, 'uTex'),
      uFogColor: gl.getUniformLocation(prog, 'uFogColor'),
      uAmbient: gl.getUniformLocation(prog, 'uAmbient')
    };

    // Simple solid-color shader for selection box & cute 3D mobs & sun/moon
    const vsCol = `attribute vec3 aPos; attribute vec3 aCol; uniform mat4 uMVP; varying vec3 vCol; void main(){ gl_Position = uMVP * vec4(aPos,1.0); vCol = aCol; }`;
    const fsCol = `precision mediump float; varying vec3 vCol; void main(){ gl_FragColor = vec4(vCol, 1.0); }`;
    const progCol = gl.createProgram();
    gl.attachShader(progCol, compile(gl.VERTEX_SHADER, vsCol));
    gl.attachShader(progCol, compile(gl.FRAGMENT_SHADER, fsCol));
    gl.linkProgram(progCol);
    const colLoc = {
      aPos: gl.getAttribLocation(progCol, 'aPos'),
      aCol: gl.getAttribLocation(progCol, 'aCol'),
      uMVP: gl.getUniformLocation(progCol, 'uMVP')
    };

    // Upload pixel-art atlas texture
    const atlas = this.buildAtlas();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const vxData = profile.voxelWorld || { seed: 42, edits: {}, missionsDone: [] };
    const world = this.generateWorld(vxData.seed || 42, vxData.edits || {});

    const state = {
      active: true,
      worldData: world.data,
      heightMap: world.heightMap,
      selectedBlock: 6, // Briques
      night: false,
      flying: false,
      px: 16.5, py: 10.5, pz: 12.5,
      vy: 0,
      yaw: 0.4,
      pitch: -0.22,
      onGround: false,
      keys: {},
      move: { fwd: false, back: false, left: false, right: false, down: false },
      opaqueBuf: gl.createBuffer(), opaqueCount: 0,
      transBuf: gl.createBuffer(), transCount: 0,
      lineBuf: gl.createBuffer(),
      mobBuf: gl.createBuffer(),
      target: null,
      missionProgress: { placed: 0, broken: 0, byBlock: {} },
      mobs: [
        { x: 14, z: 16, ang: 0.5, speed: 0.85, bodyCol: [0.98, 0.98, 0.98], headCol: [0.9, 0.88, 0.85], kind: 'sheep' },
        { x: 19, z: 14, ang: 2.1, speed: 0.75, bodyCol: [0.98, 0.65, 0.72], headCol: [0.96, 0.55, 0.65], kind: 'pig' },
        { x: 11, z: 19, ang: 4.2, speed: 1.1, bodyCol: [0.98, 0.52, 0.18], headCol: [0.98, 0.92, 0.85], kind: 'fox' },
        { x: 24, z: 14, ang: 1.3, speed: 0.7, bodyCol: [0.98, 0.98, 0.98], headCol: [0.85, 0.85, 0.85], kind: 'sheep' }
      ],
      dragId: null,
      lastX: 0,
      lastY: 0
    };
    this.state = state;

    const getV = (x, y, z) => (this.inBounds(x, y, z) ? state.worldData[this.idx(x, y, z)] : 0);
    const isSolidAt = (x, y, z) => {
      const id = getV(Math.floor(x), Math.floor(y), Math.floor(z));
      if (!id) return false;
      const b = this.getBlock(id);
      return b ? b.solid : false;
    };

    // Place player nicely above ground on spawn
    const spawnH = state.heightMap[16 + 12 * this.WX] || 6;
    state.py = spawnH + 2.8;

    // Face-culled mesh builder
    const FACES = [
      { dir: [0, 1, 0], shade: 1.0, face: 'top', verts: [[0,1,0],[0,1,1],[1,1,1],[1,1,0]] },
      { dir: [0, -1, 0], shade: 0.58, face: 'bot', verts: [[0,0,1],[0,0,0],[1,0,0],[1,0,1]] },
      { dir: [0, 0, 1], shade: 0.86, face: 'side', verts: [[0,1,1],[0,0,1],[1,0,1],[1,1,1]] },
      { dir: [0, 0, -1], shade: 0.82, face: 'side', verts: [[1,1,0],[1,0,0],[0,0,0],[0,1,0]] },
      { dir: [1, 0, 0], shade: 0.76, face: 'side', verts: [[1,1,1],[1,0,1],[1,0,0],[1,1,0]] },
      { dir: [-1, 0, 0], shade: 0.72, face: 'side', verts: [[0,1,0],[0,0,0],[0,0,1],[0,1,1]] }
    ];
    const UVS = [[0, 0], [0, 1], [1, 1], [1, 0]];
    const QUAD_IDX = [0, 1, 2, 0, 2, 3];

    const rebuildMesh = () => {
      const op = [];
      const tr = [];
      const UV_UNIT = 1 / 16;
      const EPS = 0.002;
      for (let y = 0; y < this.WY; y++) {
        for (let z = 0; z < this.WZ; z++) {
          for (let x = 0; x < this.WX; x++) {
            const id = state.worldData[this.idx(x, y, z)];
            if (!id) continue;
            const b = this.getBlock(id);
            if (!b) continue;
            const target = b.trans ? tr : op;
            const glow = b.glow ? 1.0 : 0.0;

            for (const f of FACES) {
              const nid = getV(x + f.dir[0], y + f.dir[1], z + f.dir[2]);
              if (nid) {
                const nb = this.getBlock(nid);
                if (nb && (!nb.trans || (b.trans && nid === id))) continue;
              }
              const tileIdx = b[f.face];
              const u0 = (tileIdx % 16) * UV_UNIT + EPS;
              const v0 = Math.floor(tileIdx / 16) * UV_UNIT + EPS;
              const u1 = u0 + UV_UNIT - EPS * 2;
              const v1 = v0 + UV_UNIT - EPS * 2;
              for (const qi of QUAD_IDX) {
                const v = f.verts[qi];
                const uv = UVS[qi];
                target.push(
                  x + v[0], y + v[1], z + v[2],
                  uv[0] ? u1 : u0, uv[1] ? v1 : v0,
                  f.shade, glow
                );
              }
            }
          }
        }
      }
      const opArr = new Float32Array(op);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.opaqueBuf);
      gl.bufferData(gl.ARRAY_BUFFER, opArr, gl.STATIC_DRAW);
      state.opaqueCount = op.length / 7;

      const trArr = new Float32Array(tr);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.transBuf);
      gl.bufferData(gl.ARRAY_BUFFER, trArr, gl.STATIC_DRAW);
      state.transCount = tr.length / 7;
    };
    rebuildMesh();

    // Minimal matrix helpers (column-major Float32Array)
    const mat4Mul = (a, b) => {
      const o = new Float32Array(16);
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          o[j * 4 + i] = a[i] * b[j * 4] + a[i + 4] * b[j * 4 + 1] + a[i + 8] * b[j * 4 + 2] + a[i + 12] * b[j * 4 + 3];
        }
      }
      return o;
    };
    const mat4Perspective = (fov, aspect, near, far) => {
      const f = 1 / Math.tan(fov / 2);
      const nf = 1 / (near - far);
      return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
    };
    const mat4LookAt = (ex, ey, ez, cx, cy, cz) => {
      let fx = cx - ex, fy = cy - ey, fz = cz - ez;
      let fl = Math.hypot(fx, fy, fz) || 1;
      fx /= fl; fy /= fl; fz /= fl;
      let sx = -fz, sy = 0, sz = fx; // f cross (0,1,0)
      let sl = Math.hypot(sx, sy, sz) || 1;
      sx /= sl; sz /= sl;
      const ux = sy * fz - sz * fy;
      const uy = sz * fx - sx * fz;
      const uz = sx * fy - sy * fx;
      return new Float32Array([
        sx, ux, -fx, 0,
        sy, uy, -fy, 0,
        sz, uz, -fz, 0,
        -(sx * ex + sy * ey + sz * ez),
        -(ux * ex + uy * ey + uz * ez),
        fx * ex + fy * ey + fz * ez,
        1
      ]);
    };

    const raycast = () => {
      const dirX = Math.cos(state.pitch) * Math.sin(state.yaw);
      const dirY = Math.sin(state.pitch);
      const dirZ = Math.cos(state.pitch) * Math.cos(state.yaw);
      let x = state.px, y = state.py, z = state.pz;
      let lastX = Math.floor(x), lastY = Math.floor(y), lastZ = Math.floor(z);
      const step = 0.08;
      for (let t = 0; t < 6.5; t += step) {
        x = state.px + dirX * t;
        y = state.py + dirY * t;
        z = state.pz + dirZ * t;
        const bx = Math.floor(x), by = Math.floor(y), bz = Math.floor(z);
        const id = getV(bx, by, bz);
        if (id && id !== 10) {
          return { x: bx, y: by, z: bz, placeX: lastX, placeY: lastY, placeZ: lastZ, id };
        }
        lastX = bx; lastY = by; lastZ = bz;
      }
      return null;
    };

    const pushBoxVerts = (out, x0, y0, z0, x1, y1, z1, col) => {
      const v = [
        [x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],
        [x0,y0,z1],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],
        [x0,y1,z1],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],
        [x1,y1,z0],[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],
        [x1,y1,z1],[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],
        [x0,y1,z0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1]
      ];
      const sh = [1.0, 0.65, 0.9, 0.85, 0.78, 0.74];
      for (let f = 0; f < 6; f++) {
        const s = sh[f];
        for (const qi of QUAD_IDX) {
          const pt = v[f * 4 + qi];
          out.push(pt[0], pt[1], pt[2], col[0] * s, col[1] * s, col[2] * s);
        }
      }
    };

    // Mission helper
    const getActiveMission = () => {
      const p = window.Adilou.Storage.getActiveProfile();
      const done = p?.voxelWorld?.missionsDone || [];
      return this.MISSIONS.find(m => !done.includes(m.id)) || null;
    };
    const updateMissionUI = () => {
      const el = document.getElementById('vx-mission');
      if (!el) return;
      const m = getActiveMission();
      if (!m) {
        el.textContent = '👑 Tous les défis réussis ! Mode libre';
        return;
      }
      el.textContent = `🎯 ${m.text} (+${m.reward} ☀️)`;
    };
    const checkMissions = (action, blockId, yVal) => {
      const m = getActiveMission();
      if (!m) return;
      let ok = false;
      if (m.id === 'place_5' && action === 'place' && state.missionProgress.placed >= 5) ok = true;
      if (m.id === 'break_5' && action === 'break' && state.missionProgress.broken >= 5) ok = true;
      if (m.blockId && action === 'place' && blockId === m.blockId && (!m.requireNight || state.night)) {
        if ((state.missionProgress.byBlock[blockId] || 0) >= m.goal) ok = true;
      }
      if (m.anyOf && action === 'place' && m.anyOf.includes(blockId)) ok = true;
      if (m.requireY && action === 'place' && yVal >= m.requireY) ok = true;
      if (ok) {
        window.Adilou.Storage.completeVoxelMission(m.id, m.reward);
        window.Adilou.App.updateHUD(true);
        window.Adilou.Audio.playFanfare();
        window.Adilou.App.launchConfetti();
        window.Adilou.App.toast(`🎉 Défi réussi : ${m.text} (+${m.reward} ☀️) !`);
        updateMissionUI();
      }
    };
    updateMissionUI();

    const doBreak = () => {
      const hit = raycast();
      if (!hit || hit.y === 0) return;
      state.worldData[this.idx(hit.x, hit.y, hit.z)] = 0;
      window.Adilou.Storage.saveVoxelEdit(hit.x, hit.y, hit.z, 0);
      window.Adilou.Storage.unlockSticker('petit_batisseur');
      rebuildMesh();
      if (hit.id === 16) {
        window.Adilou.Audio.playFanfare();
        window.Adilou.App.launchConfetti();
      } else {
        window.Adilou.Audio.playPop();
      }
      state.missionProgress.broken += 1;
      checkMissions('break', hit.id, hit.y);
    };

    const doPlace = () => {
      const hit = raycast();
      if (!hit) return;
      const { placeX: tx, placeY: ty, placeZ: tz } = hit;
      if (!this.inBounds(tx, ty, tz)) return;
      // Avoid trapping player head inside block
      if (tx === Math.floor(state.px) && tz === Math.floor(state.pz) && (ty === Math.floor(state.py) || ty === Math.floor(state.py - 1.1))) {
        return;
      }
      state.worldData[this.idx(tx, ty, tz)] = state.selectedBlock;
      window.Adilou.Storage.saveVoxelEdit(tx, ty, tz, state.selectedBlock);
      window.Adilou.Storage.unlockSticker('petit_batisseur');
      rebuildMesh();
      if (state.selectedBlock === 16) {
        window.Adilou.Audio.playFanfare();
        window.Adilou.App.launchConfetti();
      } else {
        window.Adilou.Audio.playClick();
      }
      state.missionProgress.placed += 1;
      state.missionProgress.byBlock[state.selectedBlock] = (state.missionProgress.byBlock[state.selectedBlock] || 0) + 1;
      checkMissions('place', state.selectedBlock, ty);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(280, Math.floor(wrap.clientWidth));
      const h = Math.max(260, Math.floor(wrap.clientHeight));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(resize);
    this.resizeHandler = resize;
    window.addEventListener('resize', resize);

    // Camera drag rotation
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.dragId !== null) return;
      state.dragId = e.pointerId;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }, { passive: false });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerId !== state.dragId) return;
      e.preventDefault();
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.yaw -= dx * 0.0065;
      state.pitch = Math.max(-1.35, Math.min(1.35, state.pitch - dy * 0.0065));
    }, { passive: false });
    const endDrag = (e) => {
      if (e.pointerId === state.dragId) state.dragId = null;
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); doPlace(); });

    // UI bindings
    document.getElementById('vx-back')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.renderHub();
    });
    document.getElementById('vx-daynight')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.night = !state.night;
      e.currentTarget.textContent = state.night ? '🌙 Nuit' : '☀️ Jour';
      e.currentTarget.className = `btn btn-sm ${state.night ? 'btn-purple' : 'btn-yellow'}`;
    });
    document.getElementById('vx-fly')?.addEventListener('click', (e) => {
      window.Adilou.Audio.playClick();
      state.flying = !state.flying;
      state.vy = 0;
      e.currentTarget.className = `btn btn-sm ${state.flying ? 'btn-green' : 'btn-purple'}`;
      e.currentTarget.textContent = state.flying ? '🪽 Vol ON' : '🪽 Voler';
      document.getElementById('vx-down-btn')?.classList.toggle('hidden', !state.flying);
      const jb = document.getElementById('vx-jump-btn');
      if (jb) jb.innerHTML = state.flying ? '⬆️<span>Haut</span>' : '⬆️<span>Sauter</span>';
    });
    document.getElementById('vx-reset')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.App.openModal(`
        <div style="font-size:2.6rem;">🌍✨</div>
        <h2 style="margin:6px 0;font-size:1.5rem;font-weight:900;">Créer un nouveau monde ?</h2>
        <p style="margin:0 0 18px;font-weight:700;color:#64748b;">Tes constructions actuelles seront remplacées par une nouvelle île !</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-cream" id="vx-rst-cancel">Annuler</button>
          <button type="button" class="btn btn-orange" id="vx-rst-ok">🔄 Nouveau monde</button>
        </div>
      `);
      document.getElementById('vx-rst-cancel')?.addEventListener('click', () => window.Adilou.App.closeModal());
      document.getElementById('vx-rst-ok')?.addEventListener('click', () => {
        window.Adilou.App.closeModal();
        const newSeed = Math.floor(Math.random() * 9999) + 1;
        window.Adilou.Storage.resetVoxelWorld(newSeed);
        const w = this.generateWorld(newSeed, {});
        state.worldData = w.data;
        state.heightMap = w.heightMap;
        state.px = 16.5; state.pz = 12.5;
        state.py = (state.heightMap[16 + 12 * this.WX] || 6) + 2.8;
        rebuildMesh();
        window.Adilou.App.toast('🌍 Nouvelle île créée !');
      });
    });

    document.getElementById('vx-break-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doBreak(); });
    document.getElementById('vx-place-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); doPlace(); });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (state.flying) state.keys.up = true;
      else if (state.onGround) { state.vy = 7.2; state.onGround = false; }
    });
    document.getElementById('vx-jump-btn')?.addEventListener('pointerup', () => { state.keys.up = false; });
    document.getElementById('vx-jump-btn')?.addEventListener('pointercancel', () => { state.keys.up = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); state.move.down = true; });
    document.getElementById('vx-down-btn')?.addEventListener('pointerup', () => { state.move.down = false; });
    document.getElementById('vx-down-btn')?.addEventListener('pointercancel', () => { state.move.down = false; });

    document.querySelectorAll('[data-move]').forEach(btn => {
      const dir = btn.dataset.move;
      btn.addEventListener('pointerdown', (e) => { e.preventDefault(); state.move[dir] = true; btn.classList.add('pressed'); });
      const stopM = () => { state.move[dir] = false; btn.classList.remove('pressed'); };
      btn.addEventListener('pointerup', stopM);
      btn.addEventListener('pointercancel', stopM);
      btn.addEventListener('pointerleave', stopM);
    });

    document.querySelectorAll('[data-block-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        state.selectedBlock = Number(btn.dataset.blockId);
        document.querySelectorAll('[data-block-id]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    this.keyUpHandler = (e) => { state.keys[e.code] = false; };
    window.addEventListener('keyup', this.keyUpHandler);

    // Main render loop
    let lastT = performance.now();
    const bindAttrib = (locIdx, size, stride, offset) => {
      gl.enableVertexAttribArray(locIdx);
      gl.vertexAttribPointer(locIdx, size, gl.FLOAT, false, stride * 4, offset * 4);
    };

    const tick = (now) => {
      if (!state.active) return;
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      // Movement
      const speed = state.flying ? 7.5 : 4.8;
      let f = 0, s = 0;
      if (state.move.fwd || state.keys.KeyW || state.keys.KeyZ || state.keys.ArrowUp) f += 1;
      if (state.move.back || state.keys.KeyS || state.keys.ArrowDown) f -= 1;
      if (state.move.right || state.keys.KeyD || state.keys.ArrowRight) s += 1;
      if (state.move.left || state.keys.KeyA || state.keys.KeyQ || state.keys.ArrowLeft) s -= 1;

      const sinY = Math.sin(state.yaw), cosY = Math.cos(state.yaw);
      const dx = (sinY * f - cosY * s) * speed * dt;
      const dz = (cosY * f + sinY * s) * speed * dt;

      const nx = state.px + dx;
      const nz = state.pz + dz;
      if (nx > 1 && nx < this.WX - 1 && (state.flying || (!isSolidAt(nx, state.py - 1.2, state.pz) && !isSolidAt(nx, state.py - 0.2, state.pz)))) {
        state.px = nx;
      }
      if (nz > 1 && nz < this.WZ - 1 && (state.flying || (!isSolidAt(state.px, state.py - 1.2, nz) && !isSolidAt(state.px, state.py - 0.2, nz)))) {
        state.pz = nz;
      }

      if (state.flying) {
        if (state.keys.Space || state.keys.up) state.py = Math.min(this.WY + 5, state.py + 5.5 * dt);
        if (state.move.down || state.keys.ShiftLeft) state.py = Math.max(2.5, state.py - 5.5 * dt);
      } else {
        if (state.keys.Space && state.onGround) { state.vy = 7.2; state.onGround = false; }
        state.vy -= 19 * dt;
        const ny = state.py + state.vy * dt;
        if (state.vy < 0 && isSolidAt(state.px, ny - 1.55, state.pz)) {
          state.py = Math.floor(ny - 1.55) + 1 + 1.55;
          state.vy = 0;
          state.onGround = true;
        } else if (ny < 2.2) {
          state.py = 2.2; state.vy = 0; state.onGround = true;
        } else {
          state.py = ny; state.onGround = false;
        }
      }

      // Update gentle wandering mobs
      const mobVerts = [];
      for (const m of state.mobs) {
        m.x += Math.cos(m.ang) * m.speed * dt;
        m.z += Math.sin(m.ang) * m.speed * dt;
        if (m.x < 4 || m.x > this.WX - 5 || m.z < 4 || m.z > this.WZ - 5 || Math.random() < 0.008) {
          m.ang += (Math.random() - 0.5) * 2.2;
          m.x = Math.max(4, Math.min(this.WX - 5, m.x));
          m.z = Math.max(4, Math.min(this.WZ - 5, m.z));
        }
        const mh = state.heightMap[Math.floor(m.x) + Math.floor(m.z) * this.WX] || 6;
        const hop = Math.abs(Math.sin(now / 260 + m.ang)) * 0.08;
        const my = Math.max(5, mh) + 1 + hop;
        pushBoxVerts(mobVerts, m.x - 0.35, my, m.z - 0.35, m.x + 0.35, my + 0.65, m.z + 0.35, m.bodyCol);
        pushBoxVerts(mobVerts, m.x - 0.22, my + 0.65, m.z - 0.22, m.x + 0.22, my + 1.05, m.z + 0.22, m.headCol);
      }
      // Sun / Moon block high in the sky
      const sCol = state.night ? [0.95, 0.96, 1.0] : [1.0, 0.92, 0.32];
      pushBoxVerts(mobVerts, 12, 26, 40, 18, 32, 46, sCol);

      // Sky & fog
      const sky = state.night ? [0.07, 0.1, 0.24] : [0.46, 0.78, 0.98];
      gl.clearColor(sky[0], sky[1], sky[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);

      const aspect = canvas.width / Math.max(1, canvas.height);
      const proj = mat4Perspective(1.05, aspect, 0.15, 80);
      const lookX = state.px + Math.cos(state.pitch) * Math.sin(state.yaw);
      const lookY = state.py + Math.sin(state.pitch);
      const lookZ = state.pz + Math.cos(state.pitch) * Math.cos(state.yaw);
      const view = mat4LookAt(state.px, state.py, state.pz, lookX, lookY, lookZ);
      const mvp = mat4Mul(proj, view);

      // Draw voxel world
      gl.useProgram(prog);
      gl.uniformMatrix4fv(loc.uMVP, false, mvp);
      gl.uniform3f(loc.uCamPos, state.px, state.py, state.pz);
      gl.uniform3f(loc.uFogColor, sky[0], sky[1], sky[2]);
      gl.uniform1f(loc.uAmbient, state.night ? 0.36 : 1.0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc.uTex, 0);

      // Opaque
      gl.disable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.opaqueBuf);
      bindAttrib(loc.aPos, 3, 7, 0);
      bindAttrib(loc.aUV, 2, 7, 3);
      bindAttrib(loc.aShade, 1, 7, 5);
      bindAttrib(loc.aGlow, 1, 7, 6);
      gl.drawArrays(gl.TRIANGLES, 0, state.opaqueCount);

      // Colored mobs + sun/moon
      gl.useProgram(progCol);
      gl.uniformMatrix4fv(colLoc.uMVP, false, mvp);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.mobBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mobVerts), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(colLoc.aPos);
      gl.vertexAttribPointer(colLoc.aPos, 3, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(colLoc.aCol);
      gl.vertexAttribPointer(colLoc.aCol, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.TRIANGLES, 0, mobVerts.length / 6);

      // Wireframe selection box around aimed block
      const hit = raycast();
      state.target = hit;
      if (hit) {
        const e = 0.015;
        const x0 = hit.x - e, y0 = hit.y - e, z0 = hit.z - e;
        const x1 = hit.x + 1 + e, y1 = hit.y + 1 + e, z1 = hit.z + 1 + e;
        const segs = [
          x0,y0,z0, x1,y0,z0,  x1,y0,z0, x1,y0,z1,  x1,y0,z1, x0,y0,z1,  x0,y0,z1, x0,y0,z0,
          x0,y1,z0, x1,y1,z0,  x1,y1,z0, x1,y1,z1,  x1,y1,z1, x0,y1,z1,  x0,y1,z1, x0,y1,z0,
          x0,y0,z0, x0,y1,z0,  x1,y0,z0, x1,y1,z0,  x1,y0,z1, x1,y1,z1,  x0,y0,z1, x0,y1,z1
        ];
        const lineData = [];
        for (let i = 0; i < segs.length; i += 3) {
          lineData.push(segs[i], segs[i + 1], segs[i + 2], 1.0, 0.96, 0.25);
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, state.lineBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(lineData), gl.DYNAMIC_DRAW);
        gl.vertexAttribPointer(colLoc.aPos, 3, gl.FLOAT, false, 24, 0);
        gl.vertexAttribPointer(colLoc.aCol, 3, gl.FLOAT, false, 24, 12);
        gl.drawArrays(gl.LINES, 0, lineData.length / 6);
      }

      // Translucent water & glass
      if (state.transCount > 0) {
        gl.useProgram(prog);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER, state.transBuf);
        bindAttrib(loc.aPos, 3, 7, 0);
        bindAttrib(loc.aUV, 2, 7, 3);
        bindAttrib(loc.aShade, 1, 7, 5);
        bindAttrib(loc.aGlow, 1, 7, 6);
        gl.drawArrays(gl.TRIANGLES, 0, state.transCount);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  },

  handleKeyDown(e) {
    if (!this.state) return;
    this.state.keys[e.code] = true;
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  }
};
