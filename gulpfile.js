const { src, dest, series, parallel, watch } = require("gulp");
const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs/promises");
const eslint = require("gulp-eslint");
const replace = require("gulp-replace");
const browserSync = require("browser-sync").create();

const ROOT = __dirname;
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");

async function clean() {
  await fs.rm(DIST_DIR, { recursive: true, force: true });
}

function copyHtml() {
  return src(path.join(SRC_DIR, "index.html"))
    .pipe(replace(/href="\.\/src\/(?:styles\/)?main\.css"/i, 'href="./main.css"'))
    .pipe(
      replace(
        /<script[^>]*\btype="module"[^>]*\bsrc="\.\/src\/main\.js"[^>]*>\s*<\/script>/i,
        '<script defer src="./bundle.js"></script>',
      ),
    )
    .pipe(replace(/\.\/src\/static\//g, "./static/"))
    .pipe(dest(DIST_DIR));
}

function copyCss() {
  return src(path.join(SRC_DIR, "*.css")).pipe(dest(DIST_DIR));
}

function copyStatic() {
  return src(path.join(SRC_DIR, "static/**/*"), { nodir: true, encoding: false }).pipe(
    dest(path.join(DIST_DIR, "static")),
  );
}

const assets = parallel(copyHtml, copyCss, copyStatic);

function webpackBuild(cb) {
  const proc = spawn("npx", ["webpack", "--mode", "production"], {
    stdio: "inherit",
    shell: true,
  });
  proc.on("close", (code) => cb(code ? new Error("webpack build failed") : undefined));
}

function webpackWatch() {
  const proc = spawn("npx", ["webpack", "--mode", "development", "--watch"], {
    stdio: "inherit",
    shell: true,
  });
  return proc;
}

function watchAssets() {
  watch(path.join(SRC_DIR, "index.html"), copyHtml);
  watch(path.join(SRC_DIR, "*.css"), copyCss);
  watch(path.join(SRC_DIR, "static/**/*"), copyStatic);
}

function lintTask() {
  return src(["src/**/*.js"]).pipe(eslint()).pipe(eslint.format()).pipe(eslint.failAfterError());
}

function serveDev(cb) {
  browserSync.init(
    {
      server: { baseDir: DIST_DIR },
      port: 3000,
      open: true,
      notify: false,
      ui: false,
      ghostMode: false,
      files: [path.join(DIST_DIR, "**/*.*")],
    },
    cb,
  );
}

function serveProd(cb) {
  browserSync.init(
    {
      server: { baseDir: DIST_DIR },
      port: 3001,
      open: true,
      notify: false,
      ui: false,
      ghostMode: false,
    },
    cb,
  );
}

const dev = series(clean, assets, parallel(watchAssets, webpackWatch, serveDev));
const build = series(clean, webpackBuild, assets);

module.exports = {
  clean,
  assets,
  build,
  dev,
  lint: lintTask,
  "serve:prod": serveProd,
};
