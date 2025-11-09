import * as PIXI from "pixi.js";
import gsap from "gsap";

import { charterConfig } from "../config/const";

export class Charter extends PIXI.Sprite {
  app = null;

  width = charterConfig.width;
  height = charterConfig.height;

  timeline = null;

  constructor(app) {
    super();
    this.app = app;
    this.init();
  }

  init() {
    this.name = charterConfig.name;
    this.texture = PIXI.Texture.from(charterConfig.texture.path);
    this.width = charterConfig.width;
    this.height = charterConfig.height;
    this.anchor.set(0.5);
    this.scale.set(0.6);
    this.position.set(this.width + charterConfig.startOffset, this.app.screen.height / 2);
  }

  moveTo(x, y, duration = 0.5) {
    if (this.timeline) return;

    this.timeline = gsap.timeline();

    this.timeline
      .to(
        this.position,
        {
          x: `+=${x}`,
          duration,
          ease: "power2.inOut",
        },
        0,
      )
      .to(
        this.position,
        {
          y: `-=${y}`,
          duration: duration / 2,
          ease: "power2.out",
        },
        0,
      )
      .to(
        this.position,
        {
          y: `+=${y}`,
          duration: duration / 2,
          ease: "power2.in",
          onComplete: () => {
            console.warn("onComplete Move Charter");
            this.stop();
          },
        },
        duration / 2,
      );
  }

  stop() {
    this.timeline?.kill();
    this.timeline?.clear();
    this.timeline = null;
  }

  getPosition() {
    return this.position.clone();
  }
}
