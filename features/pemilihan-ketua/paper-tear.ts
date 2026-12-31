/**
 * Lembar kalender yang disobek, sebagai kertas tiga dimensi (WebGL).
 *
 * Isi lembarnya digambar ulang dari DOM ke tekstur, lalu dilengkungkan: sudutnya terangkat
 * dan menggulung mengikuti guliran, sobek dari kanan di garis perforasi, dan begitu lepas
 * jatuh sendiri. DOM-nya tetap ada untuk pembaca layar dan hanya disembunyikan selama
 * lembarnya bergerak. Hanya menggambar saat ada yang berubah.
 */

/** Letak perforasi, bagian dari tinggi lembar; sama dengan di scripts/kalender-pemilu.py. */
const PERFORATION = 0.045;
const COLS = 40;
const ROWS = 60;
/** Lama jatuh dan kembalinya, dalam detik. */
const FALL = 1.15;
const RETURN = 0.45;
/** Lama kelima goresan turus ditulis; sama dengan jeda dan lamanya di .goresan (globals.css). */
const WRITE = 1.65;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const ramp = (from: number, to: number, v: number) => ease(clamp((v - from) / (to - from)));

const VERTEX = `#version 300 es
precision highp float;
in vec2 at;
uniform vec2 size, origin, view;
uniform float fold, radius, wrap, wave, torn, fall, shade;
uniform vec2 axis;
uniform mat3 tilt;
uniform vec3 shift;
out vec2 uv;
out vec3 normal;
out float height;
out vec2 screen;

vec3 bend(vec2 p) {
  // Menggulung di tabung yang makin besar ke kiri, jadi garis lengkungnya tidak lurus.
  vec2 side = vec2(-axis.y, axis.x), q = p - size;
  float u = dot(q, axis) + fold, v = dot(q, side), z = 0.0;
  if (u > 0.0) {
    float r = radius * (1.0 + 0.32 * v / size.y), a = u / r, along;
    if (a < wrap) { along = r * sin(a); z = r * (1.0 - cos(a)); }
    else { float e = u - r * wrap; along = r * sin(wrap) + e * cos(wrap); z = r * (1.0 - cos(wrap)) + e * sin(wrap); }
    q = side * v + axis * (along - fold);
  }
  vec3 o = vec3(q + size, z);
  o.z += wave * size.y * (sin(p.x / size.x * 4.6 + p.y / size.y * 3.1) + 0.6 * sin(p.x / size.x * 2.0 - p.y / size.y * 7.0 + 1.3)) * smoothstep(0.0, 0.35, p.y / size.y + fall);

  // Robek dari kanan: yang sudah lepas berputar di ujung sobekannya.
  vec2 tip = vec2(size.x * (1.0 - torn), 0.0);
  float free = smoothstep(0.0, 0.9, max(0.0, (p.x - tip.x) / size.x) + 0.6 * torn * p.y / size.y + fall);
  float turn = 0.12 * torn * free;
  vec2 d = o.xy - tip;
  o.xy = tip + vec2(d.x * cos(turn) - d.y * sin(turn), d.x * sin(turn) + d.y * cos(turn));
  o.z += free * torn * size.y * 0.05 * (1.0 - 0.5 * p.y / size.y);

  vec3 middle = vec3(size * 0.5, 0.0);
  return tilt * (o - middle) + middle + shift;
}

void main() {
  vec2 p = at * size;
  vec3 o = bend(p);
  normal = cross(bend(p + vec2(1.0, 0.0)) - o, bend(p + vec2(0.0, 1.0)) - o);
  uv = at;
  height = o.z / size.y;
  if (shade > 0.0) o.xy += vec2(0.34, 0.62) * o.z;
  vec2 c = view * 0.5, s = origin + o.xy;
  s = c + (s - c) * (3.2 * size.y / (3.2 * size.y - o.z));
  screen = s / view;
  gl_Position = vec4(screen.x * 2.0 - 1.0, 1.0 - screen.y * 2.0, -clamp(o.z / (3.0 * size.y), -0.9, 0.9), 1.0);
}`;

