/**
 * CỎ CÂY HOA LÁ — LIVING ANIMATED POSTER & WORKSHOP EXPERIENCE
 * - WebGL Organic Still-Life Shader (gentle breeze on white freesia flower & leaf sprig,
 *   warm golden liquid caustics inside the glass bottle, citrus highlight glisten, dynamic sunbeam)
 * - 2D Canvas Floating Golden Pollen & Rising Essential Oil Aroma Wisps
 * - 3D Parallax Poster Tilt & Interactive Botanical Hotspots
 * - Scroll-Reveal Storytelling, Animated Counters & Instant Digital Pass Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. TOP NAV & CURSOR AURA
     ------------------------------------------------------------------------ */
  const topNav = document.getElementById('topNav');
  const cursorAura = document.getElementById('cursorAura');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      topNav.classList.add('scrolled');
    } else {
      topNav.classList.remove('scrolled');
    }
  }, { passive: true });

  if (cursorAura && !prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      cursorAura.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. POSTER VIEW MODE TOGGLE (Standard Web vs Fit-to-Screen 3:4 Poster)
     ------------------------------------------------------------------------ */
  const posterModeBtn = document.getElementById('posterModeBtn');
  const posterModeLabel = document.getElementById('posterModeLabel');

  if (posterModeBtn) {
    posterModeBtn.addEventListener('click', () => {
      const active = document.body.classList.toggle('poster-focus-mode');
      posterModeLabel.textContent = active ? 'Chế Độ Web Đầy Đủ' : 'Khung Poster 3:4';
      document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. 3D PARALLAX TILT ON HERO POSTER STAGE
     ------------------------------------------------------------------------ */
  const posterFrame = document.getElementById('posterFrame');
  const stageMedia = document.getElementById('stageMedia');
  let mouseUV = { x: 0.5, y: 0.5 };
  let targetUV = { x: 0.5, y: 0.5 };

  if (posterFrame && !prefersReducedMotion) {
    posterFrame.addEventListener('pointermove', (e) => {
      const rect = posterFrame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;   // 0..1
      const ny = (e.clientY - rect.top) / rect.height;   // 0..1
      targetUV.x = nx;
      targetUV.y = ny;

      const rotY = (nx - 0.5) * 6.5;
      const rotX = (0.5 - ny) * 5.5;
      posterFrame.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      if (stageMedia) {
        const shiftX = (0.5 - nx) * 8;
        const shiftY = (0.5 - ny) * 8;
        stageMedia.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
      }
    });

    posterFrame.addEventListener('pointerleave', () => {
      targetUV.x = 0.5;
      targetUV.y = 0.5;
      posterFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (stageMedia) {
        stageMedia.style.transform = 'translate3d(0, 0, 0)';
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE BOTANICAL HOTSPOTS ON THE POSTER
     ------------------------------------------------------------------------ */
  const hotspots = document.querySelectorAll('.hotspot');
  const hotspotCard = document.getElementById('hotspotCard');
  const hotspotTag = document.getElementById('hotspotTag');
  const hotspotTitle = document.getElementById('hotspotTitle');
  const hotspotDesc = document.getElementById('hotspotDesc');
  const hotspotClose = document.getElementById('hotspotClose');
  const stageHintPill = document.getElementById('stageHintPill');

  function closeHotspotCard() {
    if (hotspotCard) hotspotCard.classList.remove('visible');
    hotspots.forEach((b) => b.classList.remove('active'));
  }

  hotspots.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasActive = btn.classList.contains('active');
      hotspots.forEach((b) => b.classList.remove('active'));

      if (wasActive) {
        closeHotspotCard();
        return;
      }

      btn.classList.add('active');
      hotspotTag.textContent = btn.dataset.tag || '';
      hotspotTitle.textContent = btn.dataset.title || '';
      hotspotDesc.textContent = btn.dataset.desc || '';
      hotspotCard.classList.add('visible');
      if (stageHintPill) stageHintPill.classList.add('hidden');
    });
  });

  if (hotspotClose) {
    hotspotClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeHotspotCard();
    });
  }

  if (posterFrame) {
    posterFrame.addEventListener('click', (e) => {
      if (!e.target.closest('.hotspot') && !e.target.closest('.hotspot-card')) {
        closeHotspotCard();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. WEBGL LIVING STILL-LIFE SHADER
        - Localized gentle breeze swaying the white freesia flower & right leaf
        - Golden herbal liquid refraction shimmer in glass bottle shoulders/base
        - Fresh citrus juice specular sparkle on the sliced lemon
        - Interactive morning sunlight warmth responding to cursor
     ------------------------------------------------------------------------ */
  const webglCanvas = document.getElementById('stageWebglCanvas');
  const sourceImg = document.getElementById('stageSourceImg');

  function initLivingShader(img) {
    if (!webglCanvas || prefersReducedMotion) return;
    const gl = webglCanvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform sampler2D u_tex;
      uniform float u_time;
      uniform vec2 u_mouse;

      // Smooth rectangular mask helper
      float boxMask(vec2 uv, vec2 mn, vec2 mx, float feather) {
        vec2 s1 = smoothstep(mn - feather, mn + feather, uv);
        vec2 s2 = 1.0 - smoothstep(mx - feather, mx + feather, uv);
        return s1.x * s1.y * s2.x * s2.y;
      }

      void main() {
        vec2 uv = v_uv;

        // 1) GENTLE BOTANICAL BREEZE on White Freesia Flower & Buds (left of bottle)
        // Region u in [0.19, 0.455], v in [0.27, 0.53], excluding bottle body (u > 0.405 && v > 0.345)
        float flowerRegion = boxMask(uv, vec2(0.19, 0.27), vec2(0.455, 0.535), 0.035);
        float bottleBlock = boxMask(uv, vec2(0.402, 0.345), vec2(0.60, 0.69), 0.015);
        flowerRegion *= (1.0 - bottleBlock);
        // Stronger sway toward upper flower tips, anchored near lower stem
        float tipWeight = clamp((0.54 - uv.y) / 0.25, 0.0, 1.0);
        float sway = sin(u_time * 1.45 + uv.y * 7.0) * 0.0042 + sin(u_time * 2.6 - uv.x * 5.0) * 0.0016;
        uv.x += sway * flowerRegion * tipWeight;
        uv.y += cos(u_time * 1.45 + uv.x * 6.0) * 0.0018 * flowerRegion * tipWeight;

        // 2) RIGHT GREEN LEAF SPRIG gentle sway (u in [0.59, 0.69], v in [0.55, 0.68])
        float rightLeaf = boxMask(uv, vec2(0.592, 0.55), vec2(0.69, 0.675), 0.025);
        float leafTip = clamp((0.68 - uv.y) / 0.13, 0.0, 1.0);
        uv.x += sin(u_time * 1.7 + 1.4) * 0.0036 * rightLeaf * leafTip;

        // 3) LEMONGRASS TIPS subtle breathing on left tabletop (u in [0.11, 0.27], v in [0.70, 0.755])
        float grassMask = boxMask(uv, vec2(0.11, 0.705), vec2(0.27, 0.748), 0.02);
        uv.y += sin(u_time * 1.9 + uv.x * 12.0) * 0.0014 * grassMask;

        vec4 col = texture2D(u_tex, uv);

        // 4) GOLDEN ESSENCE LIQUID CAUSTIC SHIMMER in glass shoulders & bottom meniscus
        float topLiquid = boxMask(v_uv, vec2(0.415, 0.442), vec2(0.585, 0.488), 0.014);
        float botLiquid = boxMask(v_uv, vec2(0.415, 0.625), vec2(0.585, 0.672), 0.014);
        float glassRim  = boxMask(v_uv, vec2(0.410, 0.440), vec2(0.432, 0.670), 0.008);
        float caustic = sin(v_uv.x * 38.0 - u_time * 2.2 + sin(v_uv.y * 28.0 + u_time * 1.5)) * 0.5 + 0.5;
        float liquidGlow = (topLiquid + botLiquid) * pow(caustic, 2.2) * 0.11;
        float rimSweep = glassRim * pow(max(0.0, sin(v_uv.y * 14.0 - u_time * 1.6)), 4.0) * 0.09;
        col.rgb += vec3(1.0, 0.80, 0.42) * (liquidGlow + rimSweep);

        // 5) FRESH CITRUS JUICE GLISTEN on cut lemon slice (center ~ 0.695, 0.755)
        float lemonDist = distance(v_uv * vec2(1.0, 1.333), vec2(0.695, 0.755 * 1.333));
        float lemonMask = 1.0 - smoothstep(0.075, 0.115, lemonDist);
        float sparkle = pow(max(0.0, sin(v_uv.x * 55.0 + u_time * 2.3) * cos(v_uv.y * 55.0 - u_time * 1.9)), 6.0);
        col.rgb += vec3(1.0, 0.94, 0.70) * lemonMask * sparkle * 0.14;

        // 6) INTERACTIVE DIAGONAL SUNLIGHT CAUSTIC WARMTH
        float diag = (1.0 - v_uv.x) * 0.72 + v_uv.y * 0.68;
        float sunWave = sin(diag * 7.5 - u_time * 0.65 + (u_mouse.x - 0.5) * 1.4) * 0.5 + 0.5;
        float sunMask = smoothstep(0.85, 0.1, diag);
        col.rgb += vec3(1.0, 0.74, 0.36) * sunWave * sunMask * 0.045;

        gl_FragColor = col;
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    function syncSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = webglCanvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (webglCanvas.width !== w || webglCanvas.height !== h) {
        webglCanvas.width = w;
        webglCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    syncSize();
    window.addEventListener('resize', syncSize);
    webglCanvas.classList.add('ready');

    const start = performance.now();
    function render(now) {
      syncSize();
      mouseUV.x += (targetUV.x - mouseUV.x) * 0.06;
      mouseUV.y += (targetUV.y - mouseUV.y) * 0.06;

      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mouseUV.x, mouseUV.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  if (sourceImg) {
    if (sourceImg.complete && sourceImg.naturalWidth > 0) {
      initLivingShader(sourceImg);
    } else {
      sourceImg.addEventListener('load', () => initLivingShader(sourceImg), { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     6. 2D CANVAS: FLOATING GOLDEN SUNLIT POLLEN & RISING HERBAL AROMA MIST
     ------------------------------------------------------------------------ */
  const pCanvas = document.getElementById('particlesCanvas');
  if (pCanvas && !prefersReducedMotion) {
    const ctx = pCanvas.getContext('2d');
    let cw = 0;
    let ch = 0;

    function resizeParticles() {
      const rect = pCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      pCanvas.width = Math.max(1, Math.round(cw * dpr));
      pCanvas.height = Math.max(1, Math.round(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeParticles();
    window.addEventListener('resize', resizeParticles);

    // Golden floating pollen dust motes
    const motes = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.0 + Math.random() * 2.3,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: -0.00025 - Math.random() * 0.00045,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    }));

    // Soft rising botanical aroma wisps around the bottle & fresh herbs
    const wisps = Array.from({ length: 9 }, (_, idx) => ({
      originX: 0.34 + (idx / 8) * 0.36,
      progress: Math.random(),
      speed: 0.0014 + Math.random() * 0.0012,
      swayAmp: 0.02 + Math.random() * 0.025,
      radius: 18 + Math.random() * 22
    }));

    function drawParticles(now) {
      ctx.clearRect(0, 0, cw, ch);
      const t = now * 0.001;

      // 1) Draw gentle herbal aroma mist wisps rising from herbs/bottle
      for (const w of wisps) {
        w.progress += w.speed;
        if (w.progress > 1) w.progress = 0;

        const py = (0.76 - w.progress * 0.44) * ch;
        const px = (w.originX + Math.sin(t * 0.9 + w.progress * 5.5) * w.swayAmp) * cw;
        const fade = Math.sin(w.progress * Math.PI) * 0.085;
        const rad = w.radius * (0.7 + w.progress * 0.9);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, rad);
        grad.addColorStop(0, `rgba(255, 232, 188, ${fade})`);
        grad.addColorStop(1, 'rgba(255, 215, 148, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2) Draw sparkling sunlit pollen motes
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 0.8 + m.phase) * 0.00018;
        m.y += m.vy;
        if (m.y < -0.04) {
          m.y = 1.04;
          m.x = Math.random();
        }
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;

        const px = m.x * cw;
        const py = m.y * ch;
        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.2 + m.phase);
        const a = m.alpha * twinkle;

        const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 3.2);
        g.addColorStop(0, `rgba(255, 245, 214, ${a})`);
        g.addColorStop(0.45, `rgba(255, 206, 120, ${a * 0.45})`);
        g.addColorStop(1, 'rgba(255, 196, 98, 0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(drawParticles);
    }

    requestAnimationFrame(drawParticles);
  }

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL & ANIMATED NUMBER COUNTERS
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.scroll-reveal');
  const counters = document.querySelectorAll('.counter');
  const countedSet = new WeakSet();

  function animateCounter(el) {
    if (countedSet.has(el)) return;
    countedSet.add(el);
    const target = parseInt(el.dataset.target || '0', 10);
    const duration = 1500;
    const t0 = performance.now();

    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          entry.target.querySelectorAll('.counter').forEach(animateCounter);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
    counters.forEach((c) => { c.textContent = c.dataset.target; });
  }

  /* ------------------------------------------------------------------------
     8. REGISTRATION FORM -> DIGITAL HERBAL INVITATION PASS
     ------------------------------------------------------------------------ */
  const form = document.getElementById('workshopForm');
  const ticketPass = document.getElementById('ticketPass');
  const ticketResetBtn = document.getElementById('ticketResetBtn');

  if (form && ticketPass) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim() || 'Khách mời Sống Xanh';
      const groupEl = form.querySelector('input[name="guestGroup"]:checked');
      const sessionEl = form.querySelector('input[name="guestSession"]:checked');
      const group = groupEl ? groupEl.value : 'Sinh viên';
      const session = sessionEl ? sessionEl.value : 'Đợt 1 — Tháng 02/2027';
      const randCode = 'CCHL-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('ticketGuestName').textContent = name;
      document.getElementById('ticketGuestGroup').textContent = group;
      document.getElementById('ticketGuestSession').textContent = `${session} (120 phút)`;
      document.getElementById('ticketCode').textContent = `#${randCode}`;

      form.hidden = true;
      ticketPass.hidden = false;
    });
  }

  if (ticketResetBtn && form && ticketPass) {
    ticketResetBtn.addEventListener('click', () => {
      form.reset();
      ticketPass.hidden = true;
      form.hidden = false;
    });
  }
});
