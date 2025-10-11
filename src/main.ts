import * as demo from "@/app/demo/app.ts";
import * as main from "@/app/main/app.ts";

const GAME_NAME: keyof typeof GAMES = 'main'
const GAMES = {
  demo: { bootstrap: demo.bootstrap },
  main: { bootstrap: main.bootstrap },
}

GAMES[GAME_NAME].bootstrap()