const SOFT = `
uniform sampler2D dark;
float soft(vec2 at, float r, float ratio) {
  float sum = 0.0, all = 0.0;
  for (int i = 0; i < 28; i++) {
    float k = sqrt((float(i) + 0.5) / 28.0), a = float(i) * 2.39996, w = 1.0 - 0.6 * k;
    sum += w * texture(dark, at + vec2(cos(a), sin(a) * ratio) * k * r).r;
    all += w;
  }
  return sum / all;
}`;

const PAPER = `#version 300 es
precision highp float;
in vec2 uv;
in vec3 normal;
in float height;
in vec2 screen;
uniform sampler2D face, back;
uniform float shade, torn, ratio, blur;
uniform vec3 fibre;
out vec4 color;
${SOFT}
void main() {
  vec4 front = texture(face, uv);
  if (front.a < 0.03) discard;
  if (shade > 0.0) { color = vec4(smoothstep(0.004, 0.05, height) * front.a); return; }
  bool up = gl_FrontFacing;
  vec3 paper = up ? front.rgb / front.a : texture(back, uv).rgb;
  // Serat putih hanya di bagian yang sudah robek.
  float ragged = texture(back, uv).a;
  paper = mix(paper, fibre, (1.0 - ragged) * smoothstep(1.0 - torn, 1.04 - torn, uv.x));
  vec3 n = normalize(normal) * (up ? 1.0 : -1.0);
  vec3 light = normalize(vec3(-0.42, -0.62, 0.95));
  // Rata menghadap depan sama terangnya dengan DOM, supaya pergantiannya tidak terlihat.
  float lit = 1.0 + 0.62 * (dot(n, light) - light.z);
  if (!up) lit = 0.36 + 0.6 * lit;
  lit = clamp(lit, 0.5, 1.05);
  float shadow = up ? soft(vec2(screen.x, 1.0 - screen.y), blur, ratio) * (1.0 - smoothstep(0.0, 0.12, height)) : 0.0;
  paper *= pow(vec3(lit), vec3(1.0, 1.03, 1.1)) * (1.0 - 0.42 * shadow);
  color = vec4(paper * front.a, front.a);
}`;

const FULL = `#version 300 es
in vec2 at;
out vec2 uv;
void main() { uv = at; gl_Position = vec4(at * 2.0 - 1.0, 0.0, 1.0); }`;

const SHADOW = `#version 300 es
precision highp float;
in vec2 uv;
uniform float ratio, blur;
out vec4 color;
${SOFT}
void main() { color = vec4(0.0, 0.0, 0.0, 0.4 * soft(uv, blur, ratio)); }`;

type Sheet = {
  item: HTMLElement;
  page: HTMLElement;
  stub: HTMLCanvasElement;
  range: [number, number];
  /** Sobekan 0..1 yang mengejar guliran, lalu jatuh 0..1 yang berjalan sendiri. */
  tear: number;
  fall: number;
  /** Tulisan tangannya 0..1; lembar tanpa goresan selalu 1. */
  ink: number;
  face?: WebGLTexture;
  back?: WebGLTexture;
};

/** Garis sobek bergerigi halus, dalam piksel dari atas lembar. */
function tornLine(width: number, height: number, seed: number) {
  const noise = (x: number) => {
    const n = (i: number) => {
      const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
      return v - Math.floor(v) - 0.5;
    };
    const i = Math.floor(x);
    return n(i) + (n(i + 1) - n(i)) * ease(x - i);
  };
  return Array.from({ length: Math.ceil(width) + 1 }, (_, x) =>
    height * PERFORATION + (noise(x / 46) * 9 + noise(x / 11 + 50) * 4 + noise(x / 3 + 90) * 2.4) * (width / 340));
}

function trace(ctx: CanvasRenderingContext2D, line: number[], lift: (x: number) => number, edge: number, width: number) {
  ctx.beginPath();
  ctx.moveTo(0, edge);
  line.forEach((y, x) => ctx.lineTo(x, y + lift(x)));
  ctx.lineTo(width, edge);
  ctx.closePath();
}

