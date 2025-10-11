import {Container} from "pixi.js";
import {emptyAsyncFunc, emptyFunc} from "@/util/empty.ts";

export function registerScene (ctx: TContext, name: TSceneName, scene: TScene) {
  ctx.scenes.set(name, scene);
}

export async function switchScene (ctx: TContext, name: TSceneName) {
  const newScene = ctx.scenes.get(name);

  if (!newScene) {
    console.error(`欲替換的場景(${name})未找到`);
    return;
  }

  if (ctx.currentScene) {
    // 退出當前場景
    await ctx.currentScene.onExit(ctx);
    ctx.app.stage.removeChild(ctx.currentScene.container);
  }

  // 進入新場景
  ctx.currentScene = newScene;
  ctx.app.stage.addChild(newScene.container);
  await newScene.onEnter(ctx);
  newScene.onResize(ctx)
}

export function createScene (ctx: TContext, config?: Partial<TScene>): TScene {
  const loadTable = {
    // 當 [0] = [1] 表示加載完成
    enter: [-1, 0],
  }
  const container = config?.container || new Container()
  const onExit = config?.onExit || (async function (this: TScene, ctx) {
    console.log(`離開場景${this.name}`);
    container.removeChildren()

    if (this.name) {
      console.log(`銷毀場景${this.name}數據`)
      ctx.store.scene[this.name] = null
    }
  })
  const onEnter = config?.onEnter || emptyAsyncFunc
  const _onEnter = async function (this: TScene, ctx: TContext) {
    console.log(`加載場景${this.name}中...`);

    loadTable.enter[1]++
    await onEnter.call(this, ctx)
    loadTable.enter[0] = loadTable.enter[1]

    console.log(`...場景${this.name}已加載`)
  }

  return {
    name: config?.name || '',
    container,
    sceneWidth: ctx.app.renderer.width,
    sceneHeight: ctx.app.renderer.height,
    get isEnterLoaded() {
      return loadTable.enter[0] === loadTable.enter[1]
    },
    update: config?.update || emptyFunc,
    onEnter: _onEnter,
    onExit,
    onResize: config?.onResize || emptyFunc,
  }
}