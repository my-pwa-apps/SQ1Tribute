const { test, expect } = require('@playwright/test');

// Headless Linux Firefox ships without a usable GL context.
const hasWebGL = (page) => page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));

async function clearState(page) {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
}

async function finishIntro(page, modeKey = 'e') {
    await page.keyboard.press(modeKey);
    // The intro cutscene is created when the title screen is dismissed; wait for
    // it before polling, or the loop exits before a single beat has played.
    await page.waitForFunction(
        () => !!window.engine && !window.engine.titleScreen && !!window.engine.cutscene,
        null,
        { timeout: 10000 }
    );
    // Data-driven rather than a fixed press count: intro beats change over time.
    for (let index = 0; index < 40; index++) {
        if (await page.evaluate(() => !window.engine.cutscene)) break;
        await page.keyboard.press('Space');
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())));
    }
    await expect(page.locator('#message-text')).toContainText('broom closet', { timeout: 5000 });
    await page.keyboard.press('Space');
}

function lateGameSave(inventory, flags) {
    return {
        version: 1,
        timestamp: Date.now(),
        currentRoomId: 'draknoid_ship',
        playerX: 200,
        playerY: 310,
        playerDir: 1,
        playerFacing: 'toward',
        inventory,
        score: 300,
        flags: { guard_defeated: true, ...flags },
        itemNames: {}
    };
}

async function loadSave(page, data) {
    await page.evaluate((save) => {
        localStorage.setItem('starsweeper_save_0', JSON.stringify(save));
    }, data);
    await page.keyboard.press('F7');
    await page.locator('.slot-action', { hasText: 'Load' }).first().click();
    await expect(page.locator('#message-text')).toContainText('Game loaded');
    await page.keyboard.press('Space');
}

async function runClassicCommand(page, command) {
    // Clear any open Sierra text window first. A player has to do the same, and it
    // stops the first typed character being swallowed as the dismiss keypress.
    await page.evaluate(() => {
        const e = window.engine;
        for (let i = 0; i < 20 && e.textWindow; i++) {
            e.completeTextReveal();
            e.dismissTextWindow();
        }
    });
    await page.keyboard.type(command);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
}

async function saveAndReadData(page) {
    await page.keyboard.press('F5');
    await page.locator('.slot-action', { hasText: 'Save' }).first().click();
    return page.evaluate(() => JSON.parse(localStorage.getItem('starsweeper_save_0')));
}

async function ensureServiceWorkerControl(page) {
    await page.evaluate(() => navigator.serviceWorker.ready);
    const controlled = await page.evaluate(() => navigator.serviceWorker.controller !== null);
    if (!controlled) await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 10000 });
}

test('title mode switching keeps inactive gameplay chrome hidden', async ({ page }) => {
    await clearState(page);
    await expect(page.locator('body')).toHaveClass(/title-screen/);
    const initialMode = await page.locator('body').evaluate((body) => body.classList.contains('classic-mode') ? 'classic' : 'enhanced');
    await page.keyboard.press('F10');
    await expect(page.locator('body')).toHaveClass(new RegExp(initialMode === 'classic' ? 'enhanced-mode' : 'classic-mode'));
    await expect(page.locator('#action-bar')).toBeHidden();
    await expect(page.locator('#message-text')).toContainText(/interface selected/i);
});

test('startup advances preserve the warning, explosions, and emergency sequence', async ({ page }) => {
    await clearState(page);
    await page.evaluate(() => {
        const e = window.engine;
        e.__introAnnouncements = [];
        e.__introExplosions = 0;
        const announce = e.announce.bind(e);
        e.announce = (text) => {
            e.__introAnnouncements.push(text);
            announce(text);
        };
        e.sound.explosion = () => { e.__introExplosions++; };
    });
    await page.keyboard.press('e');
    for (let index = 0; index < 18; index++) {
        await page.keyboard.press('Space');
        await page.waitForTimeout(120);
    }
    const intro = await page.evaluate(() => ({
        announcements: window.engine.__introAnnouncements,
        explosions: window.engine.__introExplosions,
        room: window.engine.currentRoomId
    }));
    expect(intro.announcements.join(' ')).toMatch(/proximity alert|what the/i);
    expect(intro.announcements.join(' ')).toMatch(/ship shudders violently/i);
    expect(intro.announcements.join(' ')).toMatch(/need to get out/i);
    expect(intro.explosions).toBe(2);
    expect(intro.room).toBe('broom_closet');
});

test('game starts, announces narration, and saves a validated slot', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    await expect(page.locator('#canvas-accessibility')).toContainText('broom closet');
    await page.keyboard.press('F5');
    await expect(page.locator('.slot-row')).toHaveCount(5);
    await page.locator('.slot-action', { hasText: 'Save' }).first().click();
    const save = await page.evaluate(() => JSON.parse(localStorage.getItem('starsweeper_save_0')));
    expect(save.currentRoomId).toBe('broom_closet');
    expect(save.flags.alarm_active).toBe(true);
});

test('scripted actions cannot overwrite saves or open the save modal', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    for (const kind of ['sequence', 'cutscene', 'dialog']) {
        const result = await page.evaluate((actionKind) => {
            const engine = window.engine;
            engine.saveGame(0);
            const original = localStorage.getItem(engine.getSaveKey(0));
            if (actionKind === 'sequence') engine.runSequence([60000]);
            else if (actionKind === 'dialog') engine.startDialog('bartender');
            else engine.playCutscene({ duration: 60000, draw() {}, onEnd() {} });
            engine.setFlag('unfinished_script', actionKind);
            engine.saveGame(0);
            const unchanged = localStorage.getItem(engine.getSaveKey(0)) === original;
            engine.openSaveModal('save');
            const modalOpen = engine.dom.saveModal.classList.contains('open');
            engine.closeSaveModal();
            if (actionKind === 'sequence') engine.skipSequence();
            else if (actionKind === 'dialog') engine.clearRoomState();
            else engine.skipCutscene();
            return { unchanged, modalOpen };
        }, kind);
        expect(result, kind).toEqual({ unchanged: true, modalOpen: false });
    }
});

