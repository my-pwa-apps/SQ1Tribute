const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function buildRelease() {
    const root = path.resolve(__dirname, '..');
    const source = fs.readFileSync(path.join(root, 'serviceworker.js'), 'utf8');
    const { assets, version } = vm.runInNewContext(`${source}\n({ assets: ASSETS, version: VERSION })`,
        { self: { addEventListener() {} } }, { timeout: 1000 });
    const files = [...new Set([
        ...assets.map(asset => asset === './' ? 'index.html' : asset.replace(/^\.\//, '')),
        'serviceworker.js', '_headers', 'LICENSE', 'js/vendor/THREE-LICENSE.txt', 'fonts/VT323-OFL.txt'
    ])].sort();
    for (const file of files) {
        if (path.isAbsolute(file) || file.split(/[\\/]/).includes('..') || !fs.statSync(path.join(root, file)).isFile()) {
            throw new Error(`Invalid release asset: ${file}`);
        }
    }
    const output = path.join(root, 'dist');
    if (fs.existsSync(output)) {
        if (!fs.existsSync(path.join(output, 'release-manifest.json'))) {
            throw new Error('dist exists without a release manifest; refusing to replace unrelated output.');
        }
        fs.rmSync(output, { recursive: true });
    }
    fs.mkdirSync(output, { recursive: true });
    for (const file of files) {
        const destination = path.join(output, file);
        fs.mkdirSync(path.dirname(destination), { recursive: true });
        fs.copyFileSync(path.join(root, file), destination);
    }
    fs.writeFileSync(path.join(output, 'release-manifest.json'), JSON.stringify({ version, files }, null, 2) + '\n');
    console.log(`Packaged ${version}: ${files.length} runtime/license files in ${output}`);
    return output;
}

if (require.main === module) buildRelease();
module.exports = { buildRelease };