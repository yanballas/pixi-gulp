import * as PIXI from "pixi.js";
import { sparksSize } from "../config/const";

export class Spark extends PIXI.Graphics {
  sparkPosition = {
    x: 0,
    y: 0,
  };
  fill = null;

  constructor(app, sparkPosition, fill) {
    super();

    this.app = app;
    this.sparkPosition.x = sparkPosition.x;
    this.sparkPosition.y = sparkPosition.y;
    this.fill = fill;

    this.beginFill(this.fill);
    this.drawRect(0, 0, sparksSize.width, sparksSize.height);
    this.endFill();

    this.x = this.sparkPosition.x;
    this.y = this.app.screen.height;
  }
}
