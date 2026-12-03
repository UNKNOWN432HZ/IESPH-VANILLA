const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const errors = [];

function checkExists(relPath, context) {
    const clean = relPath.split('#')[0].split('?')[0].replace(/^\/+/, '');
    if (!clean) return;
    const full = path.join(ROOT, clean);
    if (!fs.existsSync(full)) {
        errors.push(`[MISSING] ${relPath} (referenciado en ${context})`);
    }
}

function walkHtmlFiles() {
    const files = [path.join(ROOT, 'index.html')];
    for (const dir of ['pages', 'components']) {
        const dirPath = path.join(ROOT, dir);
        if (!fs.existsSync(dirPath)) continue;
        for (const entry of fs.readdirSync(dirPath)) {
            if (entry.endsWith('.html')) {
                files.push(path.join(dirPath, entry));
            }
        }
    }
    return files;
}

const htmlFiles = walkHtmlFiles();

for (const filePath of htmlFiles) {
    const rel = path.relative(ROOT, filePath).replace(/\\/g, '/');
    const content = fs.readFileSync(filePath, 'utf-8');

    // 1. Verificar data-include
    for (const match of content.matchAll(/data-include="([^"]+)"/g)) {
        checkExists(match[1], rel);
    }

    // 2. Verificar enlaces internos a HTML/assets locales
    for (const match of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const target = match[1].trim();
        if (!target || target.startsWith('http') || target.startsWith('mailto:') || target.startsWith('tel:') || target.startsWith('#') || target.startsWith('javascript:')) {
            continue;
        }
        let resolvedRel = target;
        if (!target.startsWith('/')) {
            const baseDir = path.dirname(filePath);
            const absTarget = path.resolve(baseDir, target.split('#')[0].split('?')[0]);
            resolvedRel = path.relative(ROOT, absTarget).replace(/\\/g, '/');
        }
        checkExists(resolvedRel, rel);
    }
}

// 3. Verificar fuentes Flaticon, estilos compilados, datos y SEO básico
for (const reqFile of ['css/styles.css', 'src/styles/flaticon.css', 'src/styles/flaticon2.css', 'src/styles/aviso-plane.css', 'assets/data/avisos.json', 'fonts/flaticon.woff2', 'fonts/flaticon2.woff2', 'robots.txt', 'sitemap.xml']) {
    checkExists(reqFile, 'estructura base');
}

// 3b. Validar JSON de avisos y sus archivos locales
const avisosPath = path.join(ROOT, 'assets', 'data', 'avisos.json');
if (fs.existsSync(avisosPath)) {
    try {
        const aviso = JSON.parse(fs.readFileSync(avisosPath, 'utf-8'));
        if (aviso.tipo && !['aviso', 'completo', 'imagen', 'pdf'].includes(aviso.tipo)) {
            errors.push(`[INVALID TIPO] assets/data/avisos.json: tipo="${aviso.tipo}" debe ser aviso, imagen o pdf`);
        }
        if (aviso.imagen && !aviso.imagen.startsWith('http')) {
            checkExists(aviso.imagen, 'assets/data/avisos.json');
        }
        if (aviso.pdf && !aviso.pdf.startsWith('http')) {
            checkExists(aviso.pdf, 'assets/data/avisos.json');
        }
        const redirectUrl = aviso.url_redireccion || aviso.url;
        if (redirectUrl && redirectUrl.startsWith('/')) {
            checkExists(redirectUrl, 'assets/data/avisos.json');
        }
    } catch (err) {
        errors.push(`[INVALID JSON] assets/data/avisos.json: ${err.message}`);
    }
}

// 4. Si existe dist/, validar que esté completo (incluidas fuentes, avisos y SEO)
if (fs.existsSync(path.join(ROOT, 'dist'))) {
    for (const distReq of ['dist/index.html', 'dist/css/bundle.min.css', 'dist/js/bundle.min.js', 'dist/fonts/flaticon.woff2', 'dist/fonts/flaticon2.woff2', 'dist/assets/data/avisos.json', 'dist/robots.txt', 'dist/sitemap.xml']) {
        checkExists(distReq, 'build dist/');
    }
}

if (errors.length > 0) {
    console.error(`\n[VALIDATE] Se encontraron ${errors.length} error(es):\n` + errors.map(e => ' - ' + e).join('\n'));
    process.exit(1);
}

console.log(`[VALIDATE] OK — ${htmlFiles.length} archivos HTML, includes, enlaces locales, assets y fuentes verificados sin errores.`);
