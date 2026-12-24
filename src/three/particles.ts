import { timing } from '@/motion/config';
import { fragment, vertex } from './field';

function link(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return program;
}

// All poses share a vertex index. Only the scalar uniforms change per frame.
export function mountField(canvas: HTMLCanvasElement, region: HTMLElement) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const program = link(gl);
  if (!program) return;
  let frame = 0;
  let release: (() => void) | undefined;
  const ready = () => {
    if (gl.isContextLost()) return;
    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      frame = requestAnimationFrame(ready);
      return;
    }
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) release = render(gl, program, canvas, region);
  };
  ready();
  return () => {
    cancelAnimationFrame(frame);
    release?.();
    gl.deleteProgram(program);
  };
}

function render(gl: WebGL2RenderingContext, program: WebGLProgram, canvas: HTMLCanvasElement, region: HTMLElement) {
  const mobile = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  const count = mobile ? 26000 : 92000;
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const pointer = uniform('pointer');
  const step = uniform('stepIndex');
  const phase = uniform('phase');
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.uniform1f(uniform('pointCount'), count);
  gl.uniform1f(uniform('samples'), Math.round(Math.sqrt(count) * 2.25));
  gl.uniform1f(uniform('gain'), mobile ? 1.32 : 1.04);
  gl.uniform1f(uniform('force'), .55);

  let visible = false;
  let frame = 0;
  let progress = 0;
  let position = 0;
  let focus: number | null = null;
  let x = 2, y = 2, targetX = 2, targetY = 2;
  const size = uniform('size');
  function draw() {
    frame = 0;
    if (!visible || document.hidden || gl.isContextLost()) return;
    const goal = focus ?? progress;
    const rest = Math.abs(goal - position) + Math.abs(targetX - x) + Math.abs(targetY - y) < .001;
    position = rest ? goal : position + (goal - position) * .12;
    x = rest ? targetX : x + (targetX - x) * .14;
    y = rest ? targetY : y + (targetY - y) * .14;
    gl.uniform2f(pointer, x, y);
    gl.uniform1f(step, position);
    gl.uniform1f(phase, position * 2.1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
    if (!canvas.dataset.ready) canvas.dataset.ready = 'true';
    if (!rest) wake();
  }
  function wake() {
    if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  function measure() {
    const pixels = Math.min(1440, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, mobile ? 1.25 : 2)));
    canvas.width = canvas.height = pixels;
    gl.viewport(0, 0, pixels, pixels);
    gl.uniform1f(size, pixels / (mobile ? 448 : 675));
    wake();
  }
  function scroll() {
    if (!visible) return;
    const box = canvas.getBoundingClientRect();
    const amount = Math.min(1, Math.max(0, Math.min(scrollY, Math.min(136, innerHeight * .18) - box.top) / (box.height * .64)));
    const value = amount * 3;
    progress = Math.floor(value) + Math.min(1, Math.max(0, (value % 1 - .2) / .6));
    wake();
  }
  const interactive = matchMedia(timing.pointer);
  function move(event: PointerEvent) {
    if (!visible || !interactive.matches || event.pointerType !== 'mouse') return;
    const box = canvas.getBoundingClientRect();
    targetX = (event.clientX - box.left) / box.width * 2 - 1;
    targetY = 1 - (event.clientY - box.top) / box.height * 2;
    wake();
  }
  function reset() { targetX = targetY = 2; wake(); }
  function resetPointer() {
    reset();
    delete region.dataset.pose;
  }
  interactive.addEventListener('change', resetPointer);
  function lost() { delete canvas.dataset.ready; }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scroll();
  });
  intersection.observe(canvas);
  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  const setPose = () => {
    focus = region.dataset.pose ? Number(region.dataset.pose) : null;
    wake();
  };
  const pose = new MutationObserver(setPose);
  pose.observe(region, { attributes: true, attributeFilter: ['data-pose'] });
  setPose();
  measure();
  canvas.addEventListener('webglcontextlost', lost);
  region.addEventListener('pointermove', move);
  region.addEventListener('pointerleave', reset);
  window.addEventListener('scroll', scroll, { passive: true });
  document.addEventListener('visibilitychange', wake);
  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    interactive.removeEventListener('change', resetPointer);
    pose.disconnect();
    intersection.disconnect();
    resize.disconnect();
    window.removeEventListener('scroll', scroll);
    region.removeEventListener('pointermove', move);
    region.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('webglcontextlost', lost);
    document.removeEventListener('visibilitychange', wake);
    lost();
  };
}
