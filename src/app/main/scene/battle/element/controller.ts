import {Assets, Container, Sprite} from "pixi.js";

export async function createController (parentWidth: number, parentHeight: number) {
  const container = new Container()
  const sheet = await Assets.load('/assets/ctrl/ctrl.json');

  const btnLen = 6
  const rowLen = 3
  const btnWidth = 60
  const btnHeight = 52

  for (let i = 0; i < btnLen; i++) {
    const btn = new Sprite(sheet.textures[`ctrl (${i + 1}).png`])
    btn.setSize(btnWidth, btnHeight)
    btn.position.set(
      i % rowLen * btnWidth,
      Math.floor(i / rowLen) * btnHeight + (Math.floor(i / rowLen) * 4),
    )
    container.addChild(btn)
  }

  container.position.set(
    parentWidth / 2 - rowLen * btnWidth / 2,
    parentHeight - Math.floor(btnLen / rowLen) * btnHeight - 52,
  )

  return container
}