// export const mode = "production";
// export const entry = "./src/index.js";
// export const output = {
//   filename: "main.js",
// };
// module.exports = {
//   mode: "production",
//   entry: "./src/index.js",
//   output: {
//     filename: "main.js",
//   },

import MiniCssExtractPlugin from "mini-css-extract-plugin";

// };
export default {
  mode: "production",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "main.css",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ["babel-loader"],
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"],
      },
    ],
  },
};
