import {Container, Graphics, Text} from "pixi.js";
import {createScene, switchScene} from "@/util/scene.ts";

export function createMenuScene () {
  let title!: Text
  let button!: Container

  return createScene({
    async onEnter(ctx) {
      console.log('進入選單場景');
      const container = this.container!

      title = new Text({
        text: '遊戲選單',
        style: {
          fontSize: 48,
          fill: 0xffffff,
          fontWeight: 'bold'
        }
      })
      title.anchor.set(0.5);
      container.addChild(title);

      // 創建開始按鈕
      button = new Container()
      const buttonBg = new Graphics();
      buttonBg.rect(-100, -30, 200, 60);
      buttonBg.fill(0x4CAF50);
      buttonBg.eventMode = 'static';
      buttonBg.cursor = 'pointer';

      const buttonText = new Text({
        text: '開始遊戲',
        style: {
          fontSize: 24,
          fill: 0xffffff
        }
      });
      buttonText.anchor.set(0.5);

      button.addChild(buttonBg);
      button.addChild(buttonText);
      container.addChild(button);

      // 按鈕事件
      buttonBg.on('pointerdown', () => {
        // 通過事件通知切換場景
        switchScene(ctx, "demo:game")
      });
    },
    onResize(ctx: TContext) {
      if (!this.isEnterLoaded) return
      const {width, height} = ctx.app.screen
      title.position.set(width / 2, height / 3);
      button.position.set(width / 2, height / 2);
    }
  })
}