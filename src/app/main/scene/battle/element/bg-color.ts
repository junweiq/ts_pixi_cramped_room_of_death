import {Graphics} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createBgColor (sceneState: TSceneBattleState) {
  return new Graphics()
    .rect(0, 0, sceneState.sceneWidth, sceneState.sceneHeight)
    .fill(colors.common.mainBg)
}