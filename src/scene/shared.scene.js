import * as PIXI from "pixi.js";
import { Charter } from "../components/charter";

import { appConfig } from "../config/app.config";
import { backgroundConfig, charterConfig } from "../config/const";

export class SharedScene extends PIXI.Container {
  app = null;
  charter = null;
  background = null;

  constructor(app) {
    super();

    this.app = app;
    this.interactive = true;
    this.buttonMode = true;
    this.addListeners();
    this.init();
  }

  addListeners() {
    this.on("pointertap", this.clickHandler.bind(this));
  }

  clickHandler(event) {
    console.warn("click");
    this.charter.moveTo(charterConfig.moveOffsetX, charterConfig.moveOffsetY, charterConfig.moveDuration);
  }

  createBackground() {
    this.background = new PIXI.Sprite();
    this.background.name = backgroundConfig.name;
    this.background.texture = PIXI.Texture.from(backgroundConfig.texture.path);
    this.background.width = appConfig.width;
    this.background.height = appConfig.height;
    this.background.anchor.set(0.5);
    this.background.scale.set(0.5);
    this.background.position.set(appConfig.width / 2, appConfig.height / 2);
    this.addChild(this.background);
  }

  init() {
    this.createBackground();

    this.charter = new Charter(this.app);
    this.addChild(this.charter);
  }
}
