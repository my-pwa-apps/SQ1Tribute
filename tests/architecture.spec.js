const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');

test('update notices distinguish first installation from an existing controlled release', async () => {
    for (const hadController of [false, true]) {
        const callbacks = {};
        let notices = 0;
        const worker = {
            state: 'installing',
            addEventListener: (name, handler) => { callbacks[name] = handler; }
        };
        const registration = {
            installing: worker,
            addEventListener: (name, handler) => { callbacks[name] = handler; }
        };
        const serviceWorker = {
            controller: hadController ? {} : null,
            register: async () => registration
        };
        const context = {
            navigator: { serviceWorker },
            window: { addEventListener: (name, handler) => { callbacks[name] = handler; } },
            console
        };
        vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../js/register-sw.js'), 'utf8'), context);
        context.showUpdateBanner = () => { notices++; };
        await callbacks.load();
        callbacks.updatefound();
        serviceWorker.controller = worker;
        worker.state = 'installed';
        callbacks.statechange();
        expect(notices).toBe(hadController ? 1 : 0);
    }
});

test('content validator rejects an unreachable score contract', () => {
    const result = spawnSync(process.execPath, ['-e',
        'require("./js/content.js").game.maxScore = 1000000; require("./tools/validate_content.js");'
    ], { cwd: path.join(__dirname, '..'), encoding: 'utf8' });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('advertises unreachable points');
});

test('service worker retains cache writes for navigation and assets', async () => {
    for (const pathname of ['/index.html', '/js/engine.js']) {
        const handlers = {};
        const lifetime = [];
        let response;
        let written = false;
        const networkResponse = { status: 200, type: 'basic', clone: () => 'cached body' };
        vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../serviceworker.js'), 'utf8'), {
            self: {
                location: { origin: 'https://game.example' },
                addEventListener: (name, handler) => { handlers[name] = handler; }
            },
            caches: {
                match: async () => null,
                open: async () => ({ put: async () => { written = true; } })
            },
            fetch: async () => networkResponse,
            URL, Response, AbortController, setTimeout, clearTimeout
        });
        handlers.fetch({
            request: { method: 'GET', url: `https://game.example${pathname}` },
            respondWith: (pending) => { response = pending; },
            waitUntil: (pending) => lifetime.push(pending)
        });
        expect(await response).toBe(networkResponse);
        expect(lifetime).toHaveLength(1);
        await Promise.all(lifetime);
        expect(written).toBe(true);
    }
});

test('service worker recovers cached navigation on server errors', async () => {
    for (const status of [500, 503]) {
        const handlers = {};
        let response;
        const context = {
            self: {
                location: { origin: 'https://game.example' },
                addEventListener: (name, handler) => { handlers[name] = handler; }
            },
            caches: { match: async () => new Response('cached game') },
            fetch: async () => new Response('server unavailable', { status }),
            URL, Response, AbortController, setTimeout, clearTimeout
        };
        vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../serviceworker.js'), 'utf8'), context);
        handlers.fetch({
            request: { method: 'GET', url: 'https://game.example/index.html' },
            respondWith: (pending) => { response = pending; },
            waitUntil() {}
        });
        const result = await response;
        expect(result.status, `HTTP ${status}`).toBe(200);
        expect(await result.text()).toBe('cached game');
    }
});

// The game has no bundler, so its module boundaries are enforced by load order
// and a registry rather than by imports. These tests assert the contract holds
// at runtime, which a static check cannot prove.

test.describe('module architecture', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
    });

    test('every room module registers through the registry', async ({ page }) => {
        const result = await page.evaluate(() => ({
            moduleCount: window.StarSweeper._roomModules.length,
            roomIds: Object.keys(window.engine.rooms).sort()
        }));

        expect(result.moduleCount).toBeGreaterThanOrEqual(4);
        expect(result.roomIds).toEqual([
            'broom_closet', 'cantina', 'cave', 'corridor', 'desert',
            'docking_bay', 'draknoid_brig', 'draknoid_ship', 'engine_room',
            'outpost', 'pod_bay', 'science_lab', 'shop'
        ]);
    });

    test('the shared art module is loaded before any room needs it', async ({ page }) => {
        const missing = await page.evaluate(() => [
            'ditherRect', 'stars', 'metalWall', 'perspectiveFloor', 'sceneFont',
            'alarmGlow', 'alarmLight', 'gradientRect', 'drawEscapePod',
            'drawShuttleCraft', 'drawFreighter', 'drawComputerTerminal',
            'drawFireEffect', 'drawPlayerBody', 'drawPlayerSleeping'
        ].filter((name) => typeof window[name] !== 'function'));

        expect(missing).toEqual([]);
    });

    test('every registered room can be entered and drawn', async ({ page }) => {
        await page.keyboard.press('e');
        const failures = await page.evaluate(() => {
            const e = window.engine;
            const broken = [];
            for (const id of Object.keys(e.rooms)) {
                try {
                    e.goToRoom(id, 320, 330);
                    e.roomTransition = 0;
                    e.render();
                } catch (err) {
                    broken.push(`${id}: ${err.message}`);
                }
            }
            return broken;
        });

        expect(failures).toEqual([]);
    });

    test('destroy() detaches listeners and stops the render loop', async ({ page }) => {
        const result = await page.evaluate(async () => {
            const e = window.engine;
            const attached = e._listeners.length;
            e.destroy();
            const before = e.animTimer;
            await new Promise((resolve) => setTimeout(resolve, 250));
            return {
                attached,
                remaining: e._listeners.length,
                loopRunning: e._loopRunning,
                advanced: e.animTimer !== before,
                globalCleared: window.engine === undefined
            };
        });

        expect(result.attached).toBeGreaterThan(10);
        expect(result.remaining).toBe(0);
        expect(result.loopRunning).toBe(false);
        expect(result.advanced).toBe(false);
        expect(result.globalCleared).toBe(true);
    });
});
