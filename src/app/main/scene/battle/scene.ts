import {createScene} from "@/util/scene.ts";
import {createBgColor} from "@/app/main/scene/battle/element/bg-color.ts";
import {createFooter} from "@/app/main/scene/battle/element/footer.ts";
import {createController} from "@/app/main/scene/battle/element/controller.ts";
import {createTileMap} from "@/app/main/scene/battle/element/tile-map.ts";
import {createState} from "@/app/main/scene/battle/data.ts";

export function createBattleScene (ctx: TContext) {
  return createScene(ctx, {
    name: 'battle',
    async onEnter(this: TScene, ctx) {
      const state = ctx.store.scene.battle = await createState()

      this.container.addChild(
        createBgColor(ctx, this, state),
        createFooter(ctx, this, state),
        await createController(ctx, this, state),
        await createTileMap(ctx, this, state),
      )

      this.container.setSize(this.sceneWidth, this.sceneHeight)
    },
    onResize(this: TScene, ctx) {
      if (!this.isEnterLoaded) return

      const {width: appWidth, height: appHeight} = ctx.app.renderer
      this.sceneWidth = appWidth
      this.sceneHeight = appHeight
      this.container.setSize(appWidth, appHeight)
    },
  })
}