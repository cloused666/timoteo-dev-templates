export interface FruitSprite {
  /** path under /public */
  src: string;
  /** center position as % of the stage (1440x1024 reference) */
  x: number;
  y: number;
  /** rendered width in px (desktop, 1440 reference) */
  w: number;
  /** depth-of-field blur in px — blurred fruits float in the foreground */
  blur?: number;
  /** resting rotation in deg */
  rot?: number;
  /** vertical mirror */
  flipY?: boolean;
  /** render in front of the can */
  front?: boolean;
  /** duration of the idle floating loop (s) */
  dur: number;
}

/** persistent leaf slot — Figma smart-animate: the same two leaf layers exist
 * in every frame, so on navigation they glide/spin/mirror to the next spot */
export interface LeafSpot {
  x: number;
  y: number;
  /** rendered width in px (desktop, 1440 reference) */
  w: number;
  rot: number;
  /** horizontal mirror (framer order: flip applied after rotation) */
  flip?: boolean;
  front?: boolean;
}

export interface Flavor {
  id: string;
  /** giant word behind the can */
  word: string;
  /** flavor name printed on the label, one entry per line */
  name: [string, string];
  sub: string;
  alc: string;
  /** page background */
  bg: string;
  /** logo color */
  logo: string;
  /** nav link color */
  ink: string;
  /** button label color */
  btn: string;
  /** flat tint multiplied over the white can photo */
  canColor: string;
  /** label arc text / rules color */
  accent: string;
  fruits: FruitSprite[];
  /** two persistent leaves hugging the can, measured on the Figma frames */
  leaves: [LeafSpot, LeafSpot];
}

export const FLAVORS: Flavor[] = [
  {
    id: "pear",
    word: "Pear",
    name: ["Green", "Pear"],
    sub: "demi-sec",
    alc: "5",
    bg: "#c9e78a",
    logo: "#298f52",
    ink: "#000000",
    btn: "#077334",
    canColor: "#e6ffde",
    accent: "#2f8a4e",
    fruits: [
      { src: "/figma/pear-small.png", x: 28.5, y: 26.0, w: 224, rot: -63.75, blur: 6, dur: 5.2 },
      { src: "/figma/pear-big.png", x: 5.0, y: 53.0, w: 402, rot: 105, blur: 6, dur: 5.8 },
      { src: "/figma/pear-big.png", x: 97.0, y: 52.0, w: 293, rot: 105, flipY: true, dur: 4.6 },
      { src: "/figma/pear-small.png", x: 69.5, y: 18.0, w: 241, dur: 4.2 },
    ],
    leaves: [
      { x: 40.9, y: 19.9, w: 158, rot: 63 },
      { x: 61.3, y: 70.5, w: 95, rot: -162, flip: true },
    ],
  },
  {
    id: "apple",
    word: "Apple",
    name: ["Sweet", "Apple"],
    sub: "traditionnel",
    alc: "4",
    bg: "#ffa3be",
    logo: "#ffffff",
    ink: "#000000",
    btn: "#c73a2d",
    canColor: "#ff6464",
    accent: "#d94f42",
    fruits: [
      { src: "/figma/apple-slice-tl.png", x: 22.5, y: 16.5, w: 274, dur: 4.6 },
      { src: "/figma/apple-slice-tr.png", x: 70.0, y: 15.5, w: 200, dur: 4.1 },
      { src: "/figma/apple-slice-tr.png", x: 89.0, y: 45.0, w: 300, rot: -25, blur: 4, dur: 5.4 },
      { src: "/figma/apple-slice-tl.png", x: 4.5, y: 48.0, w: 330, rot: 15, blur: 6, dur: 5.8 },
      { src: "/figma/apple-slice-tl.png", x: 93.5, y: 73.0, w: 250, rot: 150, flipY: true, blur: 6, dur: 5.0 },
    ],
    leaves: [
      { x: 38.3, y: 26.1, w: 152, rot: 3 },
      { x: 64.3, y: 63.2, w: 128, rot: -170, flip: true },
    ],
  },
  {
    id: "exotic",
    word: "Exotic",
    name: ["Exotic", "Mix"],
    sub: "semi-sweet",
    alc: "4",
    bg: "#c1beff",
    logo: "#ffffff",
    ink: "#000000",
    btn: "#433eb2",
    canColor: "#9494ff",
    accent: "#665cd6",
    fruits: [
      { src: "/figma/passion-half-tl.png", x: 23.5, y: 16.0, w: 190, dur: 4.4 },
      { src: "/figma/passion-big-l.png", x: 6.0, y: 50.0, w: 260, dur: 5.6 },
      { src: "/figma/passion-half-tl.png", x: 17.0, y: 65.0, w: 150, rot: 40, blur: 4, dur: 4.8 },
      { src: "/figma/passion-half-tl.png", x: 67.0, y: 32.5, w: 130, rot: 180, dur: 4.0 },
      { src: "/figma/passion-big-l.png", x: 93.5, y: 36.5, w: 200, rot: -30, blur: 5, dur: 5.0 },
      { src: "/figma/passion-half-tl.png", x: 63.0, y: 59.0, w: 150, rot: 150, dur: 4.2 },
    ],
    leaves: [
      { x: 61.2, y: 22.9, w: 132, rot: -163, flip: true },
      { x: 37.1, y: 70.2, w: 118, rot: 10 },
    ],
  },
];
