/**
 * Muchen AI V4 — Adaptive Hero Fluted Optical Glass Shader
 * Supports 4 distinct visual atmospheres:
 *   openai    — Bright pearlescent white/silver silk light
 *   anthropic — Warm sunlit ivory & subtle architectural shadow
 *   appen     — Authoritative deep enterprise navy & cobalt optical beam
 *   applepro  — Velvety soft graphite dark & titanium specular glow
 */

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_bgCol;
uniform vec3 u_deepCol;
uniform vec3 u_midCol;
uniform vec3 u_hiCol;
uniform float u_lightMode;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);

  vec2 m = (u_mouse - 0.5) * 0.055;
  vec2 p = vec2((uv.x - 0.68) * aspect, uv.y - 0.52) - m;

  float ribFreq = mix(28.0, 22.0, u_lightMode);
  float ribPhase = (uv.x - 0.56 - m.x * 0.5) * ribFreq;
  float ribCell = fract(ribPhase);
  float ribNormal = sin(ribCell * 3.14159265 * 2.0);
  float ribEdge = pow(abs(sin(ribCell * 3.14159265)), 12.0);

  float prismX = smoothstep(0.28, 0.52, uv.x) * (1.0 - smoothstep(0.92, 1.08, uv.x));
  float prismY = smoothstep(0.04, 0.24, uv.y) * (1.0 - smoothstep(0.84, 1.0, uv.y));
  float prismMask = prismX * prismY;

  vec2 rp = p;
  rp.x += ribNormal * 0.042 * prismMask;
  rp.y += cos(ribPhase * 0.5 + u_time * 0.22) * 0.012 * prismMask;

  float drift = sin(u_time * 0.30) * 0.09 + cos(u_time * 0.17) * 0.04;
  float beamAxis = rp.y * 0.90 - rp.x * 0.32 + drift;

  float coreBeam = exp(-abs(beamAxis) * 11.5);
  float warmGlow = exp(-abs(beamAxis + 0.05) * 3.6);
  float deepWash = exp(-length(vec2(rp.x * 0.82, rp.y * 1.12 - drift * 0.35)) * 1.9);

  float caustic = pow(max(0.0, 0.5 + 0.5 * sin(ribPhase * 3.14159265 + beamAxis * 8.0 + u_time * 0.35)), 3.2);
  float ribSpec = pow(max(0.0, ribNormal), 5.0) * (0.28 + 0.72 * coreBeam);

  float leftClear = smoothstep(0.16, 0.56, uv.x);
  vec3 col;

  if (u_lightMode > 0.5) {
    // Bright sunlit architectural glass on clean light canvas
    col = u_bgCol;
    float shade = deepWash * (0.35 + 0.65 * prismMask) * leftClear;
    float ribbon = warmGlow * (0.28 + 0.72 * prismMask) * (0.5 + 0.5 * caustic) * leftClear;
    float spec = (coreBeam * ribSpec * 0.65 + ribEdge * 0.28) * prismMask * leftClear;
    col = mix(col, u_deepCol, shade * 0.42);
    col = mix(col, u_midCol, ribbon * 0.52);
    col = mix(col, u_hiCol, clamp(spec * 0.72, 0.0, 0.85));
  } else {
    // Dark cinema optical prism
    col = u_bgCol;
    col += u_deepCol * deepWash * 0.52 * (0.35 + 0.65 * prismMask);
    col += u_midCol * warmGlow * (0.22 + 0.56 * prismMask) * (0.55 + 0.45 * caustic);
    col += u_hiCol * coreBeam * (0.16 + 0.62 * prismMask) * (0.45 + 0.55 * ribSpec);
    col += mix(u_midCol, u_hiCol, 0.6) * ribEdge * prismMask * (0.07 + 0.24 * warmGlow);
    col = mix(u_bgCol, col, 0.08 + 0.92 * leftClear);
    col = col / (col + vec3(0.84));
  }

  float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.012;
  col = clamp(col + grain, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

const THEME_PALETTES = {
  openai: {
    light: 1.0,
    bg: [0.976, 0.980, 0.988],
    deep: [0.855, 0.882, 0.935],
    mid: [0.765, 0.825, 0.945],
    hi: [1.0, 1.0, 1.0]
  },
  anthropic: {
    light: 1.0,
    bg: [0.976, 0.969, 0.949],
    deep: [0.902, 0.863, 0.808],
    mid: [0.845, 0.690, 0.605],
    hi: [1.0, 0.992, 0.976]
  },
  appen: {
    light: 0.0,
    bg: [0.027, 0.063, 0.133],
    deep: [0.065, 0.185, 0.440],
    mid: [0.220, 0.510, 0.965],
    hi: [0.880, 0.945, 1.000]
  },
  applepro: {
    light: 0.0,
    bg: [0.039, 0.043, 0.063],
    deep: [0.145, 0.175, 0.265],
    mid: [0.540, 0.625, 0.785],
    hi: [0.950, 0.970, 1.000]
  }
};

export function initHeroOptics(canvas, initialTheme = 'openai') {
  if (!canvas) return { pause() {}, resume() {}, setTheme() {} };

  let currentPal = THEME_PALETTES[initialTheme] || THEME_PALETTES.openai;

  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) {
    renderFallback2D(canvas, currentPal);
    return {
      pause() {},
      resume() {},
      setTheme(name) {
        currentPal = THEME_PALETTES[name] || THEME_PALETTES.openai;
        renderFallback2D(canvas, currentPal);
      }
    };
  }

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) {
    renderFallback2D(canvas, currentPal);
    return { pause() {}, resume() {}, setTheme() {} };
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    renderFallback2D(canvas, currentPal);
    return { pause() {}, resume() {}, setTheme() {} };
  }

  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const locPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(locPos);
  gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uBg = gl.getUniformLocation(prog, 'u_bgCol');
  const uDeep = gl.getUniformLocation(prog, 'u_deepCol');
  const uMid = gl.getUniformLocation(prog, 'u_midCol');
  const uHi = gl.getUniformLocation(prog, 'u_hiCol');
  const uLight = gl.getUniformLocation(prog, 'u_lightMode');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let running = true;
  let visible = true;
  let rafId = 0;
  const start = performance.now();
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function drawFrame(now) {
    resize();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    const t = reduced ? 1.8 : (now - start) * 0.001;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform3fv(uBg, currentPal.bg);
    gl.uniform3fv(uDeep, currentPal.deep);
    gl.uniform3fv(uMid, currentPal.mid);
    gl.uniform3fv(uHi, currentPal.hi);
    gl.uniform1f(uLight, currentPal.light);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function render(now) {
    if (!running || !visible) return;
    drawFrame(now);
    if (!reduced) {
      rafId = requestAnimationFrame(render);
    }
  }

  window.addEventListener('pointermove', (e) => {
    mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
    mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  window.addEventListener('resize', () => {
    resize();
    if (reduced) drawFrame(performance.now());
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible && running) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(rafId);
    }
  }, { threshold: 0.02 });
  io.observe(canvas);

  resize();
  rafId = requestAnimationFrame(render);

  return {
    setTheme(name) {
      currentPal = THEME_PALETTES[name] || THEME_PALETTES.openai;
      if (visible) drawFrame(performance.now());
    },
    pause() {
      running = false;
      cancelAnimationFrame(rafId);
    },
    resume() {
      running = true;
      if (visible) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    }
  };
}

function renderFallback2D(canvas, pal) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = (canvas.width = Math.max(1, canvas.clientWidth));
  const h = (canvas.height = Math.max(1, canvas.clientHeight));
  const rgb = (arr) => `rgb(${Math.round(arr[0]*255)},${Math.round(arr[1]*255)},${Math.round(arr[2]*255)})`;
  ctx.fillStyle = rgb(pal.bg);
  ctx.fillRect(0, 0, w, h);
}
