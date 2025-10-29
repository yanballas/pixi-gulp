import * as PIXI from "pixi.js";
import { appConfig } from "./config/app.config";
import { SharedScene } from "./scene/shared.scene";

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded");

  const appContainer = document.getElementById("app");

  const app = new PIXI.Application({
    width: appConfig.width,
    height: appConfig.height,
    backgroundColor: appConfig.backgroundColor,
  });

  globalThis.__PIXI_APP__ = app;

  const sharedScene = new SharedScene(app);
  sharedScene.hitArea = app.screen;

  appContainer.appendChild(app.view);
  app.stage.addChild(sharedScene);

  app.start();
});