test('one-shot dialog choices belong to the saved run and reset on restart', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const result = await page.evaluate(() => {
        const engine = window.engine;
        engine.registerDialog({
            id: 'lifecycle_test', startTopic: 'greeting',
            topics: [{ id: 'greeting', options: [
                { text: 'Only once', once: true, endDialog: true },
                { text: 'Goodbye', endDialog: true }
            ] }]
        });
        const offered = () => {
            engine.startDialog('lifecycle_test');
            const visible = engine.activeDialog.visibleOptions.some((option) => option.text.includes('Only once'));
            engine.clearRoomState();
            return visible;
        };
        engine.saveGame(0);
        engine.startDialog('lifecycle_test');
        engine.selectDialogOption(0);
        engine.saveGame(1);
        engine.restart();
        const afterRestart = offered();
        engine.loadGame(1);
        const afterChosenSave = offered();
        engine.loadGame(0);
        const afterEarlierSave = offered();
        const legacy = engine.getSaveData();
        delete legacy.dialogChoices;
        engine.dialogs.lifecycle_test.chosenOptions.greeting_0 = true;
        localStorage.setItem(engine.getSaveKey(2), JSON.stringify(legacy));
        engine.loadGame(2);
        return { afterRestart, afterChosenSave, afterEarlierSave, afterLegacySave: offered() };
    });
    expect(result).toEqual({
        afterRestart: true, afterChosenSave: false, afterEarlierSave: true, afterLegacySave: true
    });
});

test('walking speed is independent of display refresh rate', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const distances = await page.evaluate(() => {
        const engine = window.engine;
        engine._loopRunning = false;
        return ['keyboard', 'target'].map((mode) => [30, 60, 120].map((rate) => {
            engine.goToRoom('broom_closet', 100, 350);
            engine.clearRoomState();
            engine.depthScaling = null;
            engine.keysDown = mode === 'keyboard' ? { ArrowRight: true } : {};
            engine.playerWalking = mode === 'target';
            engine.playerTargetX = mode === 'target' ? 600 : null;
            engine.playerTargetY = null;
            for (let frame = 0; frame < rate / 2; frame++) engine.update(1000 / rate);
            return engine.playerX - 100;
        }));
    });
    for (const movement of distances) {
        expect(movement[0]).toBeGreaterThan(0);
        expect(movement[0]).toBeCloseTo(movement[1], 5);
        expect(movement[2]).toBeCloseTo(movement[1], 5);
    }
});

test('save modal owns Escape and Enter while narration or dialog is behind it', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    await page.evaluate(() => {
        window.engine.showTextWindow('Keep this narration.');
        window.engine.openSaveModal('load');
    });
    await page.keyboard.press('Escape');
    await expect(page.locator('#save-modal')).not.toHaveClass(/open/);
    expect(await page.evaluate(() => !!window.engine.textWindow)).toBe(true);
    await page.evaluate(() => {
        window.engine.startDialog('bartender');
        window.engine._advanceDialog();
        window.engine.openSaveModal('load');
    });
    await page.locator('#save-modal-close').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#save-modal')).not.toHaveClass(/open/);
    expect(await page.evaluate(() => window.engine.activeDialog.phase)).toBe('options');
});

test('save refusal preserves Classic sequence narration', async ({ page }) => {
    await clearState(page);
    await finishIntro(page, 'c');
    const unchanged = await page.evaluate(() => {
        const engine = window.engine;
        engine.runSequence(['Scripted narration.']);
        const narration = engine.textWindow;
        engine.saveGame(0);
        return engine.textWindow === narration;
    });
    expect(unchanged).toBe(true);
});

test('AGAIN repeats the previous parser command without repeating itself', async ({ page }) => {
    await clearState(page);
    await finishIntro(page, 'c');
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await runClassicCommand(page, 'LOOK SHELVES');
    const description = await page.evaluate(() => window.engine.message);
    await runClassicCommand(page, 'AGAIN');
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => window.engine.message)).toBe(description);
    expect(await page.evaluate(() => window.engine.lastCommand)).toBe('LOOK SHELVES');
    await runClassicCommand(page, 'AGAIN');
    await page.evaluate(() => {
        window.engine.dom.touchParserInput.value = 'again';
        window.engine.dom.touchParser.requestSubmit();
    });
    expect(await page.evaluate(() => window.engine.lastCommand)).toBe('LOOK SHELVES');
    expect(await page.evaluate(() => window.engine.message)).toBe(description);
    await page.evaluate(() => {
        window.engine.lastCommand = '';
        window.engine.executeParserCommand('again');
    });
    expect(await page.evaluate(() => window.engine.message)).toContain('not entered a command');
    expect(errors).toEqual([]);
});

test('text reading speed is a cycled, persisted player setting', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const btn = page.locator('#btn-text-speed');

    await page.evaluate(() => window.engine.setTextSpeed('normal', true));
    await expect(btn).toHaveText('Text: NORMAL');

    await page.keyboard.press('F8');
    await expect(btn).toHaveText('Text: FAST');
    expect(await page.evaluate(() => window.engine.textRevealSpeed)).toBe(110);

    await page.keyboard.press('F8');
    await expect(btn).toHaveText('Text: INSTANT');
    expect(await page.evaluate(() => window.engine.textRevealEnabled)).toBe(false);
    expect(await page.evaluate(() => localStorage.getItem('starsweeper_text_speed'))).toBe('instant');

    await page.reload();
    await page.waitForFunction(() => !!window.engine, null, { timeout: 10000 });
    expect(await page.evaluate(() => window.engine.textSpeed)).toBe('instant');
});

