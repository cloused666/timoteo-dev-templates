import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";
import Can, { PANEL } from "./components/Can";
import { FLAVORS, type Flavor, type FruitSprite } from "./data/flavors";

const N = FLAVORS.length;
// mesma animação, mais lenta e fluida — calibrada no vídeo do protótipo
const SPRING = { type: "spring", duration: 1.2, bounce: 0.24 } as const;

/* ---------------------------------- nav ---------------------------------- */

function Navbar({ flavor }: { flavor: Flavor }) {
  const links = ["Shop", "About", "Careers", "Partnership", "Contact"];
  return (
    <nav className="nav">
      <motion.span className="logo" animate={{ color: flavor.logo }} transition={{ duration: 0.9 }}>
        Fruity
      </motion.span>
      <div className="links">
        {links.map((l) => (
          <a key={l} href="#" onClick={(e) => e.preventDefault()}>
            {l}
          </a>
        ))}
      </div>
      <div className="links aux">
        <a href="#" onClick={(e) => e.preventDefault()}>
          My Cart
        </a>
        <span className="sep">|</span>
        <a href="#" onClick={(e) => e.preventDefault()}>
          Register
        </a>
      </div>
    </nav>
  );
}

/* ------------------------------- giant word ------------------------------ */

const WORD_PANEL = 97.36; // Figma Labels strip: 1402 / 1440, in vw

