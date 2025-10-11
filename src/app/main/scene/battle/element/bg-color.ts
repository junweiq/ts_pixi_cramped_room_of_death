import {Graphics} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createBgColor (ctx: TContext, scene: TScene, sceneState: TSceneBattleState) {
  return new Graphics()
    .rect(0, 0, scene.sceneWidth, scene.sceneHeight)
    .fill(colors.common.mainBg)
}