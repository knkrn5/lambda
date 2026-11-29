/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "lambda",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      providers: { aws: { profile: "sst" } },
    };
  },
  async run() {
    const fn = new sst.aws.Function("Hello", {
      handler: "src/index.handler",
      url: true,
      architecture: "arm64",
    });

    return { url: fn.url };
  },
});
