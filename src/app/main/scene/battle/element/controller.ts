import {Assets, Container, Sprite} from "pixi.js";

export async function createController (parentWidth: number, parentHeight: number) {
  const container = new Container()

  const btnLen = 6
  const rowLen = 3
  const btnWidth = 60
  const btnHeight = 52
  const btns = await Promise.all(new Array(btnLen).fill(null).map(async (_, i) => {
    const texture = await Assets.load(`/assets/rawImages/ctrl/ctrl (${i + 1}).png`)
    const btn = new Sprite(texture)
    btn.setSize(btnWidth, btnHeight)
    btn.position.set(
      i % rowLen * btnWidth,
      Math.floor(i / rowLen) * btnHeight + (Math.floor(i / rowLen) * 4),
    )
    return btn
  }))

  btns.forEach(e => {
    container.addChild(e)
  })

  console.log(Math.floor(rowLen / btnLen) * btnHeight)
  container.position.set(
    parentWidth / 2 - rowLen * btnWidth / 2,
    parentHeight - Math.floor(btnLen / rowLen) * btnHeight - 52,
  )

  return container
}