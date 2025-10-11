import {Container} from "pixi.js";
import {createScene} from "@/util/scene.ts";
import {createBgColor} from "@/app/main/scene/battle/element/bg-color.ts";
import {createFooter} from "@/app/main/scene/battle/element/footer.ts";
import {createController} from "@/app/main/scene/battle/element/controller.ts";
import {createTileMap} from "@/app/main/scene/battle/element/tile-map.ts";
import {level1} from "@/app/main/level/level1.ts";

export function createBattleScene () {
  let container!: Container

  return createScene({
    async onEnter(ctx) {
      const sceneContainer = this.container!
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      container = new Container({
        children: [
          createBgColor(appWidth, appHeight),
          createFooter(appWidth, appHeight),
          await createController(appWidth, appHeight),
          await createTileMap(level1, appWidth, appHeight),
        ],
      })
      container.setSize(appWidth, appHeight)
      sceneContainer.addChild(container)
    },
    onResize(ctx: TContext) {
      if (!this.isEnterLoaded) return
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      container.setSize(appWidth, appHeight)
    }
  })
}