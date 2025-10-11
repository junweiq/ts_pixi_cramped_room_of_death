/// <reference types="vite/client" />

type TSceneName =
  // 遊戲名:場景名
  // demo
  | 'demo:menu'
  | 'demo:game'
  // 主遊戲(Cramped Room Of Death Demo)
  | `main:${keyof TSceneStore}`

type TScene = {
  name?: keyof TSceneStore
  container: import('pixi.js').Container;
  isEnterLoaded: boolean;
  update(ctx: TContext, deltaTime: number): void;
  onEnter(ctx: TContext): Promise<void>;
  onExit(ctx: TContext): Promise<void>;
  onResize(ctx: TContext): void;
}

type TScenes = Map<TSceneName, TScene>

type TContext = {
  app: import('pixi.js').Application;
  scenes: TScenes;
  currentScene: null | TScene;
  store: TStore
}

type TStore = {
  global: TGlobalState
  scene: TSceneStore
}

type TGlobalState = {}

type TSceneStore = {
  menu?: TSceneMenuState | null
  battle?: TSceneBattleState | null
}

type TSceneMenuState = {}

type TSceneBattleState = {}

type TEnumRecord = TRecordEnum<typeof import('@/app/main/constant/enum.ts')>

interface ITile {
  src: number | null;
  type: TEnumRecord['TileType'] | null;
}

interface ILevel {
  mapInfo: ITile[][];
  player: IEntity;
  enemies: IEntity[];
  spikes: ISpikes[];
  bursts: IEntity[];
  door: IEntity;
}

interface IEntity {
  x: number;
  y: number;
  direction: TEnumRecord['Direction'];
  state: TEnumRecord['EntityState'];
  type: TEnumRecord['EntityType'];
}

interface ISpikes {
  x: number;
  y: number;
  type: TEnumRecord['EntityType'];
  count: number;
}