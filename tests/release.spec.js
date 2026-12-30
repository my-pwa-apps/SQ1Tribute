const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(navigator, 'xr', {
            configurable: true,
            value: { isSessionSupported: async () => true }
        });
    });
    await page.goto('/?visual-test');
    await page.waitForFunction(() => window.engine?.vr?.supported);
});

for (const failure of ['requestSession', 'setSession', 'requestReferenceSpace']) {
    test(`VR cleans up after ${failure} rejection`, async ({ page }) => {
        const result = await page.evaluate(async (failure) => {
            const vr = window.engine.vr;
            const originalCanvas = window.engine.canvas;
            const originalVisibility = window.engine.playerVisible;
            let endCalls = 0;
            const session = {
                addEventListener() {},
                async end() { endCalls++; },
                async requestReferenceSpace() {
                    if (failure === 'requestReferenceSpace') throw new Error('injected failure');
                    return {};
                }
            };
            navigator.xr.requestSession = async () => {
                if (failure === 'requestSession') throw new Error('injected failure');
                return session;
            };
            vr._initScene = () => true;
            vr.renderer = {
                xr: {
                    async setSession() {
                        if (failure === 'setSession') throw new Error('injected failure');
                    },
                    setReferenceSpace() {}
                },
                setAnimationLoop() {}
            };
            await vr.enter();
            return {
                endCalls, sessionCleared: vr.session === null, starting: vr.starting,
                restored: window.engine.canvas === originalCanvas &&
                    window.engine.playerVisible === originalVisibility && !window.engine.vrActive
            };
        }, failure);
        expect(result).toEqual({
            endCalls: failure === 'requestSession' ? 0 : 1,
            sessionCleared: true, starting: false, restored: true
        });
    });
}

for (const stage of ['requestSession', 'setSession', 'requestReferenceSpace']) {
    test(`VR destroy cancels pending ${stage} and duplicate entry`, async ({ page }) => {
        const result = await page.evaluate(async (stage) => {
            const vr = window.engine.vr;
            let release;
            let reached;
            const pending = new Promise(resolve => { release = resolve; });
            const boundary = new Promise(resolve => { reached = resolve; });
            const pause = async name => {
                if (stage === name) { reached(); await pending; }
            };
            let requests = 0;
            let endCalls = 0;
            const session = {
                addEventListener() {},
                async end() { endCalls++; },
                async requestReferenceSpace() { await pause('requestReferenceSpace'); return {}; }
            };
            navigator.xr.requestSession = async () => {
                requests++;
                await pause('requestSession');
                return session;
            };
            vr._initScene = () => true;
            vr.renderer = {
                xr: { async setSession() { await pause('setSession'); }, setReferenceSpace() {} },
                setAnimationLoop() {}, dispose() {}, domElement: { remove() {} }
            };
            const startup = vr.enter();
            await boundary;
            await vr.enter();
            vr.destroy();
            release();
            await startup;
            await vr.enter();
            return {
                requests, endCalls, sessionCleared: vr.session === null,
                rendererCleared: vr.renderer === null, active: !!window.engine.vrActive,
                button: !!document.getElementById('btn-vr')
            };
        }, stage);
        expect(result).toEqual({ requests: 1, endCalls: 1, sessionCleared: true,
            rendererCleared: true, active: false, button: false });
    });
}

test('destroy during VR capability discovery cannot recreate the launch button', async ({ page }) => {
    const result = await page.evaluate(async () => {
        const vr = window.engine.vr;
        let release;
        navigator.xr.isSessionSupported = () => new Promise(resolve => { release = resolve; });
        const discovery = vr._checkSupport();
        vr.destroy();
        release(true);
        await discovery;
        return !!document.getElementById('btn-vr');
    });
    expect(result).toBe(false);
});

