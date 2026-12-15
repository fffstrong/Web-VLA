/* ==========================================================================
   Web-VLA Flagship Project Page — Interactive Choreography & Visualizations
   ========================================================================== */
(function () {
  'use strict';

  const EPISODES = window.WEBVLA_EPISODES || [];
  const CATEGORIES = window.WEBVLA_CATEGORIES || [];

  /* ------------------------------------------------------------------------
     1. Authoritative Benchmark Data (RoboTwin 2.0 50 Tasks & Real-World OOD)
     ------------------------------------------------------------------------ */
  const ROBOTWIN_50_TASKS = [
    [1, 'adjust_bottle', 100.0, 99.0, 99.5],
    [2, 'beat_block_hammer', 94.0, 55.0, 74.5],
    [3, 'blocks_ranking_rgb', 99.0, 96.0, 97.5],
    [4, 'blocks_ranking_size', 72.0, 75.0, 73.5],
    [5, 'click_alarmclock', 43.0, 50.0, 46.5],
    [6, 'click_bell', 63.0, 59.0, 61.0],
    [7, 'dump_bin_bigbin', 94.0, 80.0, 87.0],
    [8, 'grab_roller', 100.0, 98.0, 99.0],
    [9, 'handover_block', 85.0, 60.0, 72.5],
    [10, 'handover_mic', 99.0, 97.0, 98.0],
    [11, 'hanging_mug', 38.0, 42.0, 40.0],
    [12, 'lift_pot', 97.0, 83.0, 90.0],
    [13, 'move_can_pot', 65.0, 45.0, 55.0],
    [14, 'move_pillbottle_pad', 97.0, 65.0, 81.0],
    [15, 'move_playingcard_away', 99.0, 90.0, 94.5],
    [16, 'move_stapler_pad', 53.0, 50.0, 51.5],
    [17, 'open_laptop', 91.0, 85.0, 88.0],
    [18, 'open_microwave', 86.0, 42.0, 64.0],
    [19, 'pick_diverse_bottles', 77.0, 63.0, 70.0],
    [20, 'pick_dual_bottles', 84.0, 70.0, 77.0],
    [21, 'place_a2b_left', 94.0, 86.0, 90.0],
    [22, 'place_a2b_right', 91.0, 85.0, 88.0],
    [23, 'place_bread_basket', 94.0, 87.0, 90.5],
    [24, 'place_bread_skillet', 87.0, 77.0, 82.0],
    [25, 'place_burger_fries', 99.0, 97.0, 98.0],
    [26, 'place_can_basket', 72.0, 64.0, 68.0],
    [27, 'place_cans_plasticbox', 100.0, 96.0, 98.0],
    [28, 'place_container_plate', 99.0, 90.0, 94.5],
    [29, 'place_dual_shoes', 95.0, 84.0, 89.5],
    [30, 'place_empty_cup', 100.0, 95.0, 97.5],
    [31, 'place_fan', 94.0, 88.0, 91.0],
    [32, 'place_mouse_pad', 63.0, 64.0, 63.5],
    [33, 'place_object_basket', 83.0, 81.0, 82.0],
    [34, 'place_object_scale', 96.0, 82.0, 89.0],
    [35, 'place_object_stand', 97.0, 93.0, 95.0],
    [36, 'place_phone_stand', 79.0, 82.0, 80.5],
    [37, 'place_shoe', 95.0, 89.0, 92.0],
    [38, 'press_stapler', 94.0, 74.0, 84.0],
    [39, 'put_bottles_dustbin', 79.0, 34.0, 56.5],
    [40, 'put_object_cabinet', 44.0, 40.0, 42.0],
    [41, 'rotate_qrcode', 86.0, 73.0, 79.5],
    [42, 'scan_object', 81.0, 62.0, 71.5],
    [43, 'shake_bottle', 100.0, 98.0, 99.0],
    [44, 'shake_bottle_horizontally', 100.0, 99.0, 99.5],
    [45, 'stack_blocks_three', 94.0, 97.0, 95.5],
    [46, 'stack_blocks_two', 100.0, 100.0, 100.0],
    [47, 'stack_bowls_three', 88.0, 80.0, 84.0],
    [48, 'stack_bowls_two', 100.0, 92.0, 96.0],
    [49, 'stamp_seal', 69.0, 66.0, 67.5],
    [50, 'turn_switch', 46.0, 52.0, 49.0]
  ];

  const REAL_OOD_DATA = {
    avg: {
      label: 'OOD Average (Across All 3 Perturbation Axes)',
      piperMean: [53.3, 67.0, '+13.7 pts'],
      piperTasks: [
        ['Fold Cloth', 58.3, 76.7],
        ['Stack Blocks', 45.0, 58.3],
        ['Place Mug', 63.3, 76.7],
        ['Collect Fruit', 66.7, 81.7],
        ['Insert Tube', 33.3, 41.7]
      ],
      sharpaMean: [38.9, 56.7, '+17.8 pts'],
      sharpaTasks: [
        ['Spray Water', 35.0, 55.0],
        ['Fold Cloth', 48.3, 71.7],
        ['Unscrew a Cap', 33.3, 43.3]
      ]
    },
    objects: {
      label: 'Unseen Object Instances (Same Category)',
      piperMean: [51.0, 70.0, '+19.0 pts'],
      piperTasks: [
        ['Fold Cloth', 55.0, 75.0],
        ['Stack Blocks', 40.0, 65.0],
        ['Place Mug', 65.0, 80.0],
        ['Collect Fruit', 60.0, 80.0],
        ['Insert Tube', 35.0, 50.0]
      ],
      sharpaMean: [31.7, 56.7, '+25.0 pts'],
      sharpaTasks: [
        ['Spray Water', 30.0, 55.0],
        ['Fold Cloth', 40.0, 70.0],
        ['Unscrew a Cap', 25.0, 45.0]
      ]
    },
    texture: {
      label: 'Tabletop Texture Shift',
      piperMean: [54.0, 65.0, '+11.0 pts'],
      piperTasks: [
        ['Fold Cloth', 55.0, 70.0],
        ['Stack Blocks', 45.0, 65.0],
        ['Place Mug', 60.0, 70.0],
        ['Collect Fruit', 70.0, 85.0],
        ['Insert Tube', 40.0, 35.0]
      ],
      sharpaMean: [41.7, 60.0, '+18.3 pts'],
      sharpaTasks: [
        ['Spray Water', 40.0, 60.0],
        ['Fold Cloth', 50.0, 70.0],
        ['Unscrew a Cap', 35.0, 50.0]
      ]
    },
    lighting: {
      label: 'Ambient Lighting Variation',
      piperMean: [55.0, 66.0, '+11.0 pts'],
      piperTasks: [
        ['Fold Cloth', 65.0, 85.0],
        ['Stack Blocks', 50.0, 45.0],
        ['Place Mug', 65.0, 80.0],
        ['Collect Fruit', 70.0, 80.0],
        ['Insert Tube', 25.0, 40.0]
      ],
      sharpaMean: [43.3, 53.3, '+10.0 pts'],
      sharpaTasks: [
        ['Spray Water', 35.0, 50.0],
        ['Fold Cloth', 55.0, 75.0],
        ['Unscrew a Cap', 40.0, 35.0]
      ]
    }
  };

  const EMBODIMENT_PROFILES = {
    human: {
      validSlots: [0],
      interfaceId: 'e = 0 (human_1cam)',
      horizon: '16-step chunk (0.53s @ 30 Hz)',
      summary: 'Stage 1 & Stage 2 Human Videos: Activates the 102-D camera-centric bimanual MANO slot (left/right 3D wrist translation, 6D rotation, 45-D finger articulations); all robot slots are masked (M = 0).'
    },
    gripper: {
      validSlots: [1, 2, 3],
      interfaceId: 'e ∈ {1..4} (e.g., agilex_3cam / PiPER)',
      horizon: '16–50 step chunk (30–50 Hz)',
      summary: 'Dual-Arm Parallel-Jaw Grippers (RoboTwin Aloha-AgileX & Real-World PiPER): Activates 14-D dual-arm joints, 12-D 6-DoF EEF poses, and 2-D parallel-jaw apertures while sharing the exact DiT-Base weights pretrained on human hands.'
    },
    dexhand: {
      validSlots: [1, 2, 4],
      interfaceId: 'e = 5 (sharpa_dexhand)',
      horizon: '50-step chunk (30 Hz)',
      summary: 'Bimanual Multi-Fingered Dexterous Hands (Sharpa Wave 22-DoF × 2): Activates dual-arm joints/EEF plus the 44-D dexterous finger articulation slot, transferring high-DoF human finger coordination priors directly.'
    },
    mobile: {
      validSlots: [1, 2, 3, 5],
      interfaceId: 'e = 6 (mobile_bimanual)',
      horizon: '30–50 step chunk',
      summary: 'Whole-Body / Mobile Bimanual Manipulators (Stage 2 Heterogeneous Robot Pool): Jointly activates dual-arm manipulation slots alongside the 18-D torso & planar mobile base velocity slot.'
    }
  };

  /* ------------------------------------------------------------------------
     2. HERO 100-VIDEO DYNAMIC INWARD CONVERGENCE CHOREOGRAPHER
     ------------------------------------------------------------------------ */
  function initHeroChoreography() {
    const heroStage = document.getElementById('hero-stage');
    const canvas = document.getElementById('hero-canvas');
    const siteNav = document.getElementById('site-nav');
    const statusBadge = document.getElementById('hero-intro-status');
    const statusText = document.getElementById('hero-status-text');
    const skipBtn = document.getElementById('hud-skip-btn');
    const wallBtn = document.getElementById('hud-wall-btn');
    const exitWallBtn = document.getElementById('exit-wall-btn');
    const tooltip = document.getElementById('hero-tile-tooltip');
    if (!canvas || !heroStage) return;

    const ctx = canvas.getContext('2d', { alpha: false });

    // Load 4 5x5 video atlases + instant JPEG fallback posters
    const atlasVideos = [];
    const atlasPosters = [];
    const pool = document.getElementById('hero-atlas-pool');

    for (let a = 0; a < 4; a++) {
      const img = new Image();
      img.src = `assets/atlas/atlas_${a}.jpg`;
      atlasPosters.push(img);

      const vid = document.createElement('video');
      vid.muted = true;
      vid.defaultMuted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.autoplay = true;
      vid.preload = 'auto';
      vid.setAttribute('muted', '');
      vid.setAttribute('playsinline', '');
      vid.src = `assets/atlas/atlas_${a}.mp4`;
      pool.appendChild(vid);
      vid.play().catch(() => {});
      atlasVideos.push(vid);
    }

    // Resume video playback on any user interaction if browser had strict autoplay
    const ensurePlay = () => {
      atlasVideos.forEach(v => {
        if (v.paused) v.play().catch(() => {});
      });
    };
    window.addEventListener('pointerdown', ensurePlay, { passive: true });
    window.addEventListener('keydown', ensurePlay, { passive: true });

    const COLS = 10;
    const ROWS = 10;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let viewW = 1280;
    let viewH = 720;

    // Build 100 tile descriptors ordered so:
    // Rank 0 = Soloist emerging from outside into center stage first!
    // Ranks 1..5 = Slow distinct arrivals from varied outer directions!
    // Ranks 6..99 = Accelerating wave from 360-degree outer perimeter inward!
    const tiles = [];

    // Pick visually iconic clips for the opening solo & early arrivals
    // Order grid slots radially from center outward so the mosaic crystallizes organically
    const gridSlots = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const nx = (c + 0.5) / COLS - 0.5;
        const ny = (r + 0.5) / ROWS - 0.5;
        const dist = Math.hypot(nx, ny);
        const angle = Math.atan2(ny, nx);
        gridSlots.push({ r, c, nx, ny, dist, angle });
      }
    }
    // Sort slightly jittered radial order so early tiles sit nicely near center/mid-ring
    gridSlots.sort((a, b) => a.dist - b.dist);

    // Golden-angle directional distribution so early arrivals come from distinct outer sides
    const GOLDEN_ANGLE = 2.39996323;
    for (let k = 0; k < 100; k++) {
      const slot = gridSlots[k];
      const epIdx = k % Math.max(EPISODES.length, 100);
      const ep = EPISODES[epIdx] || {
        id: k + 1,
        code: String(k + 1).padStart(3, '0'),
        atlas: Math.floor(k / 25),
        atlasIdx: k % 25,
        categoryShort: 'Manipulation',
        viewpoint: 'Third-Person',
        instruction: 'In-the-wild human manipulation episode.'
      };

      // Launch timing curve (in seconds):
      // k = 0: 0.06s (solo hero clip flies from outside to center stage, holds, settles!)
      // k = 1: 1.05s, k = 2: 1.48s, k = 3: 1.80s, k = 4: 2.04s, k = 5: 2.22s
      // k = 6..99: smooth cubic acceleration from 2.34s to 4.05s!
      let tStart, flyDur;
      if (k === 0) {
        tStart = 0.05;
        flyDur = 2.15;
      } else if (k === 1) {
        tStart = 1.08;
        flyDur = 1.05;
      } else if (k === 2) {
        tStart = 1.48;
        flyDur = 0.98;
      } else if (k === 3) {
        tStart = 1.78;
        flyDur = 0.92;
      } else if (k === 4) {
        tStart = 2.02;
        flyDur = 0.88;
      } else if (k === 5) {
        tStart = 2.20;
        flyDur = 0.86;
      } else {
        const u = (k - 6) / 93; // 0 -> 1
        // Smooth accelerating curve: starts gentle, then surges!
        tStart = 2.34 + 1.68 * Math.pow(u, 0.72);
        flyDur = 0.82 - 0.14 * u;
      }

      // Outer spawn direction: strictly OUTSIDE the viewport perimeter flying INWARD!
      const theta = k === 0 ? Math.PI * 1.08 : (k * GOLDEN_ANGLE + 0.35);
      tiles.push({
        rank: k,
        ep,
        atlas: ep.atlas !== undefined ? ep.atlas : Math.floor(k / 25),
        atlasCol: (ep.atlasIdx !== undefined ? ep.atlasIdx : k % 25) % 5,
        atlasRow: Math.floor((ep.atlasIdx !== undefined ? ep.atlasIdx : k % 25) / 5),
        row: slot.r,
        col: slot.c,
        tStart,
        flyDur,
        theta,
        curRect: { x: 0, y: 0, w: 0, h: 0, alpha: 0 }
      });
    }

    const REVEAL_TIME = 4.68; // Seconds when Web-VLA center glass blooms!
    let animStartMs = null;
    let isRevealed = false;
    let isWallMode = false;
    let hoveredTile = null;
    let pointerX = -9999;
    let pointerY = -9999;

    function resize() {
      const rect = heroStage.getBoundingClientRect();
      viewW = Math.max(320, rect.width);
      viewH = Math.max(480, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    function easeOutCubic(x) {
      return 1 - Math.pow(1 - x, 3);
    }
    function easeOutQuint(x) {
      return 1 - Math.pow(1 - x, 5);
    }
    function easeInOutCubic(x) {
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    function setRevealedState(rev) {
      if (isRevealed === rev) return;
      isRevealed = rev;
      if (rev) {
        heroStage.classList.add('is-revealed');
        siteNav.classList.remove('nav-intro-playing');
        skipBtn.textContent = '↻ Replay Intro';
        wallBtn.style.display = 'inline-flex';
      } else {
        heroStage.classList.remove('is-revealed');
        heroStage.classList.remove('is-wall-mode');
        isWallMode = false;
        if (window.scrollY < 80) {
          siteNav.classList.add('nav-intro-playing');
        }
        skipBtn.textContent = 'Skip Intro →';
        wallBtn.style.display = 'none';
      }
    }

    function replayIntro() {
      ensurePlay();
      if (window.scrollY > heroStage.offsetHeight * 0.5) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setRevealedState(false);
      statusBadge.style.opacity = '1';
      animStartMs = performance.now();
    }

    function skipToReveal() {
      animStartMs = performance.now() - (REVEAL_TIME + 0.8) * 1000;
      setRevealedState(true);
    }

    skipBtn.addEventListener('click', () => {
      if (!isRevealed) {
        skipToReveal();
      } else {
        replayIntro();
      }
    });

    document.querySelectorAll('[data-action="replay-intro"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        replayIntro();
      });
    });

    wallBtn.addEventListener('click', () => {
      isWallMode = !isWallMode;
      heroStage.classList.toggle('is-wall-mode', isWallMode);
      wallBtn.textContent = isWallMode ? '✕ Show Title Card' : '⊞ Full 100-Video Wall';
      if (!isWallMode) {
        tooltip.style.display = 'none';
      }
    });

    if (exitWallBtn) {
      exitWallBtn.addEventListener('click', () => {
        isWallMode = false;
        heroStage.classList.remove('is-wall-mode');
        wallBtn.textContent = '⊞ Full 100-Video Wall';
        tooltip.style.display = 'none';
      });
    }

    // Pointer hover & click inspection in Wall Mode (or outer exposed tiles!)
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;

      if (!isWallMode) {
        hoveredTile = null;
        canvas.style.cursor = 'default';
        tooltip.style.display = 'none';
        return;
      }

      let hit = null;
      for (let i = tiles.length - 1; i >= 0; i--) {
        const t = tiles[i];
        const r = t.curRect;
        if (r.alpha > 0.5 && pointerX >= r.x && pointerX <= r.x + r.w && pointerY >= r.y && pointerY <= r.y + r.h) {
          hit = t;
          break;
        }
      }
      hoveredTile = hit;
      if (hit) {
        canvas.style.cursor = 'pointer';
        tooltip.style.display = 'block';
        const tx = Math.min(window.innerWidth - 330, e.clientX + 16);
        const ty = Math.min(window.innerHeight - 110, e.clientY + 16);
        tooltip.style.left = `${Math.max(12, tx)}px`;
        tooltip.style.top = `${Math.max(12, ty)}px`;
        tooltip.innerHTML = `
          <div class="tt-cat">#${hit.ep.code} · ${hit.ep.categoryShort} · ${hit.ep.viewpoint}</div>
          <div>${hit.ep.instruction}</div>
        `;
      } else {
        canvas.style.cursor = 'default';
        tooltip.style.display = 'none';
      }
    });

    canvas.addEventListener('pointerleave', () => {
      hoveredTile = null;
      tooltip.style.display = 'none';
    });

    canvas.addEventListener('click', () => {
      if (isWallMode && hoveredTile && window.openEpisodeModal) {
        window.openEpisodeModal(hoveredTile.ep.id);
      }
    });

    function drawRoundedImage(source, sx, sy, sw, sh, dx, dy, dw, dh, radius, glowAlpha, isHovered) {
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(dx, dy, dw, dh, radius);
      } else {
        ctx.rect(dx, dy, dw, dh);
      }
      ctx.clip();
      if (source) {
        ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(dx, dy, dw, dh);
      }
      ctx.restore();

      if (glowAlpha > 0.02 || isHovered) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(dx, dy, dw, dh, radius);
        } else {
          ctx.rect(dx, dy, dw, dh);
        }
        ctx.lineWidth = isHovered ? 2.4 : 1.4;
        ctx.strokeStyle = isHovered
          ? 'rgba(56, 189, 248, 0.98)'
          : `rgba(125, 211, 252, ${Math.min(0.85, glowAlpha)})`;
        ctx.stroke();
        ctx.restore();
      }
    }

    function getAtlasDrawable(aIdx) {
      const v = atlasVideos[aIdx];
      if (v && v.readyState >= 2) return v;
      const p = atlasPosters[aIdx];
      if (p && p.complete && p.naturalWidth > 0) return p;
      return null;
    }

    // Start clock once atlas_0 has at least poster or video ready (or max 300ms)
    let bootWaitStart = performance.now();
    function renderFrame(now) {
      requestAnimationFrame(renderFrame);

      // Pause heavy canvas draw when scrolled completely past the hero
      if (window.scrollY > viewH + 120) return;

      if (animStartMs === null) {
        const ready0 = getAtlasDrawable(0) !== null;
        if (!ready0 && now - bootWaitStart < 320) {
          return;
        }
        animStartMs = now;
      }

      const elapsed = (now - animStartMs) / 1000;
      if (!isRevealed && elapsed >= REVEAL_TIME) {
        setRevealedState(true);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep midnight cinema background
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, viewW, viewH);

      // Compute 10x10 16:9 cover mosaic geometry
      const gap = viewW < 640 ? 4 : 6;
      const mosaicAspect = 16 / 9;
      let totalW = viewW - gap * 2;
      let totalH = totalW / mosaicAspect;
      if (totalH < viewH - gap * 2) {
        totalH = viewH - gap * 2;
        totalW = totalH * mosaicAspect;
      }
      const originX = (viewW - totalW) * 0.5;
      const originY = (viewH - totalH) * 0.5;
      const cellW = (totalW - gap * (COLS - 1)) / COLS;
      const cellH = (totalH - gap * (ROWS - 1)) / ROWS;

      const outerRadius = Math.hypot(viewW, viewH) * 0.72 + Math.max(cellW, cellH) * 1.4;
      let activeCount = 0;

      // Sort draw order so actively flying tiles render ON TOP of already settled tiles!
      const drawList = [];
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const localT = elapsed - t.tStart;
        if (localT < 0) {
          t.curRect.alpha = 0;
          continue;
        }
        activeCount++;

        const targetX = originX + t.col * (cellW + gap);
        const targetY = originY + t.row * (cellH + gap);

        let x, y, w, h, alpha, rimGlow, zOrder;

        if (t.rank === 0 && localT < t.flyDur) {
          // ACT I SOLOIST: Flies from outside left-bottom inward to CENTER STAGE at 3.1x scale,
          // pauses briefly in spotlight, then glides into its mosaic home!
          const soloScale = viewW < 640 ? 2.2 : 3.05;
          const soloW = cellW * soloScale;
          const soloH = cellH * soloScale;
          const centerX = (viewW - soloW) * 0.5;
          const centerY = (viewH - soloH) * 0.5;
          const startX = viewW * 0.5 + Math.cos(t.theta) * outerRadius - soloW * 0.5;
          const startY = viewH * 0.5 + Math.sin(t.theta) * outerRadius - soloH * 0.5;

          if (localT < 0.88) {
            const p = easeOutQuint(localT / 0.88);
            x = startX + (centerX - startX) * p;
            y = startY + (centerY - startY) * p;
            w = soloW;
            h = soloH;
            alpha = Math.min(1, localT / 0.18);
            rimGlow = 0.9;
          } else if (localT < 1.34) {
            // Subtle breathing float at center stage
            x = centerX;
            y = centerY - Math.sin(((localT - 0.88) / 0.46) * Math.PI) * 4;
            w = soloW;
            h = soloH;
            alpha = 1;
            rimGlow = 0.95;
          } else {
            const p = easeInOutCubic((localT - 1.34) / (t.flyDur - 1.34));
            x = centerX + (targetX - centerX) * p;
            y = centerY + (targetY - centerY) * p;
            w = soloW + (cellW - soloW) * p;
            h = soloH + (cellH - soloH) * p;
            alpha = 1;
            rimGlow = 0.9 * (1 - p) + 0.12;
          }
          zOrder = 1000;
        } else if (localT < t.flyDur) {
          // ACT II & III: Emerge from OUTSIDE 360° perimeter flying INWARD!
          const p = easeOutCubic(localT / t.flyDur);
          const entryScale = t.rank <= 5 ? 1.85 : 1.34;
          const curScale = entryScale + (1.0 - entryScale) * p;
          w = cellW * curScale;
          h = cellH * curScale;

          const startX = viewW * 0.5 + Math.cos(t.theta) * outerRadius - w * 0.5;
          const startY = viewH * 0.5 + Math.sin(t.theta) * outerRadius - h * 0.5;

          const cx = startX + (targetX - startX) * p;
          const cy = startY + (targetY - startY) * p;
          x = cx;
          y = cy;
          alpha = Math.min(1, localT / 0.16);
          rimGlow = (1 - p) * 0.85 + 0.08;
          zOrder = 200 + t.rank;
        } else {
          // Settled into the 100-video living wall with subtle organic wave shimmer
          const wave = Math.sin(elapsed * 1.35 + t.col * 0.45 + t.row * 0.35);
          const isHov = isWallMode && hoveredTile === t;
          const hoverScale = isHov ? 1.08 : 1.0;
          w = cellW * hoverScale;
          h = cellH * hoverScale;
          x = targetX - (w - cellW) * 0.5;
          y = targetY - (h - cellH) * 0.5;
          alpha = isWallMode ? 0.98 : (0.84 + 0.10 * wave);
          rimGlow = isHov ? 1.0 : (0.08 + Math.max(0, wave) * 0.08);
          zOrder = isHov ? 999 : 10;
        }

        t.curRect = { x, y, w, h, alpha };
        drawList.push({ t, x, y, w, h, alpha, rimGlow, zOrder });
      }

      drawList.sort((a, b) => a.zOrder - b.zOrder);

      for (let i = 0; i < drawList.length; i++) {
        const item = drawList[i];
        const t = item.t;
        const src = getAtlasDrawable(t.atlas);
        const sx = t.atlasCol * 320;
        const sy = t.atlasRow * 180;
        ctx.globalAlpha = item.alpha;
        drawRoundedImage(
          src,
          sx, sy, 320, 180,
          item.x, item.y, item.w, item.h,
          viewW < 640 ? 5 : 8,
          item.rimGlow,
          isWallMode && hoveredTile === t
        );
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Update live episode counter HUD
      if (statusText) {
        if (activeCount < 100) {
          statusText.textContent = `Streaming In-the-Wild Manipulation Videos: ${activeCount} / 100`;
        } else {
          statusText.textContent = `100 / 100 Live Stage 1 Videos · Distilled from 1.5M Hours → 85,243 Hours`;
        }
      }
    }

    requestAnimationFrame(renderFrame);

    // Sticky Nav appearance on scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > heroStage.offsetHeight - 90) {
        siteNav.classList.add('nav-scrolled');
        siteNav.classList.remove('nav-intro-playing');
      } else {
        siteNav.classList.remove('nav-scrolled');
        if (!isRevealed) {
          siteNav.classList.add('nav-intro-playing');
        }
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. INTERACTIVE 100-EPISODE DATASET EXPLORER + LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  function initEpisodeExplorer() {
    const catContainer = document.getElementById('explorer-cat-pills');
    const handContainer = document.getElementById('explorer-sub-pills');
    const searchInput = document.getElementById('explorer-search');
    const grid = document.getElementById('episode-grid');
    const countLabel = document.getElementById('explorer-count-label');
    const showAllBtn = document.getElementById('explorer-show-all-btn');
    if (!grid || !catContainer) return;

    let activeCat = 'all';
    let activeSub = 'all';
    let searchQuery = '';
    let showAll = false;
    const INITIAL_LIMIT = 16;

    // IntersectionObserver to play visible videos & pause offscreen ones smoothly
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const vid = entry.target;
        if (entry.isIntersecting) {
          if (!vid.src && vid.dataset.src) {
            vid.src = vid.dataset.src;
          }
          vid.play().catch(() => {});
        } else {
          if (!vid.paused) vid.pause();
        }
      });
    }, { rootMargin: '160px 0px', threshold: 0.1 });

    // Render 12 category pills
    catContainer.innerHTML = CATEGORIES.map(c => `
      <button class="filter-pill ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}">
        <span>${c.short}</span>
        <span class="pill-count">${c.count}</span>
      </button>
    `).join('');

    catContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      catContainer.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
      renderEpisodes();
    });

    if (handContainer) {
      handContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        activeSub = btn.dataset.sub;
        handContainer.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderEpisodes();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderEpisodes();
      });
    }

    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        showAll = !showAll;
        renderEpisodes();
      });
    }

    let currentFiltered = EPISODES;

    function getFilteredEpisodes() {
      return EPISODES.filter(ep => {
        if (activeCat !== 'all' && ep.category !== activeCat) return false;
        if (activeSub === 'bimanual' && ep.hand !== 'Bimanual') return false;
        if (activeSub === 'single' && ep.hand === 'Bimanual') return false;
        if (activeSub === 'front' && ep.viewId !== 'exo-front') return false;
        if (activeSub === 'side' && ep.viewId === 'exo-front') return false;
        if (searchQuery) {
          const hay = `${ep.code} ${ep.instruction} ${ep.categoryFull} ${ep.environment} ${ep.viewpoint} ${ep.hand}`.toLowerCase();
          if (!hay.includes(searchQuery)) return false;
        }
        return true;
      });
    }

    function renderEpisodes() {
      videoObserver.disconnect();
      currentFiltered = getFilteredEpisodes();
      const visible = showAll ? currentFiltered : currentFiltered.slice(0, INITIAL_LIMIT);

      if (countLabel) {
        countLabel.textContent = `Showing ${visible.length} of ${currentFiltered.length} matching episodes (from 100 curated Stage 1 clips across 12 manipulation domains)`;
      }

      if (showAllBtn) {
        if (currentFiltered.length <= INITIAL_LIMIT) {
          showAllBtn.style.display = 'none';
        } else {
          showAllBtn.style.display = 'inline-flex';
          showAllBtn.textContent = showAll
            ? `Collapse to Top ${INITIAL_LIMIT} Episodes ↑`
            : `Show All ${currentFiltered.length} Episodes ↓`;
        }
      }

      grid.innerHTML = visible.map(ep => `
        <article class="episode-card" data-ep-id="${ep.id}">
          <div class="episode-thumb">
            <video muted loop playsinline preload="none" poster="${ep.poster}" data-src="${ep.video}"></video>
            <div class="episode-badge-top">
              <span class="ep-tag">#${ep.code} · ${ep.duration.toFixed(1)}s</span>
              <span class="ep-tag ep-tag-accent">${ep.hand}</span>
            </div>
          </div>
          <div class="episode-body">
            <div class="episode-cat-line">
              <span>${ep.categoryShort}</span>
            </div>
            <p class="episode-desc">${ep.instruction}</p>
            <div class="episode-meta-foot">
              <span>${ep.viewpoint}</span>
              <span>${ep.environment}</span>
            </div>
          </div>
        </article>
      `).join('');

      grid.querySelectorAll('video').forEach(v => videoObserver.observe(v));
    }

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.episode-card');
      if (!card) return;
      openEpisodeModal(Number(card.dataset.epId));
    });

    // Cinema Modal Setup
    const modal = document.getElementById('episode-modal');
    const modalVid = document.getElementById('modal-video');
    const modalTitle = document.getElementById('modal-ep-badge');
    const modalInstr = document.getElementById('modal-instruction');
    const modalMeta = document.getElementById('modal-meta-grid');
    const closeBtn = document.getElementById('modal-close-btn');
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    let currentModalId = 1;

    function openEpisodeModal(epId) {
      const ep = EPISODES.find(x => x.id === epId) || EPISODES[0];
      if (!ep || !modal) return;
      currentModalId = ep.id;
      modalVid.poster = ep.poster;
      modalVid.src = ep.video;
      modalVid.play().catch(() => {});
      modalTitle.textContent = `Episode #${ep.code} · ${ep.categoryFull}`;
      modalInstr.textContent = ep.instruction;
      modalMeta.innerHTML = `
        <div class="modal-meta-cell"><span>Camera Viewpoint</span><strong>${ep.viewpoint}</strong></div>
        <div class="modal-meta-cell"><span>Operating Hand</span><strong>${ep.hand}</strong></div>
        <div class="modal-meta-cell"><span>Scene Environment</span><strong>${ep.environment}</strong></div>
        <div class="modal-meta-cell"><span>Clip Duration</span><strong>${ep.duration.toFixed(2)} sec</strong></div>
        <div class="modal-meta-cell"><span>Source Frame</span><strong>${ep.resolution}</strong></div>
      `;
      modal.classList.add('open');
    }
    window.openEpisodeModal = openEpisodeModal;

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('open');
      modalVid.pause();
      modalVid.removeAttribute('src');
    }

    function stepModal(delta) {
      const list = currentFiltered.length ? currentFiltered : EPISODES;
      const idx = list.findIndex(x => x.id === currentModalId);
      const next = list[(idx + delta + list.length) % list.length];
      if (next) openEpisodeModal(next.id);
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (modal && modal.classList.contains('open')) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') stepModal(-1);
        if (e.key === 'ArrowRight') stepModal(1);
      }
      if (imgLightbox && imgLightbox.classList.contains('open') && e.key === 'Escape') {
        imgLightbox.classList.remove('open');
      }
    });

    // Paper Figure Zoom Lightbox
    const imgLightbox = document.getElementById('img-lightbox');
    const imgLightboxTarget = document.getElementById('img-lightbox-target');
    document.querySelectorAll('[data-zoomable]').forEach(img => {
      img.addEventListener('click', () => {
        if (!imgLightbox || !imgLightboxTarget) return;
        imgLightboxTarget.src = img.src;
        imgLightboxTarget.alt = img.alt;
        imgLightbox.classList.add('open');
      });
    });
    if (imgLightbox) {
      imgLightbox.addEventListener('click', () => imgLightbox.classList.remove('open'));
    }

    renderEpisodes();
  }

  /* ------------------------------------------------------------------------
     4. UNIFIED 192-D ACTION SPACE INTERACTIVE SLOT VISUALIZER
     ------------------------------------------------------------------------ */
  function initArchitectureVisualizer() {
    const tabWrap = document.getElementById('embodiment-tabs');
    const slots = document.querySelectorAll('.slot-seg');
    const summaryEl = document.getElementById('emb-summary-text');
    const metaEl = document.getElementById('emb-meta-pill');
    if (!tabWrap || !slots.length) return;

    function applyProfile(key) {
      const prof = EMBODIMENT_PROFILES[key];
      if (!prof) return;
      slots.forEach((seg, idx) => {
        const isValid = prof.validSlots.includes(idx);
        seg.classList.toggle('is-valid', isValid);
        const badge = seg.querySelector('.slot-mask-badge');
        if (badge) badge.textContent = isValid ? 'Valid (M = 1)' : 'Masked (M = 0)';
      });
      if (summaryEl) summaryEl.textContent = prof.summary;
      if (metaEl) metaEl.textContent = `${prof.interfaceId} · ${prof.horizon}`;
    }

    tabWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.emb-tab');
      if (!btn) return;
      tabWrap.querySelectorAll('.emb-tab').forEach(b => b.classList.toggle('active', b === btn));
      applyProfile(btn.dataset.emb);
    });

    applyProfile('human');
  }

  /* ------------------------------------------------------------------------
     5. ROBOTWIN 50-TASK DRAWER & REAL-WORLD OOD AXIS SWITCHER & BIBTEX COPY
     ------------------------------------------------------------------------ */
  function initBenchmarks() {
    // 50-task RoboTwin table
    const toggleBtn = document.getElementById('toggle-50tasks-btn');
    const drawer = document.getElementById('tasks50-drawer');
    const tbody = document.getElementById('tasks50-tbody');
    const search50 = document.getElementById('tasks50-search');

    function render50Tasks(filterStr) {
      if (!tbody) return;
      const q = (filterStr || '').trim().toLowerCase();
      const rows = ROBOTWIN_50_TASKS.filter(r => !q || r[1].includes(q));
      tbody.innerHTML = rows.map(([idx, name, clean, rnd, avg]) => `
        <tr>
          <td><code>${idx}</code> · <strong>${name}</strong></td>
          <td>
            <span class="mini-progress"><i style="width:${clean}%"></i></span>
            ${clean.toFixed(2)}%
          </td>
          <td>
            <span class="mini-progress"><i style="width:${rnd}%"></i></span>
            <strong>${rnd.toFixed(2)}%</strong>
          </td>
          <td>${avg.toFixed(2)}%</td>
        </tr>
      `).join('');
    }

    if (toggleBtn && drawer) {
      render50Tasks('');
      toggleBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        toggleBtn.textContent = open
          ? 'Hide Per-Task Breakdown (50 Tasks) ↑'
          : 'Inspect All 50 RoboTwin 2.0 Tasks (Clean / Random C2R / Avg) ↓';
      });
    }
    if (search50) {
      search50.addEventListener('input', () => render50Tasks(search50.value));
    }

    // Real-World OOD Perturbation Axis Switcher
    const oodTabs = document.getElementById('ood-tabs');
    const piperList = document.getElementById('piper-task-list');
    const sharpaList = document.getElementById('sharpa-task-list');
    const piperGain = document.getElementById('piper-gain-pill');
    const sharpaGain = document.getElementById('sharpa-gain-pill');

    function renderPairRows(tasks, meanPair) {
      const all = [...tasks, ['Platform Mean', meanPair[0], meanPair[1], true]];
      return all.map(([tName, piVal, webVal, isMean]) => {
        const diff = (webVal - piVal).toFixed(1);
        const diffSign = diff >= 0 ? `+${diff}` : `${diff}`;
        return `
          <div class="task-pair-item" style="${isMean ? 'padding-top:10px;border-top:1px dashed #cbd5e1;' : ''}">
            <div class="task-pair-label">
              <span>${isMean ? `<strong>${tName}</strong>` : tName}</span>
              <span style="font-family:var(--font-mono);font-size:0.78rem;color:${webVal >= piVal ? 'var(--accent-emerald)' : 'var(--text-muted)'}">${diffSign} pts</span>
            </div>
            <div class="pair-bars">
              <div class="pair-bar-row">
                <span style="color:var(--text-muted)">π₀.₅</span>
                <div class="pair-track"><div class="pair-fill-pi" style="width:${piVal}%"></div></div>
                <span style="text-align:right;color:var(--text-muted)">${piVal.toFixed(1)}%</span>
              </div>
              <div class="pair-bar-row">
                <span style="color:var(--accent);font-weight:700">Web-VLA</span>
                <div class="pair-track"><div class="pair-fill-web" style="width:${webVal}%"></div></div>
                <span style="text-align:right;color:var(--accent);font-weight:700">${webVal.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function applyOodAxis(axisKey) {
      const d = REAL_OOD_DATA[axisKey];
      if (!d || !piperList || !sharpaList) return;
      piperList.innerHTML = renderPairRows(d.piperTasks, d.piperMean);
      sharpaList.innerHTML = renderPairRows(d.sharpaTasks, d.sharpaMean);
      if (piperGain) piperGain.textContent = `Web-VLA ${d.piperMean[1].toFixed(1)}% vs. π₀.₅ ${d.piperMean[0].toFixed(1)}% (${d.piperMean[2]})`;
      if (sharpaGain) sharpaGain.textContent = `Web-VLA ${d.sharpaMean[1].toFixed(1)}% vs. π₀.₅ ${d.sharpaMean[0].toFixed(1)}% (${d.sharpaMean[2]})`;
    }

    if (oodTabs) {
      oodTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.ood-tab');
        if (!btn) return;
        oodTabs.querySelectorAll('.ood-tab').forEach(b => b.classList.toggle('active', b === btn));
        applyOodAxis(btn.dataset.axis);
      });
      applyOodAxis('avg');
    }

    // BibTeX Copy Button
    const copyBtn = document.getElementById('copy-bib-btn');
    const bibCode = document.getElementById('bibtex-code');
    if (copyBtn && bibCode) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(bibCode.textContent.trim()).then(() => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = '✓ Copied to Clipboard';
          setTimeout(() => { copyBtn.textContent = orig; }, 2000);
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroChoreography();
    initEpisodeExplorer();
    initArchitectureVisualizer();
    initBenchmarks();
  });
})();
