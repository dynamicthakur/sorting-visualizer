# Sorting Visualizer

A static page that animates bubble, selection, insertion, merge, quick and heap
sort. No build step — `index.html` loads the scripts directly.

## Run it

```bash
npm install
npm run serve   # http://127.0.0.1:5173
```

## Tests

End-to-end tests run with Playwright against the served page; the test runner
starts the static server itself.

```bash
npx playwright install chromium   # once, unless a Chromium is already present
npm test
```

If Chromium is preinstalled somewhere else (some sandboxes ship one), point at
it with `CHROMIUM_PATH=/path/to/chrome` and skip `playwright install`.

## Playwright MCP

`.mcp.json` registers the [Playwright MCP](https://github.com/microsoft/playwright-mcp)
server so an MCP client (e.g. Claude Code) can drive a browser against the page.
It reads the same `CHROMIUM_PATH` override, defaulting to the sandbox Chromium
path — set that variable, or drop the `--executable-path` flag, when running
locally with browsers installed by Playwright.