/** Menggambar tulisan dan gambar sebuah lembar di letak yang sama dengan DOM-nya. */
function printPage(ctx: CanvasRenderingContext2D, page: HTMLElement) {
  const base = page.getBoundingClientRect();
  ctx.imageSmoothingQuality = "high";
  for (const img of page.querySelectorAll("img")) {
    const r = img.getBoundingClientRect();
    const [x, y, right, bottom] = [r.left - base.left, r.top - base.top, r.right - base.left, r.bottom - base.top].map(
      (v) => Math.round(v * devicePixelRatio) / devicePixelRatio,
    );
    ctx.drawImage(img, x, y, right - x, bottom - y);
  }
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  // Gambar di atas angka, seperti di DOM, jadi tulisannya digambar di belakangnya.
  ctx.globalCompositeOperation = "destination-over";
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    if (!parent || !node.data.trim()) continue;
    const css = getComputedStyle(parent);
    ctx.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    ctx.fillStyle = css.color;
    if ("letterSpacing" in ctx) ctx.letterSpacing = css.letterSpacing === "normal" ? "0px" : css.letterSpacing;
    const ascent = Math.round(ctx.measureText("H").fontBoundingBoxAscent);
    for (const { 0: word, index } of node.data.matchAll(/\S+/g)) {
      range.setStart(node, index);
      range.setEnd(node, index + word.length);
      const r = range.getBoundingClientRect();
      ctx.fillText(css.textTransform === "uppercase" ? word.toUpperCase() : word, r.left - base.left, Math.round((r.top - base.top + ascent) * devicePixelRatio) / devicePixelRatio);
    }
  }
  ctx.globalCompositeOperation = "source-over";
}

