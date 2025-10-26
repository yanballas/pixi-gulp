const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");

module.exports = (env, argv) => {
  const mode = argv?.mode || "production";
  const isProd = mode === "production";

  return {
    mode,
    target: ["web", "es5"],
    entry: path.resolve(__dirname, "src/main.js"),
    output: {
      filename: "bundle.js",
      path: path.resolve(__dirname, "dist"),
      clean: isProd
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          include: path.resolve(__dirname, "src"),
          use: {
            loader: "babel-loader",
            options: {
              babelrc: false,
              cacheDirectory: true,
              presets: [
                [
                  "@babel/preset-env",
                  {
                    targets: { ie: "11" },
                    useBuiltIns: "usage",
                    corejs: 3,
                    bugfixes: true
                  }
                ]
              ]
            }
          }
        }
      ]
    },
    optimization: {
      minimize: isProd,
      minimizer: isProd
        ? [
            new TerserPlugin({
              terserOptions: { ecma: 5 }
            })
          ]
        : []
    }
  };
};