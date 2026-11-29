import nextra from "nextra";
import { remarkMermaid } from "@theguild/remark-mermaid";

const withNextra = nextra({
  latex: true,
  search: {
    codeblocks: false,
  },
  defaultShowCopyCode: true,
  mdxOptions: {
    remarkPlugins: [remarkMermaid],
  },
});

export default withNextra({
  output: "export",
  assetPrefix:
    process.env.VERCEL_ENV === "production"
      ? "https://docs.aligntrue.dev"
      : undefined,
  reactStrictMode: true,
  // Transpile workspace packages that export TypeScript source directly
  // Required for @aligntrue/ui-base which has no build step
  transpilePackages: ["@aligntrue/ui-base"],
  experimental: {
    mdxRs: false,
  },
});
