const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const logger = require("./utils/log");
const config = require("./config.json");

const MAX_RESTARTS = 5;
const BASE_DELAY_MS = 5000;
const STABLE_RUNTIME_MS = 60_000;

let child = null;
let restartCount = 0;
let restartTimer = null;
let stopping = false;

function prepareAppState() {
  const appStatePath = path.resolve(
    __dirname,
    config.APPSTATEPATH || "appstate.json"
  );

  if (process.env.APPSTATE_JSON) {
    let appState;

    try {
      appState = JSON.parse(process.env.APPSTATE_JSON);
    } catch {
      throw new Error("APPSTATE_JSON must contain valid JSON.");
    }

    if (!Array.isArray(appState)) {
      throw new Error("APPSTATE_JSON must be a JSON array of Facebook cookies.");
    }

    fs.mkdirSync(path.dirname(appStatePath), { recursive: true });
    fs.writeFileSync(appStatePath, JSON.stringify(appState), { mode: 0o600 });
    logger("AppState loaded from the protected environment variable.", "[ Starting ]");
    return;
  }

  if (!fs.existsSync(appStatePath)) {
    throw new Error(
      "No appstate file found. Add APPSTATE_JSON as a protected Vercel environment variable."
    );
  }
}

function startBot() {
  if (stopping) return;

  const startedAt = Date.now();
  logger("Starting Mirai worker...", "[ Starting ]");

  child = spawn(
    process.execPath,
    ["--trace-warnings", "--async-stack-traces", path.join(__dirname, "mirai.js")],
    {
      cwd: __dirname,
      stdio: "inherit",
      shell: false
    }
  );

  child.on("error", (error) => {
    logger(`Unable to start Mirai worker: ${error.message}`, "error");
  });

  child.on("close", (code, signal) => {
    child = null;

    if (stopping) {
      process.exitCode = code ?? 0;
      return;
    }

    if (Date.now() - startedAt >= STABLE_RUNTIME_MS) {
      restartCount = 0;
    }

    if (restartCount >= MAX_RESTARTS) {
      logger("Maximum restart attempts reached. Worker remains stopped.", "error");
      process.exitCode = code || 1;
      return;
    }

    restartCount += 1;
    const delay = Math.min(BASE_DELAY_MS * restartCount, 30_000);

    logger(
      `Worker exited (code: ${code}, signal: ${signal || "none"}). Restart ${restartCount}/${MAX_RESTARTS} in ${delay}ms.`,
      "warn"
    );

    restartTimer = setTimeout(startBot, delay);
  });
}

function shutdown(signal) {
  if (stopping) return;
  stopping = true;

  if (restartTimer) clearTimeout(restartTimer);

  if (!child) {
    process.exit(0);
    return;
  }

  child.kill(signal);

  const forceExitTimer = setTimeout(() => {
    if (child) child.kill("SIGKILL");
    process.exit(1);
  }, 10_000);

  forceExitTimer.unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

try {
  prepareAppState();
  startBot();
} catch (error) {
  logger(error.message, "error");
  process.exit(1);
}
