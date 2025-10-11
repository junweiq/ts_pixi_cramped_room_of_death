import {Text} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createFooter (sceneWidth: number, sceneHeight: number) {
  return new Text({
    text: 'Cramped Room Of Death Demo',
    style: {
      fontSize: 12,
      fill: colors.battle.footer,
      fontWeight: 'bold',
      fontFamily: 'Arial',
    },
    position: {
      x: sceneWidth / 2,
      y: sceneHeight - 16,
    },
    // 原點在父元素的哪個位置上
    anchor: {
      x: 0.5,
      y: 1,
    },
  })
}