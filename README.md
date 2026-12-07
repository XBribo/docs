# CS2 Bot Docs

VitePress guides for BotController, BotHider and BotVision.

## Local preview

```sh
npm ci
npm run docs:dev
```

English pages live in `site/`. Chinese pages live in `site/zh/`.

## GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**. A push to `main` builds and deploys the site. The workflow reads the site path from Pages.

The theme uses the [Geode Docs](https://github.com/geode-sdk/docs) palette. Its [MIT license](site/.vitepress/theme/geode/LICENSE) is included.
