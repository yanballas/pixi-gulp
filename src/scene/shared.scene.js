import * as PIXI from "pixi.js";
import { Spark } from "../components/spark";
import {
  goldColor,
  particlesCount,
  particlesDuration,
  particlesSpeed,
  sparksDuration,
  sparksFill,
} from "../config/const";

export class SharedScene extends PIXI.Container {
  app = null;

  constructor(app) {
    super();

    this.app = app;
    this.interactive = true;
    this.buttonMode = true;
    this.addListeners();
  }

  addListeners() {
    this.on("pointertap", this.clickHandler.bind(this));
  }

  clickHandler(event) {
    console.warn("click");

    const position = event.data.getLocalPosition(this);
    const sparkPosition = {
      x: position.x,
      y: position.y,
    };

    const fill = sparksFill[Math.floor(Math.random() * sparksFill.length)];
    const spark = new Spark(this.app, sparkPosition, fill);
    this.addChild(spark);

    this.sparkFlyAnimation(spark, sparkPosition.y, sparksDuration);
  }

  sparkFlyAnimation(spark, endPointY, durationMs) {
    const startY = spark.y;
    const deltaY = endPointY - startY;
    const startTime = performance.now();

    spark.alpha = 1;

    const step = (now) => {
      const elapsed = now - startTime;
      const timeSparkFlying = Math.min(1, elapsed / durationMs);

      spark.y = startY + deltaY * timeSparkFlying;
      spark.alpha = 1 - timeSparkFlying;

      if (timeSparkFlying < 1 && spark.parent) {
        requestAnimationFrame(step);
      } else {
        const finalPosition = {
          x: spark.x,
          y: spark.y,
        };
        spark.destroy();
        this.createParticles(finalPosition, particlesDuration);
      }
    };

    requestAnimationFrame(step);
  }

  createParticles(position, durationMs) {
    const { x, y } = position;

    const count = Math.floor(Math.random() * (particlesCount.max - particlesCount.min + 1)) + particlesCount.min;

    const particles = [];
    const vectors = [];

    for (let i = 0; i < count; i++) {
      const particle = new Spark(this.app, { x, y }, goldColor);
      particle.x = x;
      particle.y = y;
      particle.alpha = 1;
      this.addChild(particle);
      particles.push(particle);

      const angle = Math.random() * Math.PI * 2;
      const speed = particlesSpeed.min + Math.random() * (particlesSpeed.max - particlesSpeed.min);

      const vectorX = Math.cos(angle) * speed; // px/s
      const vectorY = Math.sin(angle) * speed; // px/s
      vectors.push({ vectorX, vectorY });
    }

    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const timeParticlesFlying = Math.min(1, elapsed / durationMs);
      const timeSeconds = elapsed / 1000;

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        if (!particle.parent) continue;
        const { vectorX, vectorY } = vectors[i];
        particle.x = x + vectorX * timeSeconds;
        particle.y = y + vectorY * timeSeconds;
        particle.alpha = 1 - timeParticlesFlying;
      }

      if (timeParticlesFlying < 1) {
        requestAnimationFrame(step);
      } else {
        for (const particle of particles) {
          if (particle.parent) {
            particle.destroy();
          }
        }
      }
    };

    requestAnimationFrame(step);
  }
}
