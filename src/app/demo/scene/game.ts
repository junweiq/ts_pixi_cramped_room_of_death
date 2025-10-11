import {Assets, Sprite, Text} from "pixi.js";
import {createScene, switchScene} from "@/util/scene.ts";

export function createGameScene () {
  let bunny!: Sprite
  let score = 0

  return createScene({
    async onEnter(ctx) {
      console.log('進入遊戲場景');

      score = 0

      const container = this.container!
      // 載入資源
      const texture = await Assets.load('/assets/bunny.png');

      // 創建角色
      bunny = new Sprite(texture);
      bunny.anchor.set(0.5);
      bunny.eventMode = 'static';
      bunny.cursor = 'pointer';
      container.addChild(bunny);

      // 點擊角色增加分數
      bunny.on('pointerdown', () => {
        score++;
        scoreText.text = `分數: ${score}`;
        bunny.scale.set(bunny.scale.x * 1.1);
      });

      // 顯示分數
      const scoreText = new Text({
        text: `分數: ${score}`,
        style: {
          fontSize: 32,
          fill: 0xffffff,
        }
      });
      scoreText.position.set(20, 20);
      container.addChild(scoreText);

      // 返回按鈕
      const backText = new Text({
        text: '返回選單',
        style: {
          fontSize: 24,
          fill: 0xffff00
        }
      });
      backText.position.set(20, 70);
      backText.eventMode = 'static';
      backText.cursor = 'pointer';
      backText.on('pointerdown', () => {
        switchScene(ctx, 'demo:menu')
      });
      container.addChild(backText);
    },
    update(ctx, deltaTime): void {
      if (!this.isEnterLoaded) return
      // 讓角色旋轉
      bunny.rotation += 0.05 * deltaTime;
    },
    onResize(ctx: TContext) {
      if (!this.isEnterLoaded) return
      const {width, height} = ctx.app.screen
      bunny.position.set(width / 2, height / 2);
    }
  })
}