function WordSlider({ step, x }: { step: number; x: MotionValue<number> }) {
  const wx = useTransform(x, (v) => `${((v / PANEL) * WORD_PANEL).toFixed(3)}vw`);
  const offsets = [-2, -1, 0, 1, 2];
  return (
    <div className="word" aria-hidden>
      <motion.div className="wordStrip" style={{ x: wx }}>
        {offsets.map((o) => {
          const s = step + o;
          const f = FLAVORS[((s % N) + N) % N];
          // each word centered in its own panel-wide box
          return (
            <span
              key={s}
              className="bigWord"
              style={{ left: `${(s * WORD_PANEL).toFixed(3)}vw`, width: `${WORD_PANEL}vw` }}
            >
              {f.word}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

/* --------------------------- background slider ---------------------------- */

function BgSlider({ step, x }: { step: number; x: MotionValue<number> }) {
  const bx = useTransform(x, (v) => `${((v / PANEL) * 100).toFixed(3)}vw`);
  const offsets = [-2, -1, 0, 1, 2];
  return (
    <motion.div className="bgStrip" style={{ x: bx }}>
      {offsets.map((o) => {
        const s = step + o;
        const f = FLAVORS[((s % N) + N) % N];
        // panels overlap 2vw and the current one stacks on top, so the seams
        // never peek through at rest while the spring settles
        return (
          <div
            key={s}
            className="bgPanel"
            style={{ left: `calc(${s * 100}vw - 2vw)`, zIndex: 2 - Math.abs(o), background: f.bg }}
          />
        );
      })}
    </motion.div>
  );
}

/* ----------------------------- floating fruit ---------------------------- */

/* Figma smart-animate: fruits are parked off-canvas above/below each frame,
 * so they drop in from the top and leave through the bottom (reversed when
 * navigating backwards) — position-only, no spin/fade, same Gentle spring. */
function Fruit({ f, dir }: { f: FruitSprite; dir: number }) {
  const front = f.front || (f.blur ?? 0) >= 2;
  // design px → unidade responsiva --uf (frutas crescem menos que a lata
  // em telas estreitas para não cobrir a cena)
  const wCss = `calc(${(f.w / 14.4).toFixed(3)} * var(--uf))`;
  return (
    <motion.div
      className="fruit"
      style={{
        left: `${f.x}%`,
        top: `${f.y}%`,
        zIndex: front ? 40 : 15,
        width: wCss,
        marginLeft: `calc(${wCss} / -2)`,
        marginTop: `calc(${wCss} / -2)`,
        rotate: f.rot ?? 0,
      }}
      custom={dir}
      variants={{
        // park positions fully off-canvas like the Figma frames — distance
        // depends on where the fruit sits, so nothing lingers at the edges
        enter: (d: number) => ({ y: d >= 0 ? `${-(f.y + 35)}vh` : `${135 - f.y}vh` }),
        center: { y: "0vh" },
        exit: (d: number) => ({ y: d >= 0 ? `${135 - f.y}vh` : `${-(f.y + 35)}vh` }),
      }}
      initial="enter"
      animate="center"
      exit="exit"
      transition={SPRING}
    >
      <motion.div
        animate={{ y: [0, -13, 0], rotate: [0, 4, -3, 0] }}
        transition={{ repeat: Infinity, duration: f.dur, ease: "easeInOut" }}
      >
        <img
          src={f.src}
          draggable={false}
          style={{
            width: "100%",
            filter: f.blur ? `blur(${f.blur}px)` : undefined,
            transform: f.flipY ? "scaleY(-1)" : undefined,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------ persistent leaves ------------------------ */

// geometria da lata em px de design (1440x1024) — .canWrap no CSS
const CAN = { x0: 561, y0: 194.4, w: 318, h: 582 };
const LEAF_AR = 136 / 189; // proporção do sprite leaf.png

/* Figma smart-animate: the two leaf layers exist in every frame — on click
 * they never leave the screen, they glide, spin and mirror to the next spot.
 * Grudadas na lata: vivem numa caixa com a geometria da lata (.leafAnchor),
 * então seguem a lata em qualquer proporção de janela e no parallax dela. */
function Leaves({
  flavor,
  px,
  py,
}: {
  flavor: Flavor;
  px: MotionValue<number>;
  py: MotionValue<number>;
}) {
  return (
    <div className="leafAnchor">
      {flavor.leaves.map((l, i) => {
        // config em % do stage (1440x1024) → % da caixa da lata
        // (y calibrado com caixa quadrada: centro visual fica 0.14*w acima)
        const w = (l.w / CAN.w) * 100;
        const h = w * LEAF_AR * (CAN.w / CAN.h);
        const x = ((l.x * 14.4 - CAN.x0) / CAN.w) * 100;
        const y = ((l.y * 10.24 - (1 - LEAF_AR) * 0.5 * l.w - CAN.y0) / CAN.h) * 100;
        return (
          <motion.div
            key={i}
            className="fruit"
            style={{ x: px, y: py }}
            initial={false}
            animate={{
              left: `${(x - w / 2).toFixed(2)}%`,
              top: `${(y - h / 2).toFixed(2)}%`,
              width: `${w.toFixed(2)}%`,
              rotate: l.rot,
              scaleY: l.flip ? -1 : 1,
              zIndex: l.front ? 40 : 15,
            }}
            transition={SPRING}
          >
            {/* estáticas na lata como no Figma — sem flutuação */}
            <img src="/figma/leaf.png" draggable={false} style={{ width: "100%" }} />
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------------------------------- app ---------------------------------- */

export default function App() {
  const [step, setStep] = useState(() =>
    Math.min(N - 1, Math.max(0, Number(new URLSearchParams(window.location.search).get("f") ?? 0) || 0)),
  );
  const idx = ((step % N) + N) % N;
  const flavor = FLAVORS[idx];

  // label strip position — the can "spins" by sliding one PANEL per step
  const labelX = useMotionValue(-step * PANEL);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const stepRef = useRef(step);
  stepRef.current = step;

  // Figma prototype navigation: the strip is finite (3 frames) — advancing
  // past the last flavor reverses direction (ping-pong), never wraps around
  const dirRef = useRef(1); // fruits enter/exit vertically following it
  const pingDir = useRef(1);
  const goDir = (d: number) => {
    let next = stepRef.current + d;
    if (next < 0 || next > N - 1) {
      d = -d;
      next = stepRef.current + d;
    }
    pingDir.current = d;
    dirRef.current = d;
    setStep(next);
  };
  const advance = () => goDir(pingDir.current);

  useEffect(() => {
    anim.current?.stop();
    const target = -step * PANEL;
    // rapid clicks can put the target several panels away while the spring
    // is still travelling — snap to within the rendered panel window so the
    // strip never slides through unrendered territory
    const lead = labelX.get() - target;
    const maxLead = 1.6 * PANEL;
    if (Math.abs(lead) > maxLead) {
      labelX.jump(target + Math.sign(lead) * maxLead);
    }
    anim.current = animate(labelX, target, SPRING);
    return () => anim.current?.stop();
  }, [step, labelX]);

  // dev helper: ?auto=1200 advances flavors on a timer (used for visual checks)
  useEffect(() => {
    const auto = new URLSearchParams(window.location.search).get("auto");
    if (!auto) return;
    const t = setInterval(() => advance(), Number(auto));
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goDir(1);
      if (e.key === "ArrowLeft") goDir(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // subtle mouse parallax — fruits drift, can counter-drifts
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const fruitX = useSpring(useTransform(mx, (v) => v * 26), { stiffness: 55, damping: 18 });
  const fruitY = useSpring(useTransform(my, (v) => v * 18), { stiffness: 55, damping: 18 });
  const canX = useSpring(useTransform(mx, (v) => v * -12), { stiffness: 55, damping: 18 });
  const canY = useSpring(useTransform(my, (v) => v * -8), { stiffness: 55, damping: 18 });

  return (
    <motion.main
      className="stage"
      animate={{ backgroundColor: flavor.bg }}
      initial={{ backgroundColor: FLAVORS[idx].bg }}
      transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <BgSlider step={step} x={labelX} />

      <Navbar flavor={flavor} />

      <WordSlider step={step} x={labelX} />

      <motion.div className="fruitLayer" style={{ x: fruitX, y: fruitY }}>
        <AnimatePresence initial={false} custom={dirRef.current}>
          {flavor.fruits.map((f, i) => (
            <Fruit key={`${flavor.id}-${i}`} f={f} dir={dirRef.current} />
          ))}
        </AnimatePresence>
        <img className="fruitShadow left" src="/figma/shadow.svg" alt="" draggable={false} />
        <img className="fruitShadow right" src="/figma/shadow.svg" alt="" draggable={false} />
      </motion.div>

      <Leaves flavor={flavor} px={canX} py={canY} />

      <img className="floorShadow" src="/figma/shadow.svg" alt="" draggable={false} />

      <motion.div
        className="carousel"
        style={{ x: canX, y: canY }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={() => anim.current?.stop()}
        onDrag={(_, info) => {
          const off = Math.max(-1.2 * PANEL, Math.min(1.2 * PANEL, info.offset.x * 1.6));
          labelX.set(-stepRef.current * PANEL + off);
        }}
        onDragEnd={(_, info) => {
          const fwd = info.offset.x < -60 || info.velocity.x < -500;
          const back = info.offset.x > 60 || info.velocity.x > 500;
          const s = stepRef.current;
          if (fwd && s < N - 1) goDir(1);
          else if (back && s > 0) goDir(-1);
          else anim.current = animate(labelX, -s * PANEL, SPRING);
        }}
        onTap={() => advance()}
      >
        <div className="canWrap">
          <Can x={labelX} tint={flavor.canColor} />
        </div>
      </motion.div>

      <motion.button
        className="shop"
        style={{ x: "-50%" }}
        animate={{ color: flavor.btn }}
        transition={{ duration: 0.9 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        onClick={() => advance()}
      >
        Shop Taste
      </motion.button>
    </motion.main>
  );
}
