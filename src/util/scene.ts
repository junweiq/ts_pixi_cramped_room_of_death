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

export function createScene (config?: Partial<TScene>): TScene {
  const loadTable = {
    // 當 [0] = [1] 表示加載完成
    enter: [-1, 0],
  }
  const container = config?.container || new Container()
  const onExit = config?.onExit || (async () => {
    console.log('離開選單場景');
    container.removeChildren()
  })
  const onEnter = config?.onEnter || emptyAsyncFunc
  const _onEnter = async function (this: TScene, ctx: TContext) {
    loadTable.enter[1]++
    await onEnter.call(this, ctx)
    loadTable.enter[0] = loadTable.enter[1]
  }

  return {
    container,
    get isEnterLoaded() {
      return loadTable.enter[0] === loadTable.enter[1]
    },
    update: config?.update || emptyFunc,
    onEnter: _onEnter,
    onExit,
    onResize: config?.onResize || emptyFunc,
  }
}