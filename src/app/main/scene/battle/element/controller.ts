import {Assets, Container, Sprite} from "pixi.js";
import { gsap } from 'gsap';

const BTN_LEN = 6
const COL_LEN = 2
const BTN_WIDTH = 60
const BTN_HEIGHT = 52

export async function createController (ctx: TContext, scene: TScene, sceneState: TSceneBattleState) {
  const container = new Container()
  const sheet = await Assets.load('/assets/ctrl/ctrl.json');

  for (let i = 0; i < BTN_LEN; i++) {
    container.addChild(
      createBtn(
        new Sprite(sheet.textures[`ctrl (${i + 1}).png`]),
        Math.floor(i / COL_LEN),
        i % COL_LEN,
      ),
    )
  }

  container.position.set(
    scene.sceneWidth / 2 - container.width / 2,
    scene.sceneHeight - container.height - 48,
  )

  return container
}

function createBtn (sprite: Sprite, rowIdx: number, colIdx: number) {
  const container = new Container();

  // Sprite 在容器內以中心點放置
  sprite.setSize(BTN_WIDTH, BTN_HEIGHT);
  sprite.position.set(BTN_WIDTH / 2, BTN_HEIGHT / 2); // 放在容器的中心
  sprite.anchor.set(0.5, 0.5); // 這樣縮放才不會偏移

  container.addChild(sprite);

  // Container 網格佈局,從 (0, 0) 開始
  container.position.set(
    rowIdx * BTN_WIDTH,
    colIdx * (BTN_HEIGHT + 4)
  );

  container.eventMode = 'static';
  container.cursor = 'pointer';

  // 縮放 sprite,因為有 anchor,會以自己中心縮放
  container.on('pointerdown', () => {
    gsap.to(sprite, {
      width: BTN_WIDTH * 0.85,
      height: BTN_HEIGHT * 0.85,
      duration: 0.1,
      ease: 'power2.out'
    });
  });

  ['pointerup', 'pointerupoutside'].forEach(eventName => {
    container.on(eventName, () => {
      gsap.to(sprite, {
        width: BTN_WIDTH,
        height: BTN_HEIGHT,
        duration: 0.2,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

  return container;
}