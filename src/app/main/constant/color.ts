import type {ColorSource} from "pixi.js";

export const colors = {
  common: {
    mainBg: 0x140a27,
  },
  battle: {
    footer: '#ccc',
  },
} satisfies Record<string, Record<string, ColorSource>>