test('blocking sequences lock input and skip to a consistent end state', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);

    await page.evaluate(() => {
        window.engine.runSequence([
            { wait: 5000 },
            { walk: [420, 340] },
            (eng) => eng.setFlag('sequence_test_done')
        ]);
    });

    // Player input must not steer the ego or fire verbs while a sequence runs.
    await page.evaluate(() => window.engine.handleCanvasActivate(60, 360));
    expect(await page.evaluate(() => window.engine.playerTargetX)).toBeNull();
    expect(await page.evaluate(() => !!window.engine.getFlag('sequence_test_done'))).toBe(false);

    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !window.engine.sequence, null, { timeout: 5000 });
    const skipped = await page.evaluate(() => ({
        x: window.engine.playerX,
        done: !!window.engine.getFlag('sequence_test_done'),
        walking: window.engine.playerWalking
    }));
    expect(skipped.x).toBe(420);
    expect(skipped.done).toBe(true);
    expect(skipped.walking).toBe(false);

    // Unskipped sequences finish on their own and hand control back.
    await page.evaluate(() => {
        window.engine.runSequence([120, (eng) => eng.setFlag('sequence_test_ran')]);
    });
    await page.waitForFunction(
        () => !window.engine.sequence && window.engine.getFlag('sequence_test_ran'),
        null,
        { timeout: 5000 }
    );
});

test('walking out of the closet does not bounce the player straight back in', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    await page.evaluate(() => window.engine.setFlag('closet_door_open'));

    const hold = async (key, ms) => {
        await page.keyboard.down(key);
        await page.waitForTimeout(ms);
        await page.keyboard.up(key);
        await page.waitForTimeout(250);
    };
    const room = () => page.evaluate(() => window.engine.currentRoomId);

    await hold('ArrowUp', 2000);
    expect(await room()).toBe('corridor');

    // Walking forward on arrival used to re-trigger the door behind the player.
    await hold('ArrowUp', 1500);
    expect(await room()).toBe('corridor');
    await hold('ArrowDown', 1500);
    expect(await room()).toBe('corridor');
    await hold('ArrowUp', 1500);
    expect(await room()).toBe('corridor');
});

test('the broom closet walls are outside the walkable floor', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);

    const collision = await page.evaluate(() => ({
        floor: window.engine.collidesBarrier(500, 350),
        rightWall: window.engine.collidesBarrier(600, 350),
        leftWall: window.engine.collidesBarrier(40, 310)
    }));
    expect(collision).toEqual({ floor: false, rightWall: true, leftWall: true });

    await page.evaluate(() => {
        const e = window.engine;
        e.playerX = 500;
        e.playerY = 350;
        e.keysDown.ArrowRight = true;
        for (let frame = 0; frame < 100; frame++) e.update(16);
        delete e.keysDown.ArrowRight;
    });
    const playerX = await page.evaluate(() => window.engine.playerX);
    expect(playerX).toBeLessThan(545);
});

test('using the science lab exit returns to the corridor', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const result = await page.evaluate(() => {
        const e = window.engine;
        e.goToRoom('science_lab', 320, 330);
        e.roomTransition = 0;
        e.currentAction = 'use';
        const exit = e.rooms.science_lab.hotspots.find((hotspot) => hotspot.name === 'Exit');
        e.performAction(exit);
        return e.currentRoomId;
    });

    expect(result).toBe('corridor');
});

test('enhanced Look actions display a response and chain on the next click', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    await page.getByRole('button', { name: 'Look', exact: true }).click();

    const canvas = page.locator('#game-canvas');
    const box = await canvas.boundingBox();
    await page.mouse.click(box.x + box.width * (320 / 640), box.y + box.height * (150 / 400));
    await expect(page.locator('#message-text')).toContainText('reinforced sliding door');

    // A click while the typewriter is still running must only finish the text.
    await page.mouse.click(box.x + box.width * (565 / 640), box.y + box.height * (130 / 400));
    await expect(page.locator('#message-text')).toContainText('reinforced sliding door');

    // Once the text is fully revealed, the dismissing click performs the action.
    await page.waitForFunction(() => window.engine.isTextFullyRevealed());
    await page.mouse.click(box.x + box.width * (565 / 640), box.y + box.height * (130 / 400));
    await expect(page.locator('#message-text')).toContainText(/safety|poster/i);
});

test('stage scales up to fill a large viewport without overflowing', async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 1000 });
    await clearState(page);
    await page.waitForFunction(() => window.engine);
    const box = await page.locator('#game-canvas').boundingBox();
    expect(box.width).toBeGreaterThan(900);
    expect(box.width / box.height).toBeCloseTo(1.6, 1);
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
    expect(fits).toBe(true);
});

test('repeated hints never reduce adventure score', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const scores = await page.evaluate(() => {
        window.engine.score = 10;
        window.engine.showHint();
        const first = window.engine.score;
        window.engine.dismissTextWindow();
        window.engine.showHint();
        return { first, second: window.engine.score };
    });
    expect(scores).toEqual({ first: 10, second: 10 });
});

test('title, player, and Draknoid motifs have distinct procedural signatures', async ({ page }) => {
    await clearState(page);
    const signatures = await page.evaluate(() => {
        const sound = window.engine.sound;
        const originalCtx = sound.ctx;
        const originalOsc = sound._osc;
        sound.ctx = { currentTime: 0 };
        const capture = (play) => {
            const notes = [];
            sound._osc = (type, frequency, start, duration) => {
                notes.push([type, Math.round(frequency), start, duration]);
                return null;
            };
            play();
            return notes;
        };
        try {
            return {
                title: capture(() => sound.titleTheme()),
                player: capture(() => sound.playerMotif()),
                draknoid: capture(() => sound.draknoidMotif())
            };
        } finally {
            sound._osc = originalOsc;
            sound.ctx = originalCtx;
        }
    });
    expect(signatures.title.length).toBeGreaterThanOrEqual(14);
    expect(signatures.player.length).toBeGreaterThanOrEqual(9);
    expect(signatures.draknoid.length).toBeGreaterThanOrEqual(9);
    expect(signatures.title).not.toEqual(signatures.player);
    expect(signatures.player).not.toEqual(signatures.draknoid);
});

