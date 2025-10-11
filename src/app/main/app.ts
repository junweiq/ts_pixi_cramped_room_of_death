import {createContext} from "@/util/context.ts";
import {registerScene, switchScene} from "@/util/scene.ts";
import {createBattleScene} from "@/app/main/scene/battle/scene.ts";
import {colors} from "@/app/main/constant/color.ts";

export async function bootstrap () {
  const ctx = createContext()
  await ctx.app.init({
    background: colors.common.mainBg,
    resizeTo: window,
  })
  document.getElementById("pixi-container")!.appendChild(ctx.app.canvas);
  ctx.app.resize()

  registerScene(ctx, 'main:battle', createBattleScene())
  await switchScene(ctx, 'main:battle')

  window.addEventListener('resize', () => {
    ctx.app.resize()
    ctx.currentScene!.onResize(ctx);
  })

  ctx.app.ticker.add((ticker) => {
    ctx.currentScene!.update(ctx, ticker.deltaTime)
  })
}