for (const clock of [0, 3600000]) {
    test(`guard defeat survives fresh-page restore from clock ${clock}`, async ({ page }) => {
        await page.evaluate(clock => {
            const engine = window.engine;
            engine.titleScreen = false;
            engine.goToRoom('draknoid_ship', 200, 310);
            engine.animTimer = clock;
            engine.addToInventory('pulsar_ray');
            const room = engine.rooms.draknoid_ship;
            room.hotspots.find(hotspot => hotspot.name === 'Draknoid Guard').use(engine);
            room.onUpdate(engine, 1000);
            engine.saveGame(0);
        }, clock);
        await page.reload();
        await page.waitForFunction(() => !!window.engine?.rooms.draknoid_ship);
        const result = await page.evaluate(() => {
            const engine = window.engine;
            engine.loadGame(0);
            const room = engine.rooms.draknoid_ship;
            const elapsed = engine.getCounter('guard_shoot_elapsed');
            room.onUpdate(engine, 6499);
            const premature = !!engine.getFlag('guard_anim_done');
            room.onUpdate(engine, 1);
            return { elapsed, premature, done: engine.getFlag('guard_anim_done'), score: engine.score };
        });
        expect(result).toEqual({ elapsed: 1000, premature: false, done: true, score: 25 });
    });
}

test('legacy guard timestamp settles on restore without changing score', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        const data = engine.getSaveData();
        Object.assign(data, { currentRoomId: 'draknoid_ship', score: 25,
            flags: { guard_defeated: true, guard_shoot_start: 3600000 } });
        localStorage.setItem(engine.getSaveKey(0), JSON.stringify(data));
        engine.loadGame(0);
        return { done: engine.getFlag('guard_anim_done'), score: engine.score };
    });
    expect(result).toEqual({ done: true, score: 25 });
});

test('invalid save details are rejected before game state changes', async ({ page }) => {
    const unchanged = await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        const baseline = engine.getSaveData();
        const malformed = [
            { flags: { credits_amount: '50' } },
            { flags: { field_down: 'false' } },
            { flags: { nested: { unexpected: true } } },
            { itemNames: { credits: { name: 'x'.repeat(129), description: 'bad' } } },
            { dialogChoices: { bartender: { greeting_0: {} } } },
            { padding: 'x'.repeat(262145) }
        ];
        return malformed.map(changes => {
            localStorage.setItem(engine.getSaveKey(0), JSON.stringify({ ...baseline, score: 100,
                currentRoomId: 'desert', ...changes }));
            engine.loadGame(0);
            return engine.score === baseline.score && engine.currentRoomId === baseline.currentRoomId &&
                JSON.stringify(engine.flags) === JSON.stringify(baseline.flags);
        });
    });
    expect(unchanged).toEqual(Array(6).fill(true));
});

test('legacy saves reset metadata, deduplicate inventory and clear held movement', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        const data = engine.getSaveData();
        delete data.itemNames;
        data.inventory = ['keycard', 'keycard', '__proto__', 'unknown'];
        engine.items.credits.name = 'Buckazoids (10)';
        engine.keysDown.ArrowRight = true;
        localStorage.setItem(engine.getSaveKey(0), JSON.stringify(data));
        engine.loadGame(0);
        const loaded = { inventory: [...engine.inventory], name: engine.items.credits.name,
            heldKeys: Object.keys(engine.keysDown) };
        engine.items.credits.name = 'Buckazoids (50)';
        engine.restart();
        return { loaded, restartedName: engine.items.credits.name };
    });
    expect(result).toEqual({ loaded: { inventory: ['keycard'], name: 'Buckazoids', heldKeys: [] },
        restartedName: 'Buckazoids' });
});