test('the conduit fire can be put out by acting on the fire itself', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const result = await page.evaluate(() => {
        const e = window.engine;
        const act = (name, action, item) => {
            const hs = e.rooms.engine_room.hotspots.filter((h) => h.name === name && !h.hidden).pop();
            if (!hs) return false;
            e.currentAction = action;
            e.selectedItem = item || null;
            e.performAction(hs);
            e.selectedItem = null;
            e.textWindow = null;
            return true;
        };
        const attempt = (setup) => {
            e.flags = {};
            e.inventory = [];
            e.goToRoom('engine_room', 320, 340);
            e.roomTransition = 0;
            setup(act);
            return e.getFlag('fire_suppressed');
        };
        return {
            fireTargetable: (() => {
                e.flags = {};
                e.goToRoom('engine_room', 320, 340);
                return e.rooms.engine_room.hotspots.some((h) => h.name === 'Conduit Fire' && !h.hidden);
            })(),
            blockedBeforeCabinet: attempt((a) => a('Conduit Fire', 'use')),
            viaFire: attempt((a) => { a('Fire Suppression Cabinet', 'use'); a('Conduit Fire', 'use'); }),
            viaCutter: attempt((a) => {
                e.addToInventory('plasma_cutter');
                a('Fire Suppression Cabinet', 'use');
                a('Fire Suppression Cabinet', 'use', 'plasma_cutter');
            })
        };
    });
    expect(result.fireTargetable, 'the fire needs its own hotspot').toBe(true);
    expect(result.blockedBeforeCabinet, 'cannot douse it before opening the cabinet').toBe(false);
    expect(result.viaFire, 'using the fire should put it out').toBe(true);
    expect(result.viaCutter, 'the original cabinet route must keep working').toBe(true);
});

test('death can be recovered with restart', async ({ page }) => {
    await clearState(page);
    await finishIntro(page, 'c');
    await runClassicCommand(page, 'LOOK PUDDLE');
    await expect(page.locator('#canvas-accessibility')).toContainText(/purple|puddle/i);
    await page.keyboard.press('Space');
    await runClassicCommand(page, 'DRINK PUDDLE');
    await expect(page.locator('#canvas-accessibility')).toContainText(/press r to restart/i);
    await page.keyboard.press('r');
    await expect(page.locator('#message-text')).toContainText('broom closet');
});

test('distinct reactor and guard deaths restart into a clean game', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);

    const deaths = [
        { room: 'engine_room', hotspot: 'Reactor Core', action: 'get' },
        { room: 'draknoid_ship', hotspot: 'Draknoid Guard', action: 'walk' }
    ];
    for (const death of deaths) {
        await page.evaluate(({ room, hotspot, action }) => {
            const e = window.engine;
            e.goToRoom(room, 320, 330);
            e.roomTransition = 0;
            e.currentAction = action;
            const target = e.rooms[room].hotspots.find((candidate) => candidate.name === hotspot);
            e.performAction(target);
        }, death);
        expect(await page.evaluate(() => window.engine.dead)).toBe(true);
        await expect(page.locator('#canvas-accessibility')).toContainText(/press r to restart/i);

        await page.keyboard.press('r');
        const state = await page.evaluate(() => ({
            dead: window.engine.dead,
            room: window.engine.currentRoomId,
            score: window.engine.score,
            inventory: window.engine.inventory
        }));
        expect(state).toEqual({ dead: false, room: 'broom_closet', score: 0, inventory: [] });
    }
});

test('sound initialization does not raise page errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await clearState(page);
    await page.waitForTimeout(100);

    const optionalState = await page.evaluate(async () => {
        // Headless Linux Firefox has no audio device, so resume() never settles there.
        await Promise.race([window.engine.sound.init(), new Promise((resolve) => setTimeout(resolve, 3000))]);
        window.engine.updateSoundUI();
        return {
            soundStatus: window.engine.sound.getStatus()
        };
    });
    expect(errors).toEqual([]);
    expect(['on', 'off', 'paused', 'blocked']).toContain(optionalState.soundStatus);
});

test('WebXR mode makes Wilkins first-person and maps locomotion into the game world', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(navigator, 'xr', {
            configurable: true,
            value: { isSessionSupported: async () => true }
        });
    });
    await clearState(page);
    await page.waitForFunction(() => window.engine?.vr?.supported === true);
    await expect(page.locator('#btn-vr')).toBeVisible();
    test.skip(!await hasWebGL(page), 'WebGL is unavailable in this browser build');

    const result = await page.evaluate(() => {
        const engine = window.engine;
        const vr = engine.vr;
        const desktopCanvas = engine.canvas;
        const wallCenter = vr._canvasToWorld(320, 150);
        const floorFront = vr._canvasToWorld(320, 400);
        const rendererReady = vr._initScene();

        vr._activateFirstPersonState();
        const immersive = {
            canvasChanged: engine.canvas !== desktopCanvas,
            playerVisible: engine.playerVisible,
            vrActive: engine.vrActive,
            immersiveView: engine.immersiveView
        };
        vr._setMovementKeys(1, -1);
        const movement = {
            right: engine.keysDown.ArrowRight,
            up: engine.keysDown.ArrowUp,
            left: engine.keysDown.ArrowLeft,
            down: engine.keysDown.ArrowDown
        };
        engine.titleScreen = false;
        engine.goToRoom('broom_closet', 320, 310);
        engine.roomTransition = 0;
        engine.render();
        vr._updateRoomTextures();
        vr.renderer.setSize(320, 200, false);
        vr.camera.position.set(0, 1.65, 1.1);
        vr.camera.lookAt(0, 1.55, -3.8);
        vr.renderer.render(vr.scene, vr.camera);
        const gl = vr.renderer.getContext();
        const pixels = new Uint8Array(4 * 16 * 16);
        gl.readPixels(152, 92, 16, 16, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        const litChannels = pixels.reduce((count, value, index) =>
            count + (index % 4 !== 3 && value > 8 ? 1 : 0), 0);
        vr._clearMovementKeys();
        vr._restoreDesktopState();

        return {
            immersive,
            movement,
            rendererReady,
            litChannels,
            restored: engine.canvas === desktopCanvas && engine.playerVisible &&
                !engine.vrActive && !engine.immersiveView,
            wallCenter: { x: wallCenter.x, y: wallCenter.y, z: wallCenter.z },
            floorFront: { x: floorFront.x, y: floorFront.y, z: floorFront.z }
        };
    });

    expect(result.immersive).toEqual({
        canvasChanged: true,
        playerVisible: false,
        vrActive: true,
        immersiveView: true
    });
    expect(result.movement).toEqual({ right: true, up: true, left: false, down: false });
    expect(result.rendererReady).toBe(true);
    expect(result.litChannels).toBeGreaterThan(100);
    expect(result.restored).toBe(true);
    expect(result.wallCenter.x).toBeCloseTo(0, 5);
    expect(result.wallCenter.z).toBeLessThan(-3.8);
    expect(result.floorFront.z).toBeCloseTo(3, 5);
});

