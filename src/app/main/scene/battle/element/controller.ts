import {Assets, Container, Sprite} from "pixi.js";
import { gsap } from 'gsap';

export async function createController (parentWidth: number, parentHeight: number) {
  const container = new Container()
  const sheet = await Assets.load('/assets/ctrl/ctrl.json');

  const btnLen = 6
  const rowLen = 3
  const btnWidth = 60
  const btnHeight = 52

  for (let i = 0; i < btnLen; i++) {
    const btn = new Sprite(sheet.textures[`ctrl (${i + 1}).png`])
    const rowIdx = Math.floor(i / rowLen)
    btn.setSize(btnWidth, btnHeight)
    btn.anchor.set(0.5, 0.5)
    btn.position.set(
      i % rowLen * btnWidth,
      rowIdx * btnHeight + rowIdx * 4,
    )
    btn.eventMode = 'static';
    btn.cursor = 'pointer';

    btn.on('pointerdown', () => {
      // 點擊時縮小
      gsap.to(btn, {
        width: btnWidth * 0.85,
        height: btnHeight * 0.85,
        duration: 0.1,
        ease: 'power2.out'
      });
    });

    ;['pointerup', 'pointerupoutside'].forEach(eventName => {
      btn.on(eventName, () => {
        // 點擊時縮小
        gsap.to(btn, {
          width: btnWidth,
          height: btnHeight,
          duration: 0.1,
          ease: 'power2.out'
        });
      })
    })

    container.addChild(btn)
  }

  container.position.set(
    parentWidth / 2 - btnWidth,
    parentHeight - Math.floor(btnLen / rowLen) * btnHeight - 28,
  )

  return container
}