export function tearCalendar(root: HTMLElement, paperSrc: string) {
  const section = root.closest<HTMLElement>(".tumpuk");
  const air = root.querySelector<HTMLCanvasElement>(".kalender-udara");
  if (
    !section ||
    !air ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !CSS.supports("animation-timeline: view()")
  )
    return;

  const sheets: Sheet[] = [...root.querySelectorAll<HTMLElement>("[data-sobek]")].map((item) => ({
    item,
    page: item.querySelector<HTMLElement>(".kalender-lembar")!,
    stub: item.querySelector("canvas")!,
    range: (item.dataset.sobek ?? "").split(" ").map(Number) as [number, number],
    tear: 0,
    fall: 0,
    ink: item.querySelector(".goresan") ? 0 : 1,
  }));

  const paper = new Image();
  paper.src = paperSrc;
  const gl = air.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
  const kit = gl && buildKit(gl);

  let ready = false;
  let preparing = false;
  let frame = 0;
  let last = 0;
  let near = false;
  let gone = false;
  let width = 0;
  const box = { x: 0, y: 0, w: 0, h: 0, vw: 0, vh: 0 };

  /** Lembarnya digambar ke tekstur sekali per ukuran layar, saat posternya sudah diam. */
  async function prepare() {
    preparing = true;
    try {
      await Promise.all([paper, ...sheets.flatMap((s) => [...s.page.querySelectorAll("img")])].map((img) => img.decode()));
      await document.fonts.ready;
    } catch {
      preparing = false;
      return;
    }
    preparing = false;
    if (gone || !gl || !kit || !air) return;
    // Dibulatkan ke piksel layar seperti yang dilakukan browser, supaya pergantiannya tidak bergeser.
    const snap = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      const [left, top, right, bottom] = [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * devicePixelRatio) / devicePixelRatio);
      return { left, top, width: right - left, height: bottom - top };
    };
    const page = snap(sheets[0].page);
    const view = snap(air);
    Object.assign(box, { x: page.left - view.left, y: page.top - view.top, w: page.width, h: page.height, vw: view.width, vh: view.height });
    const scale = Math.min(devicePixelRatio, 3);
    air.width = Math.round(view.width * scale);
    air.height = Math.round(view.height * scale);
    kit.resize(Math.round(view.width / 3), Math.round(view.height / 3));

    const css = getComputedStyle(root);
    const fibre = css.getPropertyValue("--paper").trim();
    sheets.forEach((sheet, i) => {
      const line = tornLine(box.w, box.h, i + 3);
      const make = (paint: (ctx: CanvasRenderingContext2D) => void, tall = box.h, canvas = document.createElement("canvas")) => {
        canvas.width = Math.round(box.w * scale);
        canvas.height = Math.round(tall * scale);
        const ctx = canvas.getContext("2d")!;
        ctx.scale(scale, scale);
        paint(ctx);
        return canvas;
      };
      const blank = (ctx: CanvasRenderingContext2D) => ctx.drawImage(paper, 0, 0, box.w, box.h);
      const ink = make((ctx) => printPage(ctx, sheet.page));
      const rough = (x: number) => 2.6 + 1.7 * Math.sin(x * 0.9 + i) * Math.sin(x * 0.23);
      const face = make((ctx) => {
        trace(ctx, line, () => 0, box.h + 1, box.w);
        ctx.clip();
        blank(ctx);
        ctx.drawImage(ink, 0, 0, box.w, box.h);
      });
      // Punggungnya kosong dengan tulisan yang tembus samar; alfanya menandai serat sobekan.
      const back = make((ctx) => {
        blank(ctx);
        ctx.globalAlpha = 0.07;
        ctx.drawImage(ink, 0, 0, box.w, box.h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "destination-in";
        trace(ctx, line, rough, box.h + 1, box.w);
        ctx.fill();
      });
      make(
        (ctx) => {
          trace(ctx, line, rough, 0, box.w);
          ctx.fillStyle = fibre;
          ctx.fill();
          trace(ctx, line, () => -0.4, 0, box.w);
          ctx.clip();
          blank(ctx);
        },
        box.h * PERFORATION * 2,
        sheet.stub,
      );
      gl.deleteTexture(sheet.face ?? null);
      gl.deleteTexture(sheet.back ?? null);
      sheet.face = kit.texture(face, true);
      sheet.back = kit.texture(back, false);
    });
    kit.fibre(fibre);
    ready = true;
    wake();
  }

  function tick(now: number) {
    frame = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    const rect = section!.getBoundingClientRect();
    const progress = (-rect.top / (rect.height - innerHeight)) * 100;
    if (!ready) {
      // Diukur hanya saat posternya lurus: setelah masuk, sebelum mundur ditutup poster lain.
      if (kit && !preparing && progress > 2.2 && progress < 71) {
        const { rotate, translate } = getComputedStyle(root);
        if (/[1-9]/.test(`${rotate}${translate}`)) wake();
        else void prepare();
      }
      if (kit) return;
    }
    let busy = false;
    for (const [i, s] of sheets.entries()) {
      // Ditulis begitu lembar di atasnya jatuh, dan diulang kalau lembar itu terpasang lagi.
      const above = sheets[i - 1];
      if (above?.tear < 0.02 && "ditulis" in s.item.dataset && s.tear < 0.02) {
        delete s.item.dataset.ditulis;
        s.ink = 0;
      } else if (s.ink < 1 && (s.ink > 0 || above?.fall > 0.3)) {
        s.item.dataset.ditulis = "";
        s.ink = Math.min(1, s.ink + dt / WRITE);
        if (s.ink < 1) busy = true;
      }
      // Lembarnya baru disobek setelah selesai ditulis, jadi goresannya tidak pernah melompat.
      const target = s.ink < 1 ? 0 : clamp((progress - s.range[0]) / (s.range[1] - s.range[0]));
      const wanted = s.tear > 0.995 ? 1 : 0;
      // Yang sudah jatuh kembali dulu ke tangan, baru sobekannya tertutup lagi.
      if (s.fall === 0 || target >= s.tear) s.tear += (target - s.tear) * (1 - Math.exp(-dt * 10));
      const back = target < 0.97;
      if (back && s.fall > 0) s.fall = Math.max(0, s.fall - dt / RETURN);
      else if (wanted && !back) s.fall = Math.min(1, s.fall + dt / FALL);
      if (Math.abs(target - s.tear) < 0.0006) s.tear = target;
      if (s.tear !== target || (s.fall > 0 && s.fall < 1) || (wanted && !back && s.fall < 1)) busy = true;
      s.page.style.visibility = s.tear > 0 ? "hidden" : "";
      if (!kit) {
        s.page.style.visibility = "";
        // Tanpa WebGL lembarnya turun utuh.
        s.page.style.transformOrigin = "0 0";
        s.page.style.transform = s.tear ? `translateY(${ease(s.tear) * 150}%) rotate(${s.tear * 14}deg)` : "";
      }
    }
    // Setelah lembar pertama jatuh, lembar berikutnya digambar di bawah sisa sobekannya.
    air!.style.zIndex = sheets[0].fall === 1 ? "3" : "";
    if (kit && ready) kit.draw(sheets, box);
    if (busy) wake();
    else last = 0;
  }
  function wake() {
    if (!frame && near && !gone) frame = requestAnimationFrame(tick);
  }

  const seen = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    wake();
  });
  seen.observe(section);
  const resized = new ResizeObserver(() => {
    if (root.offsetWidth === width) return;
    if (width) ready = false;
    width = root.offsetWidth;
    wake();
  });
  resized.observe(root);
  addEventListener("scroll", wake, { passive: true });

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    removeEventListener("scroll", wake);
    seen.disconnect();
    resized.disconnect();
    air.style.zIndex = "";
    for (const { page } of sheets) page.removeAttribute("style");
    kit?.free(sheets);
  };
}

