// The active pill and the moving drops share one smooth distance field.
export const MAX_DROPS = 32;
const MAX_PILLS = 5;
const MARGIN = 44;

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uRatio;
uniform vec4 uPills[${MAX_PILLS}];
uniform vec4 uHover;
uniform vec4 uDrops[${MAX_DROPS}];
uniform vec2 uTails[${MAX_DROPS}];
uniform vec3 uTints[${MAX_DROPS}];
uniform int uCount;
uniform float uSmooth;
uniform float uHoverAlpha;

out vec4 outColor;

float sdPill(vec2 p, vec4 box) {
  vec2 extent = max(box.zw, vec2(0.0));
  float r = min(extent.x, extent.y);
  vec2 q = abs(p - box.xy) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

vec4 blend(vec4 a, vec4 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  return vec4(mix(b.rgb, a.rgb, h), mix(b.w, a.w, h) - k * h * (1.0 - h));
}

vec4 field(vec2 p) {
  vec4 shape = vec4(0.0, 0.0, 0.0, 1e5);
  for (int i = 0; i < ${MAX_PILLS}; i++) {
    vec4 pill = uPills[i];
    if (pill.z <= 0.0) continue;
    vec2 local = (p - pill.xy) / pill.zw;
    float shade = clamp(0.5 + 0.25 * (local.x + local.y), 0.0, 1.0);
    vec3 ink = mix(vec3(0.36, 0.42, 0.96), vec3(0.31, 0.24, 0.87), shade);
    shape = blend(shape, vec4(ink, sdPill(p, pill)), uSmooth);
  }
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.z <= 0.0) continue;
    float d = sdCapsule(p, drop.xy, drop.xy - uTails[i], drop.z);
    if (d > shape.w + uSmooth) continue;
    shape = blend(shape, vec4(uTints[i], d), uSmooth);
  }
  return shape;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  vec4 shape = field(p);
  float d = shape.w;
  float aa = max(fwidth(d), 0.35);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);

  vec2 grad = vec2(dFdx(d), -dFdy(d));
  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, 1.0);
  float rim = (1.0 - smoothstep(0.0, 1.6, -d)) * max(0.0, -n.y) * 0.3;
  vec3 fill = mix(shape.rgb, vec3(1.0), rim) * (1.0 - 0.06 * max(0.0, n.y) * (1.0 - smoothstep(0.0, 6.0, -d)));

  float glow = (1.0 - smoothstep(-2.0, 11.0, d)) * 0.32;

  float hover = clamp(0.5 - sdPill(p, uHover) / aa, 0.0, 1.0) * uHoverAlpha;

  vec4 color = vec4(vec3(0.39, 0.4, 0.95) * glow, glow);
  color = vec4(vec3(hover), hover) + color * (1.0 - hover);
  color = vec4(fill * body, body) + color * (1.0 - body);
  outColor = color;
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function createRenderer(canvas) {
  const gl = canvas.getContext("webgl2", {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false,
  });
  if (!gl) return null;

  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = compile(gl, type, source);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const names = ["uSize", "uRatio", "uPills", "uHover", "uHoverAlpha", "uDrops", "uTails", "uTints", "uCount", "uSmooth"];
  const u = Object.fromEntries(names.map(name => [name, gl.getUniformLocation(program, name)]));
  const pillData = new Float32Array(MAX_PILLS * 4);
  const dropData = new Float32Array(MAX_DROPS * 4);
  const tailData = new Float32Array(MAX_DROPS * 2);
  const tintData = new Float32Array(MAX_DROPS * 3);

  function resize(width, height) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = width + MARGIN * 2;
    const h = height + MARGIN * 2;
    Object.assign(canvas.style, {
      left: `-${MARGIN}px`, top: `-${MARGIN}px`, width: `${w}px`, height: `${h}px`,
    });
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uSize, w, h);
    gl.uniform1f(u.uRatio, ratio);
    gl.uniform1f(u.uSmooth, height * 0.4);
  }

  function draw(boxes, drops, hover, height) {
    pillData.fill(0);
    boxes.forEach(({ x, y, w, h }, i) => {
      pillData.set([x + w / 2 + MARGIN, y + h / 2 + MARGIN, w / 2, h / 2], i * 4);
    });

    let count = 0;
    for (const drop of drops) {
      if (drop.state === "waiting") continue;
      const radius = 0.26 * height * drop.size * Math.min(drop.emerged, 1 - drop.absorbed);
      if (radius <= 0.05) continue;
      const speed = Math.hypot(drop.vx, drop.vy);
      const tail = Math.min(0.018, radius * 1.1 / Math.max(speed, 0.01));
      dropData.set([drop.x + MARGIN, drop.y + MARGIN, radius, 0], count * 4);
      tailData.set([drop.vx * tail, drop.vy * tail], count * 2);
      tintData.set(drop.tint, count * 3);
      count++;
    }

    gl.uniform4fv(u.uPills, pillData);
    gl.uniform4f(u.uHover, hover.x + MARGIN, hover.y + MARGIN, hover.w / 2, hover.h / 2);
    gl.uniform1f(u.uHoverAlpha, hover.alpha * 0.07);
    gl.uniform4fv(u.uDrops, dropData);
    gl.uniform2fv(u.uTails, tailData);
    gl.uniform3fv(u.uTints, tintData);
    gl.uniform1i(u.uCount, count);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function dispose() {
    gl.useProgram(null);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  }

  return { resize, draw, dispose };
}
