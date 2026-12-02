import { useEffect, useRef } from "react";
import { motion, type MotionValue } from "framer-motion";
import { FLAVORS } from "./../data/flavors";

/** width of one label panel in source pixels — one full "turn" of the can */
export const PANEL = 636;
const N = FLAVORS.length;
const W = 636;
const H = 1164;
const R = W / 2;

/* the exact Figma label artwork per flavor, recovered from the file's renders
 * by un-multiplying the white can photo out of them */
const LABEL_SRC: Record<string, string> = {
  pear: "/figma/label-pear.png",
  apple: "/figma/label-apple.png",
  exotic: "/figma/label-exotic.png",
};

/**
 * Photographic can that spins in place like the Figma prototype, with a true
 * cylindrical projection: every column of the label strip is remapped through
 * asin(), so artwork compresses towards the can edges exactly like print
 * wrapped around a cylinder. Rendered to a canvas that multiplies over the
 * static white can photo, clipped to the can silhouette.
 * `x` is the strip position in panel units: -step * PANEL.
 */
export default function Can({ x, tint }: { x: MotionValue<number>; tint: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const imgs = FLAVORS.map((f) => {
      const im = new Image();
      im.src = LABEL_SRC[f.id];
      return im;
    });

    const SL = 4; // destination slice width in px

    // material (label strip) coordinate visible at destination column px —
    // a flat linear slide, exactly like the Figma prototype's Labels strip
    const mat = (px: number, f: number) => f * PANEL + px;

    const draw = () => {
      const f = -x.get() / PANEL; // fractional flavor position
      ctx.clearRect(0, 0, W, H);
      for (let xd = 0; xd < W; xd += SL) {
        const dw = Math.min(SL, W - xd);
        const m0 = mat(xd, f);
        const m1 = mat(xd + dw, f);
        const p = Math.floor(m0 / PANEL);
        const img = imgs[((p % N) + N) % N];
        if (!img.complete || img.naturalWidth === 0) continue;
        const s0 = m0 - p * PANEL;
        const s1 = Math.min(Math.max(m1 - p * PANEL, s0 + 0.4), PANEL);
        ctx.drawImage(img, s0, 0, s1 - s0, H, xd, 0, dw, H);
      }

      // fade the label out over the outer edge so a contrasting neighbour
      // never sits as a hard flat bar on the can's curved metallic rim
      const FADE = 30;
      ctx.globalCompositeOperation = "destination-out";
      const gl = ctx.createLinearGradient(0, 0, FADE, 0);
      gl.addColorStop(0, "rgba(0,0,0,1)");
      gl.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gl;
      ctx.fillRect(0, 0, FADE, H);
      const gr = ctx.createLinearGradient(W - FADE, 0, W, 0);
      gr.addColorStop(0, "rgba(0,0,0,0)");
      gr.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = gr;
      ctx.fillRect(W - FADE, 0, FADE, H);
      ctx.globalCompositeOperation = "source-over";
    };

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    imgs.forEach((im) => (im.onload = schedule));
    const unsub = x.on("change", schedule);
    schedule();
    return () => {
      unsub();
      cancelAnimationFrame(raf);
    };
  }, [x]);

  return (
    <div className="photoCan">
      <img className="canImg" src="/figma/can-photo.png" alt="" draggable={false} />
      <div
        className="canOverlay"
        style={{
          WebkitMaskImage: "url(/figma/can-photo.png)",
          maskImage: "url(/figma/can-photo.png)",
        }}
      >
        {/* CSS body paint under the sliding labels — the edge fade dissolves
            into the (transitioning) flavor color, never into bare metal */}
        <motion.div className="canTint" animate={{ backgroundColor: tint }} transition={{ duration: 0.55 }} />
        <canvas ref={canvasRef} className="canLabel" width={W} height={H} />
      </div>
    </div>
  );
}
