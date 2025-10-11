import {Assets, Container, Sprite} from "pixi.js";
import { gsap } from 'gsap';

const BTN_LEN = 6
const COL_LEN = 2
const BTN_WIDTH = 60
const BTN_HEIGHT = 52

export async function createController (parentWidth: number, parentHeight: number) {
  const container = new Container()
  const sheet = await Assets.load('/assets/ctrl/ctrl.json');

  for (let i = 0; i < BTN_LEN; i++) {
    const rowIdx = Math.floor(i / COL_LEN);
    const colIdx = i % COL_LEN;

    const btnContainer = new Container();

    // ✅ Sprite 在容器內以中心點放置
    const btn = new Sprite(sheet.textures[`ctrl (${i + 1}).png`]);
    btn.setSize(BTN_WIDTH, BTN_HEIGHT);
    btn.position.set(BTN_WIDTH / 2, BTN_HEIGHT / 2); // 放在容器的中心
    btn.anchor.set(0.5, 0.5); // 這樣縮放才不會偏移

    btnContainer.addChild(btn);

    // ✅ Container 網格佈局,從 (0, 0) 開始
    btnContainer.position.set(
      rowIdx * BTN_WIDTH,
      colIdx * (BTN_HEIGHT + 4)
    );

    btnContainer.eventMode = 'static';
    btnContainer.cursor = 'pointer';

    // 縮放 sprite,因為有 anchor,會以自己中心縮放
    btnContainer.on('pointerdown', () => {
      gsap.to(btn, {
        width: BTN_WIDTH * 0.85,
        height: BTN_HEIGHT * 0.85,
        duration: 0.1,
        ease: 'power2.out'
      });
    });

    ['pointerup', 'pointerupoutside'].forEach(eventName => {
      btnContainer.on(eventName, () => {
        gsap.to(btn, {
          width: BTN_WIDTH,
          height: BTN_HEIGHT,
          duration: 0.2,
          ease: 'elastic.out(1, 0.3)'
        });
      });
    });

    container.addChild(btnContainer)
  }

  container.position.set(
    parentWidth / 2 - container.width / 2,
    parentHeight - container.height - 48,
  )

  return container
}