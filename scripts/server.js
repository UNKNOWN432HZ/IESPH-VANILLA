const http = require('http');
const fs = require('fs');
const path = require('path');

const isDist = process.argv.includes('--dist') || process.env.SERVE_DIST === 'true';
const PORT = process.env.PORT || (isDist ? 8080 : 3000);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const ROOT = isDist ? path.join(PROJECT_ROOT, 'dist') : PROJECT_ROOT;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
    let safeUrl = decodeURI(req.url.split('?')[0]);
    if (safeUrl === '/') safeUrl = '/index.html';

    let filePath = path.join(ROOT, safeUrl);

    // Seguridad básica contra path traversal
    if (!filePath.startsWith(ROOT)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Acceso denegado');
    }

    // Resolución resiliente de rutas (directorios a index.html y URLs limpias sin .html)
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        const dirIndex = path.join(filePath, 'index.html');
        if (fs.existsSync(dirIndex)) {
            filePath = dirIndex;
        }
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
        filePath = filePath + '.html';
    }

    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('404 Recurso no encontrado');
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, {
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*'
        });

        const stream = fs.createReadStream(filePath);
        stream.pipe(res);
    });
});

server.listen(PORT, () => {
    const mode = isDist ? 'Producción (dist)' : 'Desarrollo';
    console.log(`[IESPH Server] Servidor local (${mode}) listo en: http://localhost:${PORT}`);
});
