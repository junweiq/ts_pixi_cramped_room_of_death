import {Application} from "pixi.js";

export function createContext (): Context {
  return {
    app: new Application(),
    scenes: new Map(),
    currentScene: null,
  }
}