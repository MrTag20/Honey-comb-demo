/**
 * Pollen in the air: a few hundred soft motes drifting upward, drawn
 * with a tiny WebGL program (no library). Near motes are bigger and move
 * faster than far ones, they lean with the pointer, and `gust` sends
 * them all streaming upward for a moment when the honey changes.
 *
 * `state` is read every frame, so the caller just changes its fields.
 */
export type PollenState = { gust: number; color: [number, number, number]; px: number; py: number };

const VERT = `
attribute vec4 aSeed;            // x, y, depth (0 far – 1 near), phase
uniform float uTime, uRise, uSize, uAspect;
uniform vec2 uPointer;
varying float vAlpha;
void main() {
  float depth = aSeed.z;
  float x = aSeed.x * 1.15 + sin(uTime * 0.35 + aSeed.w * 6.283) * 0.045 - uPointer.x * 0.07 * depth;
  float y = mod(aSeed.y + uRise * (0.35 + depth * 0.9) + 1.0, 2.0) - 1.0 + uPointer.y * 0.04 * depth;
  float twinkle = 0.65 + 0.35 * sin(uTime * (1.2 + aSeed.w * 2.0) + aSeed.w * 40.0);
  gl_Position = vec4(x, y, 0.0, 1.0);
  gl_PointSize = uSize * (0.35 + depth * depth * 2.4) * twinkle;
  // fade near the top and bottom so motes do not pop in and out
  vAlpha = (0.2 + 0.8 * depth) * twinkle * smoothstep(1.0, 0.75, abs(y));
}`;
const FRAG = `
precision mediump float;
uniform vec3 uColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  // premultiplied, and a little brighter than its own alpha: a mote glows rather than sits on the sky
  float k = a * a * vAlpha;
  gl_FragColor = vec4(uColor * k * 1.35, k * 0.75);
}`;

export function startPollen(canvas: HTMLCanvasElement, state: PollenState, count: number): () => void {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return () => {};
  const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};
  gl.useProgram(prog);

  // a fixed pseudo-random scatter, so the motes are in the same places every visit
  const seeds = new Float32Array(count * 4);
  let r = 7;
  const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
  for (let i = 0; i < count; i++) { seeds[i * 4] = rnd() * 2 - 1; seeds[i * 4 + 1] = rnd() * 2 - 1; seeds[i * 4 + 2] = Math.pow(rnd(), 1.8); seeds[i * 4 + 3] = rnd(); }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aSeed");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const uTime = U("uTime"), uRise = U("uRise"), uSize = U("uSize"), uPointer = U("uPointer"), uColor = U("uColor");
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let raf = 0, last = performance.now(), rise = 0, seen = true;
  const col = [...state.color];
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.02 });
  io.observe(canvas);
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!seen) return;
    rise += dt * (0.035 + state.gust * 1.1);
    state.gust *= Math.pow(0.04, dt); // a gust dies away in about a second
    for (let i = 0; i < 3; i++) col[i] += (state.color[i] - col[i]) * Math.min(1, dt * 2.5);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, now / 1000);
    gl.uniform1f(uRise, rise);
    gl.uniform1f(uSize, (canvas.height / 900) * 15);
    gl.uniform2f(uPointer, state.px, state.py);
    gl.uniform3f(uColor, col[0], col[1], col[2]);
    gl.drawArrays(gl.POINTS, 0, count);
  };
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
}