test('dialogue identities survive option reordering and legacy migration', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        const dialog = engine.dialogs.bartender;
        const topic = dialog.topics[0];
        const allIdentified = Object.values(engine.dialogs).every(dialog => dialog.topics.every(topic =>
            topic.options.every(option => option.id && Number.isInteger(option.legacyIndex)) &&
            new Set(topic.options.map(option => option.id)).size === topic.options.length));
        engine.restoreDialogChoices({ bartender: { greeting_0: true } });
        const saved = engine.getSaveData().dialogChoices;
        topic.options.reverse();
        engine.restoreDialogChoices(saved);
        engine.startDialog('bartender');
        engine.activeDialog.phase = 'options';
        engine._showDialogOptions();
        const hiddenAfterReorder = !engine.activeDialog.visibleOptions.some(option => option.text.includes('What is this place'));
        engine.restoreDialogChoices({ bartender: { greeting_0: true } });
        return { allIdentified, saved, hiddenAfterReorder,
            migrated: dialog.chosenOptions['greeting:place'] === true };
    });
    expect(result.allIdentified).toBe(true);
    expect(result.saved.bartender).toEqual({ 'greeting:place': true });
    expect(result.hiddenAfterReorder).toBe(true);
    expect(result.migrated).toBe(true);
});

test('native text input and focused dialog buttons own keyboard activation', async ({ page }) => {
    await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        engine.textWindow = null;
        engine.setInterfaceMode('classic');
        const input = document.createElement('input');
        input.id = 'native-input-test';
        document.body.append(input);
        input.focus();
    });
    await page.keyboard.type('look');
    await expect(page.locator('#native-input-test')).toHaveValue('look');
    expect(await page.evaluate(() => window.engine.commandLine)).toBe('');
    await page.evaluate(() => {
        document.getElementById('native-input-test').remove();
        const engine = window.engine;
        engine.registerDialog({ id: 'ownership', startTopic: 'greeting', topics: [{
            id: 'greeting', options: [
                { text: 'First', action: () => { window.chosenOption = 1; }, endDialog: true },
                { text: 'Second', action: () => { window.chosenOption = 2; }, endDialog: true }
            ]
        }] });
        engine.startDialog('ownership');
        document.querySelectorAll('#dialog-accessibility-options button')[1].focus();
    });
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => window.chosenOption)).toBe(2);
});

test('dialog arrows do not leak into movement keys', async ({ page }) => {
    await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('cantina', 320, 310);
        engine.keysDown.ArrowLeft = true;
        engine.startDialog('bartender');
        engine.activeDialog.phase = 'options';
        engine._showDialogOptions();
    });
    await page.keyboard.down('ArrowDown');
    expect(await page.evaluate(() => Object.keys(window.engine.keysDown))).toEqual([]);
    await page.keyboard.up('ArrowDown');
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => window.engine.activeDialog)).toBe(null);
});

test('puddle GET is consistent across pointer boundaries while explicit DRINK stays fatal', async ({ page }) => {
    await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        engine.setInterfaceMode('enhanced');
        engine.setAction('get');
        engine.textWindow = null;
    });
    for (const groundY of [325, 330, 331, 336, 340]) {
        await page.evaluate(() => { window.engine.textWindow = null; });
        const box = await page.locator('#game-canvas').boundingBox();
        await page.mouse.click(box.x + box.width * 140 / 640, box.y + box.height * groundY / 400);
        expect(await page.evaluate(() => window.engine.dead)).toBe(false);
        expect(await page.evaluate(() => window.engine.message)).toContain('scoop');
    }
    for (const command of ['get puddle', 'get purple puddle', 'touch puddle', 'touch drink puddle']) {
        await page.evaluate(command => {
            window.engine.textWindow = null;
            window.engine.executeParserCommand(command);
        }, command);
        expect(await page.evaluate(() => window.engine.dead)).toBe(false);
    }
    await page.evaluate(() => {
        window.engine.textWindow = null;
        window.engine.executeParserCommand('drink purple puddle');
    });
    expect(await page.evaluate(() => window.engine.dead)).toBe(true);
    await page.keyboard.press('r');
    expect(await page.evaluate(() => window.engine.dead)).toBe(false);
});

