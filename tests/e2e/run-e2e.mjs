import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStaticServer } from './static-server.mjs';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const playwrightCliPath = path.resolve(ROOT_DIR, 'node_modules/@playwright/test/cli.js');

const server = createStaticServer();
let child = null;

function stopServer() {
  server.closeAllConnections?.();
  server.close();
}

function handleSignal(sig) {
  if (child && !child.killed) {
    child.kill(sig);
  }
  stopServer();
  process.exit(1);
}

process.on('SIGINT', () => handleSignal('SIGINT'));
process.on('SIGTERM', () => handleSignal('SIGTERM'));

server.listen(0, '127.0.0.1', () => {
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : 4173;
  const baseURL = `http://127.0.0.1:${port}`;

  child = spawn(process.execPath, [playwrightCliPath, 'test', ...process.argv.slice(2)], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: { ...process.env, PW_BASE_URL: baseURL }
  });

  child.on('error', (err) => {
    console.error(err);
    stopServer();
    process.exit(1);
  });

  child.on('close', (code) => {
    stopServer();
    process.exit(code ?? 1);
  });
});
