export async function createState(config?: Partial<Pick<TSceneBattleState, 'current' | | 'sceneWidth' | 'sceneHeight'>>) {
  const levels = import.meta.glob('/src/app/main/level/*.ts') as TSceneBattleState['levels']
  const loadedLevels: TSceneBattleState['loadedLevels'] = {}
  const current = config?.current || 1
  await importLevel(loadedLevels, levels, current)

  const state: TSceneBattleState = {
    sceneWidth: config?.sceneWidth || 0,
    sceneHeight: config?.sceneHeight || 0,
    current,
    levels,
    loadedLevels,
    level: loadedLevels[current],
  }

  return state
}

async function importLevel (loadedLevels: TSceneBattleState['loadedLevels'], levels: TSceneBattleState['levels'], current: number): Promise<TLevel> {
  const importFunc = levels[`/src/app/main/level/level${current}.ts`] || levels[`/src/app/main/level/level1.ts`]
  const level = (await importFunc()).level
  loadedLevels[current] = level
  return level
}