test('conditional narration matches recovered supplies and alternate puzzle states', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        const messages = [];
        engine.showMessage = text => messages.push(text);
        engine.titleScreen = false;
        engine.setFlag('used_kit');
        engine.rooms.desert.hotspots.find(hotspot => hotspot.name === 'Rock Formation').onExit(engine);
        const water = messages.find(message => message.includes('emergency water'));
        engine.setFlag('entered_freighter');
        const breach = engine.rooms.docking_bay.hotspots.find(hotspot => hotspot.name === 'Hull Breach');
        breach.use(engine);
        const missingSupplies = messages.at(-1);
        engine.setFlag('pipz_gave_items');
        breach.use(engine);
        const missingManifest = messages.at(-1);
        engine.setFlag('got_manifest');
        breach.use(engine);
        const complete = messages.at(-1);
        engine.setFlag('guard_defeated');
        engine.setFlag('field_down');
        engine.setFlag('field_bypassed_without_cartridge');
        engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Console').look(engine);
        const consoleText = messages.at(-1);
        engine.setFlag('brig_cells_open');
        engine.rooms.draknoid_brig.hotspots.find(hotspot => hotspot.name === 'Cell Control Panel').look(engine);
        return { water, missingSupplies, missingManifest, complete, consoleText, cells: messages.at(-1) };
    });
    expect(result.water).toContain('emergency water');
    expect(result.missingSupplies).toContain('Ask her');
    expect(result.missingManifest).toContain('still on the ground');
    expect(result.complete).toContain('recovered');
    expect(result.consoleText).toContain('improvised');
    expect(result.consoleText).not.toContain('cartridge');
    expect(result.cells).toContain('released');
});

test('a keyboard-only player reaches victory with natural room cinematics', async ({ page }) => {
    test.setTimeout(180000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.waitForFunction(() => !!window.engine);
    await page.keyboard.press('c');
    const frame = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())));
    for (let advance = 0; advance < 40; advance++) {
        if (!await page.evaluate(() => !!window.engine.cutscene)) break;
        await page.keyboard.press('Space');
        await frame();
    }
    await page.waitForFunction(() => window.engine.currentRoomId === 'broom_closet' && !window.engine.cutscene);
    const clearText = async () => {
        for (let advance = 0; advance < 40; advance++) {
            if (!await page.evaluate(() => !!window.engine.textWindow)) return;
            await page.keyboard.press('Space');
            await frame();
        }
        throw new Error('Narration did not finish through keyboard input');
    };
    const command = async text => {
        await page.waitForFunction(() => !window.engine.cutscene && !window.engine.sequence);
        await clearText();
        await page.keyboard.type(text);
        await page.keyboard.press('Enter');
        await frame();
        expect(await page.evaluate(() => window.engine.dead), text).toBe(false);
    };
    const travel = async (exit, room) => {
        await command(`go ${exit}`);
        await page.waitForFunction(room => window.engine.currentRoomId === room && !window.engine.cutscene,
            room, { timeout: 20000 });
    };
    await command('get mop');
    await command('use mop handle on door');
    await travel('door', 'corridor');
    await command('get fallen crew member');
    await travel('science lab', 'science_lab');
    await command('get data cartridge');
    await travel('exit', 'corridor');
    await travel('escape pod bay', 'pod_bay');
    await command('get emergency locker');
    await travel('escape pod', 'desert');
    await travel('rock formation', 'cave');
    await command('get crystal formation');
    await travel('tunnel', 'outpost');
    await travel('trading post', 'shop');
    await command('use crystal on merchant');
    await command('use pulsar ray');
    await travel('exit', 'outpost');
    await travel('cantina', 'cantina');
    await command('talk bartender');
    await clearText();
    const aleOption = await page.evaluate(() => window.engine.activeDialog.visibleOptions
        .findIndex(option => option.text.includes('(10 buckazoids)')));
    expect(aleOption).toBeGreaterThanOrEqual(0);
    await page.keyboard.press(String(aleOption + 1));
    await clearText();
    await page.keyboard.press('Escape');
    await command('use keronian ale on alien pilot');
    await page.waitForFunction(() => window.engine.inventory.includes('nav_chip'), null, { timeout: 20000 });
    await travel('exit', 'outpost');
    await command('use nav chip on landing pad');
    await page.waitForFunction(() => window.engine.currentRoomId === 'draknoid_ship' && !window.engine.cutscene);
    await command('use pulsar ray on draknoid guard');
    await clearText();
    await page.waitForFunction(() => window.engine.getFlag('guard_anim_done'), null, { timeout: 12000 });
    await command('use data cartridge on console');
    await command('get quantum drive');
    await page.waitForFunction(() => window.engine.won, null, { timeout: 15000 });
    expect(errors).toEqual([]);
});

