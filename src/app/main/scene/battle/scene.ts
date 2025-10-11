import {createScene} from "@/util/scene.ts";
import {createBgColor} from "@/app/main/scene/battle/element/bg-color.ts";
import {createFooter} from "@/app/main/scene/battle/element/footer.ts";
import {createController} from "@/app/main/scene/battle/element/controller.ts";
import {createTileMap} from "@/app/main/scene/battle/element/tile-map.ts";
import {level as level1} from "@/app/main/level/level1.ts";
import {data} from "@/app/main/scene/battle/data.ts";

export function createBattleScene () {
  return createScene({
    name: 'battle',
    async onEnter(this: TScene, ctx) {
      ctx.store.scene.battle = data
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      this.container.addChild(
        createBgColor(appWidth, appHeight),
        createFooter(appWidth, appHeight),
        await createController(appWidth, appHeight),
        await createTileMap(level1, appWidth, appHeight),
      )
      this.container.setSize(appWidth, appHeight)
    },
    onResize(this: TScene, ctx) {
      if (!this.isEnterLoaded) return
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      this.container.setSize(appWidth, appHeight)
    },
  })
}