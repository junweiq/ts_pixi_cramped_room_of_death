/// <reference types="vite/client" />

type SceneName =
  // 遊戲名:場景名
  | 'demo:menu'
  | 'demo:game'
  | 'main:menu'
  | 'main:battle'

type Scene = {
  container: import('pixi.js').Container
  isEnterLoaded: boolean;
  update(ctx: Context, deltaTime: number): void;
  onEnter(ctx: Context): Promise<void>;
  onExit(ctx: Context): Promise<void>;
  onResize(ctx: Context): void;
}

type Scenes = Map<SceneName, Scene>

type Context = {
  app: import('pixi.js').Application;
  scenes: Scenes;
  currentScene: null | Scene;
}