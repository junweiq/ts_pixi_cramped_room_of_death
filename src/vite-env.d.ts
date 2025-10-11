/// <reference types="vite/client" />

type SceneName =
  // 遊戲名:場景名
  // demo
  | 'demo:menu'
  | 'demo:game'
  // 主遊戲(Cramped Room Of Death Demo)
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

type IEnumRecord = RecordEnum<typeof import('@/app/main/constant/enum.ts')>

interface ITile {
  src: number | null;
  type: IEnumRecord['TileType'] | null;
}

interface ILevel {
  mapInfo: Array<Array<ITile>>;
  player: IEntity;
  enemies: Array<IEntity>;
  spikes: Array<ISpikes>;
  bursts: Array<IEntity>;
  door: IEntity;
}

interface IEntity {
  x: number;
  y: number;
  direction: IEnumRecord['Direction'];
  state: IEnumRecord['EntityState'];
  type: IEnumRecord['EntityType'];
}

interface ISpikes {
  x: number;
  y: number;
  type: IEnumRecord['EntityType'];
  count: number;
}