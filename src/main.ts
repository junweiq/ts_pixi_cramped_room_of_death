import {Application, Assets, Container, Graphics, Sprite, Text} from "pixi.js";

async function runApp () {
  // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({
    background: "#1099bb",
    resizeTo: window
  });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  // 創建場景管理器
  const sceneManager = new SceneManager(app);

  // 創建並註冊場景
  const menuScene = new MenuScene();
  const gameScene = new GameScene();

  sceneManager.register('menu', menuScene);
  sceneManager.register('game', gameScene);

  // 監聽場景切換事件
  menuScene.on('changeScene', (sceneName: string) => {
    sceneManager.switchTo(sceneName);
  });

  gameScene.on('changeScene', (sceneName: string) => {
    sceneManager.switchTo(sceneName);
  });

  // 遊戲主循環
  app.ticker.add((ticker) => {
    sceneManager.update(ticker.deltaTime);
  });

  // 開始遊戲 - 進入選單場景
  await sceneManager.switchTo('menu');
}

export abstract class Scene extends Container {
  // 場景進入時調用
  async onEnter(): Promise<void> {
    // 子類可以覆寫此方法
  }

  // 場景退出時調用
  async onExit(): Promise<void> {
    // 子類可以覆寫此方法
  }

  // 每幀更新
  update(deltaTime: number): void {
    // 子類可以覆寫此方法
  }

  // 調整場景大小
  resize(width: number, height: number): void {
    // 子類可以覆寫此方法
  }
}

export class SceneManager {
  private app: Application;
  private currentScene: Scene | null = null;
  private scenes: Map<string, Scene> = new Map();

  constructor(app: Application) {
    this.app = app;

    // 監聽窗口大小變化
    window.addEventListener('resize', () => this.handleResize());
  }

  // 註冊場景
  register(name: string, scene: Scene): void {
    this.scenes.set(name, scene);
  }

  // 切換場景
  async switchTo(name: string): Promise<void> {
    const newScene = this.scenes.get(name);

    if (!newScene) {
      console.error(`場景 "${name}" 未找到`);
      return;
    }

    // 退出當前場景
    if (this.currentScene) {
      await this.currentScene.onExit();
      this.app.stage.removeChild(this.currentScene);
    }

    // 進入新場景
    this.currentScene = newScene;
    this.app.stage.addChild(newScene);
    await newScene.onEnter();

    // 調整新場景大小
    this.handleResize();
  }

  // 獲取當前場景
  getCurrentScene(): Scene | null {
    return this.currentScene;
  }

  // 更新當前場景
  update(deltaTime: number): void {
    if (this.currentScene) {
      this.currentScene.update(deltaTime);
    }
  }

  // 處理窗口大小變化
  private handleResize(): void {
    if (this.currentScene) {
      this.currentScene.resize(this.app.screen.width, this.app.screen.height);
    }
  }
}

export class MenuScene extends Scene {
  private title!: Text;
  private startButton!: Graphics;
  private startButtonText!: Text;

  constructor() {
    super();
  }

  async onEnter(): Promise<void> {
    console.log('進入選單場景');

    // 創建標題
    this.title = new Text({
      text: '遊戲選單',
      style: {
        fontSize: 48,
        fill: 0xffffff,
        fontWeight: 'bold'
      }
    });
    this.title.anchor.set(0.5);
    this.addChild(this.title);

    // 創建開始按鈕
    this.startButton = new Graphics();
    this.startButton.rect(-100, -30, 200, 60);
    this.startButton.fill(0x4CAF50);
    this.startButton.eventMode = 'static';
    this.startButton.cursor = 'pointer';

    this.startButtonText = new Text({
      text: '開始遊戲',
      style: {
        fontSize: 24,
        fill: 0xffffff
      }
    });
    this.startButtonText.anchor.set(0.5);

    this.startButton.addChild(this.startButtonText);
    this.addChild(this.startButton);

    // 按鈕事件
    this.startButton.on('pointerdown', () => {
      // 通過事件通知切換場景
      this.emit('changeScene', 'game');
    });
  }

  async onExit(): Promise<void> {
    console.log('離開選單場景');
    // 清理資源
    this.removeChildren();
  }

  resize(width: number, height: number): void {
    if (this.title) {
      this.title.position.set(width / 2, height / 3);
    }
    if (this.startButton) {
      this.startButton.position.set(width / 2, height / 2);
    }
  }
}

export class GameScene extends Scene {
  private bunny!: Sprite;
  private scoreText!: Text;
  private score: number = 0;

  constructor() {
    super();
  }

