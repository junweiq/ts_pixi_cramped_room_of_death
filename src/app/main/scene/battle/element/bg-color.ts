import {Graphics} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createBgColor (parentWidth: number, parentHeight: number) {
  return new Graphics()
    .rect(0, 0, parentWidth, parentHeight)
    .fill(colors.common.mainBg)
}