test('procedural rooms and cinematic samples use valid canvas colors and geometry', async ({ page }) => {
    await page.addInitScript(() => {
        window.drawErrors = [];
        const prototype = CanvasRenderingContext2D.prototype;
        for (const property of ['fillStyle', 'strokeStyle']) {
            const descriptor = Object.getOwnPropertyDescriptor(prototype, property);
            Object.defineProperty(prototype, property, {
                ...descriptor,
                set(value) {
                    if (typeof value === 'string' && !CSS.supports('color', value)) {
                        window.drawErrors.push(`${window.drawContext}: ${property}=${value}`);
                    }
                    descriptor.set.call(this, value);
                }
            });
        }
        for (const method of ['fillRect', 'strokeRect', 'clearRect', 'moveTo', 'lineTo', 'arc', 'ellipse',
            'rect', 'translate', 'rotate', 'scale', 'transform', 'setTransform', 'drawImage',
            'bezierCurveTo', 'quadraticCurveTo', 'createLinearGradient', 'createRadialGradient']) {
            const original = prototype[method];
            prototype[method] = function (...args) {
                if (args.some(value => typeof value === 'number' && !Number.isFinite(value))) {
                    window.drawErrors.push(`${window.drawContext}: ${method} non-finite geometry`);
                }
                return original.apply(this, args);
            };
        }
    });
    await page.reload();
    await page.waitForFunction(() => !!window.engine?.rooms.draknoid_ship);
    const result = await page.evaluate(() => {
        const engine = window.engine;
        const drawCutscene = scene => {
            if (!scene) return;
            for (const progress of [0, 0.1, 0.3, 0.5, 0.7, 0.85, 1]) {
                window.drawContext = `${engine.currentRoomId} cinematic ${progress}`;
                engine.ctx.save();
                scene.draw(engine.ctx, 640, 400, progress, scene.duration * progress);
                engine.ctx.restore();
            }
        };
        engine.titleScreen = false;
        for (const room of Object.keys(engine.rooms)) {
            window.drawContext = room;
            engine.goToRoom(room, 320, 330);
            drawCutscene(engine.cutscene);
            if (engine.cutscene) engine.skipCutscene();
            engine.roomTransition = 0;
            engine.textWindow = null;
            engine.render();
        }
        engine.setFlag('guard_defeated');
        engine.setFlag('guard_shoot_elapsed', 0);
        engine.goToRoom('draknoid_ship', 320, 330);
        engine.roomTransition = 0;
        for (const elapsed of [0, 500, 800, 1600, 3000, 3800, 5200, 5800, 6500, 7500]) {
            window.drawContext = `guard ${elapsed}`;
            engine.setFlag('guard_shoot_elapsed', elapsed);
            engine.render();
        }
        engine.setFlag('field_down');
        engine.setFlag('rescued_prisoners');
        engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Quantum Drive').get(engine);
        drawCutscene(engine.cutscene);
        const errors = [...window.drawErrors];
        engine.ctx.fillStyle = 'not-a-color';
        engine.ctx.fillRect(NaN, 0, 1, 1);
        return { errors, negativeControls: window.drawErrors.length - errors.length };
    });
    expect(result.errors).toEqual([]);
    expect(result.negativeControls).toBe(2);
});

