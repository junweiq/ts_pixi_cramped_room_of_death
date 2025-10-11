import { initDevtools } from '@pixi/devtools'
import {Application} from "pixi.js";

export function createContext (): Context {
  const app = new Application();
  initDevtools({ app })
  return {
    app,
    scenes: new Map(),
    currentScene: null,
  }
}