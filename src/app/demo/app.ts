import {createContext} from "@/util/context.ts";
import {registerScene, switchScene} from "@/util/scene.ts";
import {createMenuScene} from "@/app/demo/scene/menu.ts";
import {createGameScene} from "@/app/demo/scene/game.ts";

export async function bootstrap () {
  const ctx = createContext()

  // Initialize the application
  await ctx.app.init({
    background: "#1099bb",
    resizeTo: window,
  });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(ctx.app.canvas);

  // 創建並註冊場景(包含初始化)
  registerScene(ctx, 'demo:menu', createMenuScene(ctx))
  registerScene(ctx, 'demo:game', createGameScene(ctx))
  await switchScene(ctx, 'demo:menu')

  // 添加 resize 監聽
  window.addEventListener('resize', () => {
    ctx.app.resize()
    ctx.currentScene!.onResize(ctx);
  })

  // 遊戲主循環
  ctx.app.ticker.add((ticker) => {
    ctx.currentScene!.update(ctx, ticker.deltaTime)
  })
}