test('VR interaction reaches dialogs and text windows exactly like the desktop click path', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(navigator, 'xr', {
            configurable: true,
            value: { isSessionSupported: async () => true }
        });
    });
    await clearState(page);
    await finishIntro(page);
    await page.waitForFunction(() => window.engine?.vr?.supported === true);

    const result = await page.evaluate(() => {
        const e = window.engine;
        const vr = e.vr;
        e.goToRoom('cantina', 320, 320);
        e.roomTransition = 0;
        e.addToInventory('drink');

        // A narration window must be dismissable through the controller ray.
        e.showMessage('Test narration for the immersive dismissal path.', { window: true });
        e.completeTextReveal();
        const windowOpen = !!e.textWindow;
        vr._activate({ x: 320, y: 200 });
        const windowDismissed = !e.textWindow;

        // Dialog options must be selectable through the same ray.
        e.startDialog('zorthak');
        for (let i = 0; i < 10 && e.activeDialog && e.activeDialog.phase !== 'options'; i++) {
            e._advanceDialog();
        }
        const rect = e._getDialogBoxRect();
        const lines = e.activeDialog.visibleOptions;
        const index = lines.findIndex((o) => o.text.includes('have this ale'));
        const y = rect.boxY + rect.pad + index * rect.lineH + 4;
        vr._activate({ x: rect.boxX + 20, y });
        const chosen = e.activeDialog && e.activeDialog.phase === 'response';
        e.activeDialog = null;
        e.textWindow = null;
        return { windowOpen, windowDismissed, index, chosen };
    });

    expect(result.windowOpen).toBe(true);
    expect(result.windowDismissed).toBe(true);
    expect(result.index).toBeGreaterThanOrEqual(0);
    expect(result.chosen).toBe(true);
});

test('the VR HUD reports carried inventory and death state', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(navigator, 'xr', {
            configurable: true,
            value: { isSessionSupported: async () => true }
        });
    });
    await clearState(page);
    await finishIntro(page);
    await page.waitForFunction(() => window.engine?.vr?.supported === true);
    test.skip(!await hasWebGL(page), 'WebGL is unavailable in this browser build');

    const result = await page.evaluate(() => {
        const e = window.engine;
        const vr = e.vr;
        vr._initScene();
        e.addToInventory('keycard');
        vr._updateHud();
        const withInventory = vr.lastHudSignature.includes('Keycard');
        e.die('Testing the immersive death prompt.');
        vr._updateHud();
        const withDeath = vr.lastHudSignature.includes('dead');
        e.dead = false;
        return { withInventory, withDeath };
    });

    expect(result.withInventory).toBe(true);
    expect(result.withDeath).toBe(true);
});

test('save modal traps and restores keyboard focus', async ({ page }) => {
    await clearState(page);    await finishIntro(page);
    await page.keyboard.press('F5');
    const firstAction = page.locator('.slot-action').first();
    await expect(firstAction).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#save-modal-close')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(firstAction).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.locator('#save-modal')).not.toHaveClass(/open/);
});

test('classic rendering performs no full-canvas pixel readbacks', async ({ page }) => {
    await page.addInitScript(() => {
        const original = CanvasRenderingContext2D.prototype.getImageData;
        globalThis.__imageReads = 0;
        CanvasRenderingContext2D.prototype.getImageData = function (...args) {
            globalThis.__imageReads++;
            return original.apply(this, args);
        };
    });
    await clearState(page);
    await finishIntro(page, 'c');
    await page.waitForTimeout(500);
    await expect.poll(() => page.evaluate(() => globalThis.__imageReads)).toBe(0);
});

test('flagship retreat depends on recoverable supplies, not optional completion', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const cases = [
        { items: ['pulsar_ray', 'cartridge'], retreat: false },
        { items: ['pulsar_ray', 'cargo_manifest', 'frequency_chip', 'prisoner_badge'], retreat: false },
        { items: ['pulsar_ray', 'cargo_manifest', 'frequency_chip', 'plasma_cutter'], retreat: false },
        { items: ['pulsar_ray', 'frequency_chip', 'prisoner_badge'], retreat: true },
        { items: ['pulsar_ray', 'cargo_manifest', 'prisoner_badge'], retreat: true },
        { items: ['pulsar_ray', 'cargo_manifest', 'frequency_chip'], retreat: true },
        { items: ['pulsar_ray', 'cargo_manifest', 'frequency_chip'], flags: { rescued_prisoners: true }, retreat: false },
        { items: ['pulsar_ray'], flags: { field_down: true }, retreat: false }
    ];
    for (const entry of cases) {
        await loadSave(page, lateGameSave(entry.items, entry.flags));
        const retreat = await page.evaluate(() => {
            const engine = window.engine;
            engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Airlock').onExit(engine);
            const departing = !!engine.cutscene;
            if (departing) engine.skipCutscene();
            return departing && engine.currentRoomId === 'outpost';
        });
        expect(retreat, JSON.stringify(entry)).toBe(entry.retreat);
    }
});

