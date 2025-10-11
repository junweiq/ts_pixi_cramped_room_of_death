import {Graphics} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createBgColor (sceneWidth: number, sceneHeight: number) {
  return new Graphics()
    .rect(0, 0, sceneWidth, sceneHeight)
    .fill(colors.common.mainBg)
}