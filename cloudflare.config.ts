import { bindings, defineConfig } from "@cloudflare/config/public";

export default defineConfig({
  accountId: "dbd1c03c79e062ef687c617f98ae5915",
  worker: {
    name: "yektaenergykardo",
    compatibilityDate: "2026-11-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    assets: {
      notFoundHandling: "404-page",
      runWorkerFirst: ["/webmail", "/webmail/*", "/api/*"],
    },
    domains: ["yektaenergykardo.ir", "www.yektaenergykardo.ir"],
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        name: "yektaenergykardo-mail",
        id: "af1a738e-524b-4bfb-8f37-81313ca96685",
      }),
      EMAIL: bindings.sendEmail(),
      SESSION: bindings.kv({
        id: "f10ac834c78745c8bf6754a2f8c29b7c",
      }),
      MAIL_DOMAIN: bindings.text("yektaenergykardo.ir"),
      DEFAULT_MAILBOX: bindings.text("info@yektaenergykardo.ir"),
    },
  },
});
