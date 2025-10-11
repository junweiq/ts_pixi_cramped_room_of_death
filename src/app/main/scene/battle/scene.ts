import {createScene} from "@/util/scene.ts";
import {createBgColor} from "@/app/main/scene/battle/element/bg-color.ts";
import {createFooter} from "@/app/main/scene/battle/element/footer.ts";
import {createController} from "@/app/main/scene/battle/element/controller.ts";
import {createTileMap} from "@/app/main/scene/battle/element/tile-map.ts";
import {createState} from "@/app/main/scene/battle/data.ts";

export function createBattleScene () {
  return createScene({
    name: 'battle',
    async onEnter(this: TScene, ctx) {
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      const sceneState = ctx.store.scene.battle = await createState({
        sceneWidth: appWidth,
        sceneHeight: appHeight,
      })
      this.container.addChild(
        createBgColor(sceneState),
        createFooter(sceneState),
        await createController(sceneState),
        await createTileMap(sceneState),
      )
      this.container.setSize(appWidth, appHeight)
    },
    onResize(this: TScene, ctx) {
      if (!this.isEnterLoaded) return

      const sceneState = ctx.store.scene.battle!
      const {width: appWidth, height: appHeight} = ctx.app.renderer
      sceneState.sceneWidth = appWidth
      sceneState.sceneHeight = appHeight
      this.container.setSize(appWidth, appHeight)
    },
  })
}