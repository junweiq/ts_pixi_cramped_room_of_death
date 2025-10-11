import { initDevtools } from '@pixi/devtools'
import {Application} from "pixi.js";

export function createContext (): TContext {
  const app = new Application();

  initDevtools({ app })

  return {
    app,
    scenes: new Map(),
    currentScene: null,
    store: {
      global: {},
      // scene 的數據在場景加載時才會寫入
      scene: {},
    },
  }
}