test('ambient scheduling pauses with the audio context and resumes once', async ({ page }) => {
    const result = await page.evaluate(() => {
        const sound = new window.engine.sound.constructor();
        const originalInterval = window.setInterval;
        let tick;
        let scheduled = 0;
        window.setInterval = callback => { tick = callback; return 0; };
        try {
            sound.ctx = { state: 'suspended' };
            sound._ambientBus = {};
            sound._startAmbientLoop(() => { scheduled++; }, 1000);
            tick();
            tick();
            const suspended = scheduled;
            sound.ctx.state = 'running';
            tick();
            sound.muted = true;
            tick();
            return { suspended, resumed: scheduled };
        } finally {
            window.setInterval = originalInterval;
        }
    });
    expect(result).toEqual({ suspended: 0, resumed: 1 });
});

test('cutscene Wilkins wears the same coverall as in the rooms', async ({ page }) => {
    const colors = await page.evaluate(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');
        window.drawPlayerBody(ctx, 50, 60, 2, 0, false);
        const [r, g, b] = ctx.getImageData(50, 44, 1, 1).data;
        return { torso: [r, g, b] };
    });
    // Khaki coverall, not the unmapped white of the source cel.
    expect(colors.torso[2]).toBeLessThan(200);
});

test('saves made after progressive hints remain loadable', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        engine.showHint();
        engine.saveGame(0);
        const clues = Object.keys(engine.flags).filter(key => key.startsWith('clue_'));
        engine.restart();
        engine.textWindow = null;
        engine.loadGame(0);
        return { clues: clues.length, restored: clues.every(key => key in engine.flags), message: engine.message };
    });
    expect(result.clues).toBe(1);
    expect(result.restored).toBe(true);
    expect(result.message).toContain('loaded');
});

test('parser janitor commands, reversed tool phrases and use follow-ups behave', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.setInterfaceMode('classic');
        engine.goToRoom('broom_closet', 320, 310);
        const run = (command) => {
            engine.textWindow = null;
            engine.submitClassicCommand(command);
            return engine.message;
        };
        const raise = run('ask for a raise');
        const nap = run('take a nap');
        engine.addToInventory('pulsar_ray');
        engine.goToRoom('draknoid_ship', 320, 330);
        const calls = [];
        const guard = engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Draknoid Guard');
        const console_ = engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Console');
        const originals = [guard.useItem, console_.useItem];
        guard.useItem = (e, item) => calls.push('guard:' + item);
        console_.useItem = (e, item) => calls.push('console:' + item);
        engine.addToInventory('cartridge');
        run('shoot guard with pulsar ray');
        run('use console with cartridge');
        [guard.useItem, console_.useItem] = originals;

        run('use pulsar ray');
        const prefill = engine.commandLine;
        engine.textWindow = null;
        engine.handleClassicKey({ key: 'Escape', preventDefault() {} });
        const escaped = { line: engine.commandLine, action: engine.currentAction, item: engine.selectedItem };

        run('use pulsar ray');
        engine.textWindow = null;
        engine.handleClick(320, 390);
        const clicked = { line: engine.commandLine, action: engine.currentAction };
        return { raise, nap, calls, prefill, escaped, clicked };
    });
    expect(result.raise).toContain('Payroll');
    expect(result.nap).toContain('tried that');
    expect(result.calls).toEqual(['guard:pulsar_ray', 'console:cartridge']);
    expect(result.prefill).toBe('USE PULSAR RAY ON ');
    expect(result.escaped).toEqual({ line: '', action: 'walk', item: null });
    expect(result.clicked).toEqual({ line: '', action: 'walk' });
});

test('system notices never replace an NPC line or borrow their portrait', async ({ page }) => {
    const result = await page.evaluate(() => {
        const engine = window.engine;
        engine.titleScreen = false;
        engine.setInterfaceMode('classic');
        engine.goToRoom('cantina', 320, 310);
        engine.textWindow = null;
        engine.startDialog('bartender');
        const line = engine.textWindow.text;
        engine.toggleHotspotReveal();
        const kept = engine.textWindow.text === line && engine.textWindow.portrait === 'bartender';
        engine.textWindow = null;
        engine.activeDialog = null;
        engine.showMessage('System notice.');
        return { kept, portrait: engine.textWindow.portrait };
    });
    expect(result).toEqual({ kept: true, portrait: null });
});