import { defineConfig } from "prisma";

export default defineConfig({
  client: {
    output: "./src/generated/prisma",
    adapter: "mysql",
    url: process.env.DATABASE_URL,
  },
});
