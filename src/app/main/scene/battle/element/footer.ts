import {Text} from "pixi.js";
import {colors} from "@/app/main/constant/color.ts";

export function createFooter (ctx: TContext, scene: TScene, sceneState: TSceneBattleState) {
  return new Text({
    text: 'Cramped Room Of Death Demo',
    style: {
      fontSize: 12,
      fill: colors.battle.footer,
      fontWeight: 'bold',
      fontFamily: 'Arial',
    },
    position: {
      x: scene.sceneWidth / 2,
      y: scene.sceneHeight - 16,
    },
    // 原點在父元素的哪個位置上
    anchor: {
      x: 0.5,
      y: 1,
    },
  })
}