test('a stale saved guard clock does not gate the final console', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    await loadSave(page, lateGameSave(['cartridge'], { guard_shoot_start: 3600000 }));
    await page.evaluate(() => {
        const engine = window.engine;
        engine.rooms.draknoid_ship.hotspots.find(hotspot => hotspot.name === 'Console').use(engine);
    });
    expect(await page.evaluate(() => window.engine.getFlag('field_down'))).toBe(true);
});

test('desert hints prioritize survival and never recommend depleted pickups', async ({ page }) => {
    await clearState(page);
    await finishIntro(page);
    const cases = [
        { items: [], flags: {}, text: /emergency water/ },
        { items: [], flags: { used_kit: true }, text: /spare medkit/ },
        { items: ['survival_kit'], flags: { korvak_freed: true }, text: /cave to the north/ },
        { items: [], flags: { used_kit: true, got_medkit_wreck: true }, text: /cave to the north/ },
        { items: ['survival_kit', 'crystal'], flags: { korvak_freed: true, got_crystal: true }, text: /right buyer/ },
        { items: ['survival_kit'], flags: { korvak_freed: true, got_crystal: true, scored_crystal_sale: true }, text: /tunnel back to the outpost/ }
    ];
    for (const entry of cases) {
        const save = { ...lateGameSave(entry.items, entry.flags), currentRoomId: 'desert' };
        await loadSave(page, save);
        expect(await page.evaluate(() => window.engine.rooms.desert.hint(window.engine))).toMatch(entry.text);
    }
});

test('primary cartridge route lowers the final force field', async ({ page }) => {
    await clearState(page);
    await finishIntro(page, 'c');
    await loadSave(page, lateGameSave(['cartridge', 'pulsar_ray'], {}));
    await runClassicCommand(page, 'USE CARTRIDGE ON CONSOLE');
    await expect(page.locator('#canvas-accessibility')).toContainText(/field drops|drops the field/i);
    await page.keyboard.press('Space');
    await runClassicCommand(page, 'USE CONSOLE');
    await expect(page.locator('#canvas-accessibility')).toContainText(/already off|already offline/i);
    const save = await saveAndReadData(page);
    expect(save.flags.field_down).toBe(true);
    expect(save.score).toBe(325);
    await page.keyboard.press('Space');
    await runClassicCommand(page, 'GET QUANTUM DRIVE');
    await page.keyboard.press('Space');
    await expect(page.locator('#canvas-accessibility')).toContainText('THE END');
});

test('alternate recovery route lowers the final force field', async ({ page }) => {
    await clearState(page);
    await finishIntro(page, 'c');
    await loadSave(page, lateGameSave(['cargo_manifest', 'frequency_chip', 'pulsar_ray'], { rescued_prisoners: true }));
    await runClassicCommand(page, 'USE CARGO MANIFEST ON CONSOLE');
    await expect(page.locator('#canvas-accessibility')).toContainText(/maintenance burst/i);
    const save = await saveAndReadData(page);
    expect(save.flags.field_down).toBe(true);
    expect(save.flags.field_bypassed_without_cartridge).toBe(true);
    expect(save.score).toBe(305);
});

test('update prompt is announced and keyboard operable', async ({ page }) => {
    await clearState(page);
    await page.evaluate(() => showUpdateBanner());
    const banner = page.locator('#pwa-update-banner');
    await expect(banner).toHaveAttribute('role', 'status');
    await expect(banner.getByRole('button', { name: /reload/i })).toBeVisible();
});

test.describe('touch controls', () => {
    test('touch defaults to Enhanced and Classic exposes a parser recovery path', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'mobile-chromium');
        await clearState(page);
        await expect(page.locator('body')).toHaveClass(/enhanced-mode/);

        const canvas = page.locator('#game-canvas');
        const box = await canvas.boundingBox();
        await page.touchscreen.tap(box.x + box.width * (220 / 640), box.y + box.height * (352 / 400));
        for (let index = 0; index < 18; index++) {
            await page.keyboard.press('Space');
            await page.waitForTimeout(120);
        }
        await expect(page.locator('#touch-parser')).toBeVisible();
        await expect(page.locator('#dpad')).toBeVisible();
        await expect(page.locator('#save-load-bar')).toBeVisible();
        await expect(page.locator('#btn-save')).toBeHidden();
        await page.locator('#btn-tools').click();
        await expect(page.locator('#btn-save')).toBeVisible();
        await page.locator('#touch-parser-input').fill('LOOK');
        await page.locator('#touch-parser button[type="submit"]').click();
        await expect(page.locator('#message-text')).not.toHaveText('Choose Classic Parser or Enhanced Click to begin.');
    });
});

