export default {
  plugins: [
    "autoprefixer",
    "cssnano",
    ["postcss-pxtorem", { propList: ["*"] }],
  ],
};