  async onEnter(): Promise<void> {
    console.log('進入遊戲場景');

    // 載入資源
    const texture = await Assets.load('/assets/bunny.png');

    // 創建角色
    this.bunny = new Sprite(texture);
    this.bunny.anchor.set(0.5);
    this.bunny.eventMode = 'static';
    this.bunny.cursor = 'pointer';
    this.addChild(this.bunny);

    // 點擊角色增加分數
    this.bunny.on('pointerdown', () => {
      this.score++;
      this.scoreText.text = `分數: ${this.score}`;
      this.bunny.scale.set(this.bunny.scale.x * 1.1);
    });

    // 顯示分數
    this.scoreText = new Text({
      text: `分數: ${this.score}`,
      style: {
        fontSize: 32,
        fill: 0xffffff
      }
    });
    this.scoreText.position.set(20, 20);
    this.addChild(this.scoreText);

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
      this.emit('changeScene', 'menu');
    });
    this.addChild(backText);
  }

  async onExit(): Promise<void> {
    console.log('離開遊戲場景');
    this.score = 0;
    this.removeChildren();
  }

  update(deltaTime: number): void {
    // 讓角色旋轉
    if (this.bunny) {
      this.bunny.rotation += 0.01 * deltaTime;
    }
  }

  resize(width: number, height: number): void {
    if (this.bunny) {
      this.bunny.position.set(width / 2, height / 2);
    }
  }
}

//  ========

type SceneName = 'menu' | 'game';
type Scene2 = {
  container: Container
  isEnterLoaded: boolean;
  update(ctx: Context, deltaTime: number): void;
  onEnter(ctx: Context): Promise<void>;
  onExit(ctx: Context): Promise<void>;
  onResize(ctx: Context): void;
}
type Scenes = Map<SceneName, Scene2>
type Context = {
  app: Application;
  scenes: Scenes;
  currentScene: null | Scene2;
}

async function runApp2 () {
  const ctx = createContext()

  // Initialize the application
  await ctx.app.init({
    background: "#1099bb",
    resizeTo: window,
  });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(ctx.app.canvas);

  // 創建並註冊場景(包含初始化)
  registerScene(ctx, 'menu', createMenuScene())
  registerScene(ctx, 'game', createGameScene())
  await switchScene(ctx, 'menu')

  // 添加 resize 監聽
  window.addEventListener('resize', () => {
    ctx.app.resize()
    ctx.currentScene!.onResize(ctx);
  })

  // 遊戲主循環
  ctx.app.ticker.add((ticker) => {
    ctx.currentScene!.update(ctx, ticker.deltaTime)
  })
}

function createContext (): Context {
  return {
    app: new Application(),
    scenes: new Map(),
    currentScene: null,
  }
}

function registerScene (ctx: Context, name: SceneName, scene: Scene2) {
  ctx.scenes.set(name, scene);
}

async function switchScene (ctx: Context, name: SceneName) {
  const newScene = ctx.scenes.get(name);

  if (!newScene) {
    console.error(`欲替換的場景(${name})未找到`);
    return;
  }

  if (ctx.currentScene) {
    // 退出當前場景
    await ctx.currentScene.onExit(ctx);
    ctx.app.stage.removeChild(ctx.currentScene.container);
  }

  // 進入新場景
  ctx.currentScene = newScene;
  ctx.app.stage.addChild(newScene.container);
  await newScene.onEnter(ctx);
  newScene.onResize(ctx)
}

function emptyFunc () {}
async function emptyAsyncFunc () {}

function createScene (config?: Partial<Scene2>): Scene2 {
  const loadStatus = {
    enter: [-1, 0],
  }
  const container = config?.container || new Container()
  const onExit = config?.onExit || (async () => {
    console.log('離開選單場景');
    container.removeChildren()
  })
  const onEnter = config?.onEnter || emptyAsyncFunc
  const _onEnter = async function (this: Scene2, ctx: Context) {
    loadStatus.enter[1]++
    await onEnter.bind(this)(ctx)
    loadStatus.enter[0] = loadStatus.enter[1]
  }

  return {
    container,
    get isEnterLoaded() {
      return loadStatus.enter[0] === loadStatus.enter[1]
    },
    update: config?.update || emptyFunc,
    onEnter: _onEnter,
    onExit,
    onResize: config?.onResize || emptyFunc,
  }
}

function createMenuScene () {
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
        switchScene(ctx, "game")
      });
    },
    onResize(ctx: Context) {
      if (!this.isEnterLoaded) return
      const {width, height} = ctx.app.screen
      title.position.set(width / 2, height / 3);
      button.position.set(width / 2, height / 2);
    }
  })
}

function createGameScene () {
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
        switchScene(ctx, 'menu')
      });
      container.addChild(backText);
    },
    update(ctx, deltaTime): void {
      if (!this.isEnterLoaded) return
      // 讓角色旋轉
      bunny.rotation += 0.05 * deltaTime;
    },
    onResize(ctx: Context) {
      if (!this.isEnterLoaded) return
      const {width, height} = ctx.app.screen
      bunny.position.set(width / 2, height / 2);
    }
  })
}


// ====== 運行主程序
// runApp();
runApp2();