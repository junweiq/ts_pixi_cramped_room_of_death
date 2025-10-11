import {createContext} from "@/util/context.ts";
import {registerScene, switchScene} from "@/util/scene.ts";
import {createBattleScene} from "@/app/main/scene/battle/scene.ts";
import {colors} from "@/app/main/constant/color.ts";
import {resizeHandler} from "@/util/resize.ts";

const APP_WIDTH = 376
const APP_HEIGHT = 667

export async function bootstrap () {
  const ctx = createContext()
  await ctx.app.init({
    background: colors.common.mainBg,
  })
  document.getElementById("pixi-container")!.appendChild(ctx.app.canvas);
  resizeHandler(ctx, APP_WIDTH, APP_HEIGHT);

  registerScene(ctx, 'main:battle', createBattleScene(ctx))
  await switchScene(ctx, 'main:battle')

  window.addEventListener('resize', () => {
    resizeHandler(ctx, APP_WIDTH, APP_HEIGHT);
    ctx.currentScene!.onResize(ctx);
  })

  ctx.app.ticker.add((ticker) => {
    ctx.currentScene!.update(ctx, ticker.deltaTime)
  })
}