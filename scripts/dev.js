const { spawn } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const tailwindBin = path.join(
    ROOT,
    'node_modules',
    '.bin',
    process.platform === 'win32' ? 'tailwindcss.cmd' : 'tailwindcss'
);

console.log('[DEV] Iniciando servidor web local y compilador Tailwind CSS (--watch)...\n');

const serverProc = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    cwd: ROOT,
    stdio: 'inherit'
});

const tailwindProc = spawn(
    tailwindBin,
    ['-i', './src/input.css', '-o', './css/styles.css', '--watch'],
    {
        cwd: ROOT,
        stdio: 'inherit',
        shell: process.platform === 'win32'
    }
);

function shutdown(signal) {
    if (serverProc && !serverProc.killed) serverProc.kill(signal);
    if (tailwindProc && !tailwindProc.killed) tailwindProc.kill(signal);
    process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

serverProc.on('exit', (code) => {
    if (tailwindProc && !tailwindProc.killed) tailwindProc.kill();
    process.exit(code || 0);
});

tailwindProc.on('exit', (code) => {
    if (code && code !== 0) {
        console.error(`[DEV] Tailwind CSS watcher finalizó con código ${code}.`);
    }
});