test.describe('regression coverage for documented features', () => {
    test('the parser answers nonsense with snark rather than silence', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        const before = await page.locator('#message-text').textContent();
        await runClassicCommand(page, 'EAT MOP');
        await expect(page.locator('#message-text')).not.toHaveText(before);
        const reply = await page.locator('#message-text').textContent();
        expect(reply.trim().length).toBeGreaterThan(10);
    });

    test('F2 toggles object highlighting', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);

        await page.keyboard.press('F2');
        // The Objects button must mirror the engine state for screen readers.
        await expect(page.locator('#btn-scan')).toHaveAttribute('aria-pressed', 'true');
        await page.keyboard.press('F2');
        await expect(page.locator('#btn-scan')).toHaveAttribute('aria-pressed', 'false');
    });

    test('F3 recalls the last typed parser command into the input line', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        await runClassicCommand(page, 'LOOK');
        await page.evaluate(() => {
            const e = window.engine;
            for (let i = 0; i < 20 && e.textWindow; i++) { e.completeTextReveal(); e.dismissTextWindow(); }
        });
        await page.keyboard.press('F3');
        expect((await page.evaluate(() => window.engine.commandLine)).toLowerCase()).toBe('look');
    });

    test('a completed game refuses to overwrite a save slot', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        await page.evaluate(() => window.engine.victory('done'));
        await page.keyboard.press('F5');
        await expect(page.locator('#message-text')).toContainText(/already complete/i);
        await expect(page.locator('#save-modal')).toBeHidden();
    });

    test('corrupt save data is rejected instead of loading a broken world', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        await page.evaluate(() => {
            localStorage.setItem('starsweeper_save_0', JSON.stringify({
                version: 1, timestamp: 1, currentRoomId: 'no_such_room',
                playerX: 320, playerY: 330, inventory: [], score: 0, flags: {}
            }));
        });
        await page.keyboard.press('F7');
        await page.locator('.slot-action', { hasText: 'Load' }).first().click();
        await expect(page.locator('#message-text')).toContainText(/corrupted/i);
        expect(await page.evaluate(() => window.engine.currentRoomId)).toBe('broom_closet');
    });

    test('a save cannot pollute Object.prototype through crafted keys', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        await page.evaluate(() => {
            localStorage.setItem('starsweeper_save_0', JSON.stringify({
                version: 1, timestamp: 1, currentRoomId: 'broom_closet',
                playerX: 320, playerY: 330, inventory: ['__proto__', 'constructor'],
                score: 0, flags: { __proto__: { polluted: true } },
                itemNames: { __proto__: { name: 'pwn', description: 'pwn' } }
            }));
        });
        await page.keyboard.press('F7');
        await page.locator('.slot-action', { hasText: 'Load' }).first().click();
        await page.keyboard.press('Space');
        const result = await page.evaluate(() => ({
            polluted: {}.polluted !== undefined,
            protoName: {}.name !== undefined,
            inventory: window.engine.inventory
        }));
        expect(result.polluted).toBe(false);
        expect(result.protoName).toBe(false);
        expect(result.inventory).toEqual([]);
    });

    test('arriving at the flagship unarmed can retreat instead of softlocking', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        await loadSave(page, lateGameSave([], { guard_defeated: false, flew_away: true }));
        await page.evaluate(() => {
            const e = window.engine;
            e.setFlag('flew_unarmed');
            const airlock = e.rooms.draknoid_ship.hotspots.find((h) => h.name === 'Airlock');
            airlock.onExit(e);
            e.skipCutscene();
        });
        await expect
            .poll(() => page.evaluate(() => window.engine.currentRoomId), { timeout: 10000 })
            .toBe('outpost');
        const flags = await page.evaluate(() => ({
            flewAway: window.engine.getFlag('flew_away'),
            flewUnarmed: window.engine.getFlag('flew_unarmed')
        }));
        expect(flags.flewAway).toBe(false);
        expect(flags.flewUnarmed).toBe(false);
    });

    test('relaunching the shuttle does not award the launch points twice', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        const scores = await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('outpost', 520, 305);
            e.roomTransition = 0;
            e.addToInventory('nav_chip');
            e.addToInventory('pulsar_ray');
            const pad = e.rooms.outpost.hotspots.find((h) => h.name === 'Landing Pad');
            const before = e.score;
            pad.use(e);
            const afterFirst = e.score;
            e.skipCutscene();
            // Simulate the retreat path making the shuttle available again.
            e.setFlag('flew_away', false);
            pad.use(e);
            e.skipCutscene();
            return { before, afterFirst, afterSecond: e.score };
        });
        expect(scores.afterFirst).toBe(scores.before + 15);
        expect(scores.afterSecond).toBe(scores.afterFirst);
    });

    test('inventory items are focusable buttons that select with the keyboard', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        await page.evaluate(() => window.engine.addToInventory('keycard'));
        const item = page.locator('#inventory-items .inv-item').first();
        await expect(item).toHaveRole('button');
        await expect(item).toHaveAttribute('aria-pressed', 'false');
        await item.focus();
        await page.keyboard.press('Enter');
        await expect(item).toHaveAttribute('aria-pressed', 'true');
    });

    test('a saved game restores every field it persisted', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        const before = await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('corridor', 300, 320);
            e.roomTransition = 0;
            e.addToInventory('keycard');
            e.addToInventory('mop_handle');
            e.setFlag('alarm_active');
            e.addScore(7);
            e.playerFacing = 'left';
            e.playerDir = -1;
            return {
                room: e.currentRoomId, score: e.score,
                inventory: [...e.inventory], facing: e.playerFacing, dir: e.playerDir
            };
        });
        await saveAndReadData(page);
        await page.keyboard.press('Space');
        // Disturb every field the save is supposed to restore.
        await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('broom_closet', 320, 330);
            e.roomTransition = 0;
            e.inventory = [];
            e.score = 0;
            e.flags = {};
            e.playerFacing = 'toward';
            e.playerDir = 1;
            e.updateInventoryUI();
        });
        await page.keyboard.press('F7');
        await page.locator('.slot-action', { hasText: 'Load' }).first().click();
        await page.keyboard.press('Space');
        const after = await page.evaluate(() => {
            const e = window.engine;
            return {
                room: e.currentRoomId, score: e.score,
                inventory: [...e.inventory], facing: e.playerFacing, dir: e.playerDir,
                alarm: e.getFlag('alarm_active')
            };
        });
        expect(after.room).toBe(before.room);
        expect(after.score).toBe(before.score);
        expect(after.inventory).toEqual(before.inventory);
        expect(after.facing).toBe(before.facing);
        expect(after.dir).toBe(before.dir);
        expect(after.alarm).toBe(true);
    });

    test('malformed saves are rejected without breaking the world', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        const cases = [
            'not json at all',
            '{"version":1,"currentRoomId":"corridor","playerX":320,"playerY":330,"inventory":[],"score":1e400,"flags":{}}',
            JSON.stringify({ version: 1, currentRoomId: 'corridor' }),
            JSON.stringify({ version: 99, currentRoomId: 'corridor', playerX: 1, playerY: 1, inventory: [], score: 0, flags: {} }),
            JSON.stringify({ version: 1, currentRoomId: 'corridor', playerX: 'x', playerY: 1, inventory: [], score: 0, flags: {} }),
            JSON.stringify({ version: 1, currentRoomId: 'corridor', playerX: 1, playerY: 1, inventory: 'nope', score: 0, flags: {} }),
            JSON.stringify({ version: 1, currentRoomId: 'corridor', playerX: 1, playerY: 1, inventory: [], score: 0, flags: [] })
        ];
        for (const raw of cases) {
            await page.evaluate((value) => {
                window.engine.goToRoom('broom_closet', 320, 330);
                window.engine.roomTransition = 0;
                localStorage.setItem('starsweeper_save_0', value);
            }, raw);
            await page.keyboard.press('F7');
            await page.locator('.slot-action', { hasText: 'Load' }).first().click();
            await page.keyboard.press('Escape');
            expect(await page.evaluate(() => window.engine.currentRoomId)).toBe('broom_closet');
        }
    });

    test('the parser accepts synonyms, casing and USE X ON Y', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('corridor', 320, 320);
            e.roomTransition = 0;
            e.addToInventory('keycard');
        });
        for (const command of ['look at shelves', 'EXAMINE SHELVES', '  look   shelves  ']) {
            await runClassicCommand(page, command);
            const message = await page.evaluate(() => window.engine.message);
            expect(message, `parser rejected: ${command}`).not.toMatch(/don't understand|Nothing happens/i);
        }
        await runClassicCommand(page, 'USE KEYCARD ON DOOR');
        expect(await page.evaluate(() => window.engine.message)).toBeTruthy();
    });

    test('a one-shot dialog option cannot be taken twice', async ({ page }) => {
        await clearState(page);
        await finishIntro(page, 'c');
        const result = await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('cantina', 320, 320);
            e.roomTransition = 0;
            e.addToInventory('drink');
            const openOptions = () => {
                e.startDialog('zorthak');
                for (let i = 0; i < 10 && e.activeDialog && e.activeDialog.phase !== 'options'; i++) {
                    e._advanceDialog();
                }
                return (e.activeDialog && e.activeDialog.visibleOptions) || [];
            };
            const offered = openOptions();
            const index = offered.findIndex((o) => o.text.includes('have this ale'));
            e.selectDialogOption(index);
            // Advance past the response so the option's action runs.
            for (let i = 0; i < 5 && e.activeDialog && e.activeDialog.phase === 'response'; i++) {
                e._advanceDialog();
            }
            e.activeDialog = null;
            e.textWindow = null;
            const stillOffered = openOptions().some((o) => o.text.includes('have this ale'));
            e.activeDialog = null;
            e.textWindow = null;
            return { index, stillOffered, hasDrink: e.hasItem('drink') };
        });
        expect(result.index).toBeGreaterThanOrEqual(0);
        expect(result.hasDrink).toBe(false);
        expect(result.stillOffered).toBe(false);
    });

    test('clicking a door walks the player through it', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('corridor', 320, 320);
            e.roomTransition = 0;
            e.setAction('walk');
        });
        // Click the real hotspot rectangle rather than calling onExit directly, so
        // hit-testing, walk-to targeting and the exit trigger are all exercised.
        const target = await page.evaluate(() => {
            const e = window.engine;
            const hs = e.rooms.corridor.hotspots.find((h) => h.name === 'Engine Room');
            return { x: hs.x + hs.w / 2, y: hs.y + hs.h / 2 };
        });
        const canvas = page.locator('#game-canvas');
        const box = await canvas.boundingBox();
        await page.mouse.click(box.x + (target.x / 640) * box.width, box.y + (target.y / 400) * box.height);
        await expect
            .poll(() => page.evaluate(() => window.engine.currentRoomId), { timeout: 15000 })
            .toBe('engine_room');
    });

    test('desert exposure kills an unequipped player and restarts clean', async ({ page }) => {
        await clearState(page);
        await finishIntro(page);
        const dead = await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('desert', 320, 320);
            e.roomTransition = 0;
            e.inventory = [];
            e.setFlag('used_kit', false);
            e.setFlag('desert_timer', 0);
            e.rooms.desert.onUpdate(e, 46000);
            return e.dead;
        });
        expect(dead).toBe(true);
        await page.keyboard.press('r');
        const state = await page.evaluate(() => ({
            dead: window.engine.dead,
            score: window.engine.score,
            room: window.engine.currentRoomId
        }));
        expect(state.dead).toBe(false);
        expect(state.score).toBe(0);
    });
});

test('installed app falls back to cache when navigation stalls', async ({ page }) => {
    await clearState(page);
    await ensureServiceWorkerControl(page);
    const started = Date.now();
    // The worker gives the network 3s before serving the cached shell. A 9s stall
    // makes the two outcomes unambiguous: without the fallback this could not
    // resolve before 9s, so a generous 7s ceiling still proves the cache served it
    // without depending on a few hundred milliseconds of browser overhead.
    const response = await page.goto('/index.html?delay=9000', { waitUntil: 'domcontentloaded', timeout: 15000 });
    expect(response.status()).toBe(200);
    expect(Date.now() - started).toBeLessThan(7000);
    await expect(page.locator('#game-canvas')).toBeVisible();
});

test('production security headers are served', async ({ request }) => {
    const response = await request.get('/');
    expect(response.headers()['x-content-type-options']).toBe('nosniff');
    expect(response.headers()['referrer-policy']).toBe('no-referrer');
    expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
});
