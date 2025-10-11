import {Assets, Container, Sprite} from "pixi.js";

const TILE_WIDTH = 32
const TILE_HEIGHT = 32

export async function createTileMap (ctx: TContext, scene: TScene, sceneState: TSceneBattleState) {
  const tileMap = new Container()
  const sheet = await Assets.load('/assets/bg/tile.json');

  sceneState.level.mapInfo.forEach((e, i) => {
    e.forEach((f, j) => {
      if (f.src == null || f.type == null) return

      let number = f.src
      if (i % 2 === 0 && j % 2 === 0 && (number === 1 || number === 5 || number === 9)) {
        number += randomByRange(0, 4)
      }

      const tile = new Sprite(sheet.textures[`bg (${number}).png`])
      tile.setSize(TILE_WIDTH, TILE_HEIGHT)
      tile.position.set(i * TILE_WIDTH, j * TILE_HEIGHT)
      tileMap.addChild(tile)
    })
  })

  tileMap.position.set((scene.sceneWidth - tileMap.width) / 2, (scene.sceneHeight - 140 - tileMap.height) / 2)

  return tileMap
}

function randomByRange (start: number, end: number) {
  return Math.floor(Math.random() * (end - start) + start)
}