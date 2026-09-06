const { test, expect } = require('@playwright/test');
const { spawn, spawnSync } = require('node:child_process');
const path = require('node:path');
const { buildRelease } = require('../tools/package_release');

test('cache version validation fails closed except for an explicit initial push', () => {
    const guard = path.resolve('tools/check_sw_version.js');
    const missing = spawnSync(process.execPath, [guard, 'refs/heads/missing-release-base-test'], { encoding: 'utf8' });
    expect(missing.status).toBe(1);
    expect(missing.stderr).toContain('required base');
    const initial = spawnSync(process.execPath, [guard, '0'.repeat(40)], { encoding: 'utf8' });
    expect(initial.status).toBe(0);
    expect(initial.stdout).toContain('initial push');
});

test('release package excludes development files and starts offline with security headers', async ({ page, context, request, browserName }) => {
    const output = buildRelease();
    const server = spawn(process.execPath, [path.resolve('tools/serve.js'), '0', output], { stdio: ['ignore', 'pipe', 'pipe'] });
    const exited = new Promise(resolve => server.once('exit', resolve));
    try {
        const url = await new Promise((resolve, reject) => {
            const deadline = setTimeout(() => reject(new Error('Release server startup timed out')), 10000);
            server.once('error', error => { clearTimeout(deadline); reject(error); });
            server.once('exit', code => { clearTimeout(deadline); reject(new Error(`Release server exited ${code}`)); });
            server.stdout.on('data', chunk => {
                const match = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
                if (match) { clearTimeout(deadline); resolve(match[0]); }
            });
        });
        for (const file of ['README.md', 'BACKLOG.md', 'package.json', 'tests/game.spec.js', 'tools/serve.js']) {
            expect((await request.get(`${url}/${file}`)).status(), file).toBe(404);
        }
        const response = await page.goto(url);
        expect(response.headers()['x-content-type-options']).toBe('nosniff');
        expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
        await page.waitForFunction(() => !!window.engine && !!navigator.serviceWorker.controller);
        expect(await page.evaluate(() => Object.keys(window.engine.rooms).length)).toBe(13);
        server.kill();
        await exited;
        if (browserName !== 'webkit') await context.setOffline(true);
        await page.reload();
        await page.waitForFunction(() => !!window.engine);
        await expect(page.locator('#game-canvas')).toBeVisible();
        expect(await page.evaluate(() => Object.keys(window.engine.rooms).length)).toBe(13);
    } finally {
        await context.setOffline(false);
        server.kill();
        await exited;
    }
});