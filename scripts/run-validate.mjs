import { spawnSync } from 'node:child_process';

const hasPwsh = spawnSync('pwsh', ['-NoProfile', '-Command', 'exit 0'], { stdio: 'ignore' }).status === 0;
const shell = hasPwsh ? 'pwsh' : 'powershell';
const args = hasPwsh
  ? ['-NoProfile', '-File', './validate.ps1']
  : ['-ExecutionPolicy', 'Bypass', '-File', './validate.ps1'];

const res = spawnSync(shell, args, { stdio: 'inherit' });
process.exit(res.status ?? 1);
