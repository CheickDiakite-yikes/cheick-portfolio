import { useEffect, useRef } from "react";
import vertex from "./breeze.vert?raw";
import fragment from "./breeze.frag?raw";

// A 120 × 159 grid follows the proportions of the crest. The vertex shader derives
// positions from these indices, so only time changes between frames.
function makeGrid() {
  const indices = new Uint16Array(120 * 159 * 6);
  for (let y = 0; y < 159; y++) {
    for (let x = 0; x < 120; x++) {
      const i = y * 121 + x;
      indices.set([i, i + 1, i + 121, i + 1, i + 122, i + 121], (y * 120 + x) * 6);
    }
  }
  return indices;
}

async function loadImage(path: string) {
  const image = new Image();
  image.src = path;
  await image.decode();
  return image;
}

function illuminate(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, images: HTMLImageElement[]) {
  const page = canvas.parentElement!;
  const menu = page.querySelector("dialog")!;
  const crest = page.querySelector(".crest");
  const program = gl.createProgram()!;
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(message ?? "Could not link the textile shaders");
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  const grid = makeGrid();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, grid, gl.STATIC_DRAW);
  const textures = images.map(image => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    return texture;
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const time = uniform("time");
  const embroidery = uniform("embroidery");
  gl.uniform1i(uniform("cover"), crest ? 1 : 0);

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const { width, height } = bounds;
    if (!width || !height) return;
    const scale = Math.min(devicePixelRatio, 2, Math.sqrt(2_200_000 / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniform("aspect"), width / height);
    if (crest) {
      const box = crest.getBoundingClientRect();
      gl.uniform4f(uniform("crestRect"), (box.x - bounds.x) / width, (box.y - bounds.y) / height,
        box.width / width, box.height / height);
    }
    draw();
  }

  let frame = 0;
  let elapsed = 0;
  let last = 0;
  const interval = 1000 / (crest ? 30 : 20);
  function draw() {
    gl.uniform1f(time, elapsed / 1000);
    textures.forEach((texture, pass) => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(embroidery, pass);
      gl.drawElements(gl.TRIANGLES, grid.length, gl.UNSIGNED_SHORT, 0);
    });
    if (!canvas.hasAttribute("data-ready")) canvas.dataset.ready = "";
  }
  function tick(now: number) {
    const delta = now - last;
    if (delta >= interval - 1) {
      elapsed += Math.min(delta, 100);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function play() {
    cancelAnimationFrame(frame);
    if (document.hidden || menu.open) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  const layout = new ResizeObserver(resize);
  layout.observe(canvas);
  if (crest) layout.observe(crest);
  const visibility = new MutationObserver(play);
  visibility.observe(menu, { attributes: true, attributeFilter: ["open"] });
  document.addEventListener("visibilitychange", play);
  play();
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", play);
    visibility.disconnect();
    layout.disconnect();
    delete canvas.dataset.ready;
    textures.forEach(texture => gl.deleteTexture(texture));
    gl.deleteBuffer(buffer);
    gl.useProgram(null);
    gl.deleteProgram(program);
  };
}

export function Breeze({ home }: { home: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let version = 0;
    function stop() {
      version++;
      dispose?.();
      dispose = undefined;
    }
    async function start() {
      stop();
      if (reduced.matches) return;
      const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, powerPreference: "low-power" });
      if (!gl) return;
      const current = version;
      const sources = ["/folio/velvet.webp"];
      if (home) sources.push("/folio/crest.webp");
      try {
        const images = await Promise.all(sources.map(loadImage));
        if (current === version && !gl.isContextLost()) dispose = illuminate(canvas, gl, images);
      } catch (error) {
        console.warn("Using the static cover", error);
      }
    }
    function lost(event: Event) {
      event.preventDefault();
      stop();
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", start);
    reduced.addEventListener("change", start);
    start();
    return () => {
      stop();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", start);
      reduced.removeEventListener("change", start);
    };
  }, [home]);

  return <canvas aria-hidden="true" ref={ref} className="breeze" />;
}
