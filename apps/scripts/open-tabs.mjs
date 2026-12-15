import { exec } from "node:child_process";

const URLS = ["http://localhost:3000", "http://127.0.0.1:8000/docs"];
const TIMEOUT_MS = 60_000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitFor(url) {
  const deadline = Date.now() + TIMEOUT_MS;
  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return true;
    } catch {
      await sleep(500);
    }
  }
  return false;
}

function openInChrome(url) {
  const commands = {
    win32: [`start "" chrome "${url}"`, `start "" "${url}"`],
    darwin: [`open -a "Google Chrome" "${url}"`, `open "${url}"`],
    linux: [`google-chrome "${url}"`, `xdg-open "${url}"`],
  };
  const [chrome, fallback] = commands[process.platform] ?? commands.linux;
  exec(chrome, (error) => {
    if (error) exec(fallback);
  });
}

for (const url of URLS) {
  if (await waitFor(url)) openInChrome(url);
  else console.error(`Pas de réponse de ${url} après ${TIMEOUT_MS / 1000} s`);
}