function buildKit(gl: WebGL2RenderingContext) {
  const program = (vertex: string, fragment: string) => {
    const it = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(it, shader);
    }
    gl.bindAttribLocation(it, 0, "at");
    gl.linkProgram(it);
    if (!gl.getProgramParameter(it, gl.LINK_STATUS)) return null;
    const places = new Map<string, WebGLUniformLocation | null>();
    return { it, at: (name: string) => places.get(name) ?? places.set(name, gl.getUniformLocation(it, name)).get(name)! };
  };
  const sheet = program(VERTEX, PAPER);
  const floor = program(FULL, SHADOW);
  if (!sheet || !floor) return null;

  const mesh = (points: number[], order: number[]) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(order), gl.STATIC_DRAW);
    return { vao, count: order.length };
  };
  const points: number[] = [];
  const order: number[] = [];
  for (let y = 0; y <= ROWS; y++)
    for (let x = 0; x <= COLS; x++) {
      points.push(x / COLS, y / ROWS);
      if (x === COLS || y === ROWS) continue;
      const i = y * (COLS + 1) + x;
      order.push(i, i + COLS + 1, i + 1, i + 1, i + COLS + 1, i + COLS + 2);
    }
  const grid = mesh(points, order);
  const quad = mesh([0, 0, 1, 0, 0, 1, 1, 1], [0, 1, 2, 2, 1, 3]);

  const dark = gl.createTexture();
  const target = gl.createFramebuffer();
  let small = [1, 1];
  let fibre = [1, 1, 1];

  const setup = (texture: WebGLTexture, mips: boolean) => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  const place = (s: Sheet, box: { x: number; y: number; w: number; h: number; vw: number; vh: number }) => {
    const curl = ramp(0, 0.72, s.tear);
    const torn = ramp(0.52, 1, s.tear);
    const drop = s.fall;
    const loose = ease(drop);
    const angle = ((44 + 30 * curl) * Math.PI) / 180;
    // Melayang jatuh: makin cepat, sambil berayun dan berputar.
    const sway = Math.sin(drop * Math.PI * 1.5);
    const [rx, ry, rz] = [-0.75 * loose, 0.42 * sway * loose, 0.34 * loose];
    const [sx, cx, sy, cy, sz, cz] = [Math.sin(rx), Math.cos(rx), Math.sin(ry), Math.cos(ry), Math.sin(rz), Math.cos(rz)];
    const f = (name: string, ...v: number[]) =>
      v.length === 1 ? gl.uniform1f(sheet.at(name), v[0]) : v.length === 2 ? gl.uniform2f(sheet.at(name), v[0], v[1]) : gl.uniform3f(sheet.at(name), v[0], v[1], v[2]);
    f("size", box.w, box.h);
    f("origin", box.x, box.y);
    f("view", box.vw, box.vh);
    f("axis", Math.cos(angle), Math.sin(angle));
    f("fold", box.h * 0.56 * curl * (1 - 0.3 * loose));
    f("radius", box.h * (0.075 + 0.085 * curl + 0.16 * loose));
    f("wrap", 2.85 - 0.9 * loose);
    f("wave", 0.011 * curl + 0.012 * loose);
    f("torn", torn);
    f("fall", loose);
    f("shift", -box.w * (0.1 * loose + 0.12 * sway * drop), box.h * (0.12 * drop + 1.5 * drop * drop), box.h * 0.12 * ramp(0, 0.4, drop));
    f("fibre", fibre[0], fibre[1], fibre[2]);
    gl.uniformMatrix3fv(sheet.at("tilt"), false, [
      cy * cz, cy * sz, -sy,
      sx * sy * cz - cx * sz, sx * sy * sz + cx * cz, sx * cy,
      cx * sy * cz + sx * sz, cx * sy * sz - sx * cz, cx * cy,
    ]);
  };

  return {
    resize(w: number, h: number) {
      small = [w, h];
      setup(dark, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dark, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    fibre(color: string) {
      const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d")!;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      fibre = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255);
    },
    texture(source: HTMLCanvasElement, premultiplied: boolean) {
      const it = gl.createTexture();
      setup(it, true);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiplied);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      return it;
    },
    draw(sheets: Sheet[], box: { x: number; y: number; w: number; h: number; vw: number; vh: number }) {
      const canvas = gl.canvas;
      gl.clearColor(0, 0, 0, 0);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      const ratio = box.vw / box.vh;
      const blur = (box.h * 0.06) / box.vw;
      // Dari lembar yang paling bawah.
      for (const s of [...sheets].reverse()) {
        if (!s.face || !s.back || s.tear === 0 || s.fall === 1) continue;
        // Bayangannya: bentuk lembar yang terangkat, digeser menjauhi cahaya lalu dikaburkan.
        gl.useProgram(sheet.it);
        place(s, box);
        gl.uniform1i(sheet.at("face"), 0);
        gl.uniform1i(sheet.at("back"), 1);
        gl.uniform1i(sheet.at("dark"), 2);
        gl.uniform1f(sheet.at("ratio"), ratio);
        gl.uniform1f(sheet.at("blur"), blur);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, s.face);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, s.back);
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target);
        gl.viewport(0, 0, small[0], small[1]);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.disable(gl.DEPTH_TEST);
        gl.blendEquation(gl.MAX);
        gl.uniform1f(sheet.at("shade"), 1);
        gl.bindVertexArray(grid.vao);
        gl.drawElements(gl.TRIANGLES, grid.count, gl.UNSIGNED_SHORT, 0);
        gl.blendEquation(gl.FUNC_ADD);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.bindTexture(gl.TEXTURE_2D, dark);

        gl.useProgram(floor.it);
        gl.uniform1i(floor.at("dark"), 2);
        gl.uniform1f(floor.at("ratio"), ratio);
        gl.uniform1f(floor.at("blur"), blur);
        gl.bindVertexArray(quad.vao);
        gl.drawElements(gl.TRIANGLES, quad.count, gl.UNSIGNED_SHORT, 0);

        gl.useProgram(sheet.it);
        gl.uniform1f(sheet.at("shade"), 0);
        gl.enable(gl.DEPTH_TEST);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.bindVertexArray(grid.vao);
        gl.drawElements(gl.TRIANGLES, grid.count, gl.UNSIGNED_SHORT, 0);
      }
      gl.activeTexture(gl.TEXTURE0);
    },
    free(sheets: Sheet[]) {
      for (const s of sheets) {
        gl.deleteTexture(s.face ?? null);
        gl.deleteTexture(s.back ?? null);
        s.face = s.back = undefined;
      }
    },
  };
}
