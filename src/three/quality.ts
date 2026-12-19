import { media } from '@/motion/config';

export const levels = {
  high: { dpr: 2, particles: 115000, post: true },
  medium: { dpr: 1.5, particles: 82000, post: false },
  tablet: { dpr: 1.5, particles: 46000, post: false },
  low: { dpr: 1, particles: 23000, post: false },
};
export type Level = keyof typeof levels;
export type Quality = Level | 'none';

let quality: Promise<Quality> | undefined;
async function assess(): Promise<Quality> {
  const connection = (navigator as Navigator & {connection?: {saveData:boolean}}).connection;
  if (connection?.saveData || !window.WebGL2RenderingContext) return 'none';
  const gl = document.createElement('canvas').getContext('webgl2', {failIfMajorPerformanceCaveat: true});
  if (!gl) return 'none';
  try {
    const extension = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = gl.getParameter(extension?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
    if (/swiftshader|llvmpipe|software|microsoft basic/i.test(renderer)) return 'none';
    const { getGPUTier } = await import('detect-gpu');
    const { tier, isMobile } = await getGPUTier({
      glContext: gl,
      override: {
        async loadBenchmarks(file: string) {
          // Bundle only the matching device table, and never contact a CDN.
          const table = await import(`detect-gpu/dist/benchmarks/${file}`);
          return table.default.slice(1);
        }
      }
    });
    if (!tier) return 'none';
    if (tier === 1) return 'none';
    if (isMobile || !matchMedia(media.fine).matches || matchMedia(media.mobile).matches) {
      return window.innerWidth >= 768 ? 'tablet' : 'low';
    }
    return tier > 2 && gl.getExtension('EXT_color_buffer_float') ? 'high' : 'medium';
  } finally {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}
export function detectQuality() {
  return quality ??= assess().catch(() => 'none');
}
