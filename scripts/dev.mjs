import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const phpCandidates = ['C:\\xampp\\php\\php.exe', 'php'];
const phpBin = phpCandidates.find((bin) => bin === 'php' || fs.existsSync(bin));

let phpProc = null;
if (phpBin) {
  phpProc = spawn(phpBin, ['-S', '127.0.0.1:8090', '-t', rootDir], {
    cwd: rootDir,
    stdio: 'inherit',
  });
  phpProc.on('error', () => {
    console.warn('[dev] PHP server could not start; frontend will use static fallback data.');
  });
}

const viteBin = path.join(rootDir, 'node_modules', '.bin', process.platform === 'win32' ? 'vite.cmd' : 'vite');
const viteProc = spawn(viteBin, [], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

const shutdown = (code = 0) => {
  if (phpProc && !phpProc.killed) {
    phpProc.kill();
  }
  if (viteProc && !viteProc.killed) {
    viteProc.kill();
  }
  process.exit(code);
};

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
viteProc.on('exit', (code) => shutdown(code ?? 0));
