const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

// The game canvas is not introspectable by axe, so these scans target the DOM
// chrome around it: landmarks, headings, controls, live regions and the modal.
async function scan(page) {
    const results = await new AxeBuilder({ page }).analyze();
    return results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
}

function describeViolations(violations) {
    return violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s)`).join('\n');
}

async function startGame(page) {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.keyboard.press('e');
    await page.waitForFunction(
        () => !!window.engine && !window.engine.titleScreen && !!window.engine.cutscene,
        null,
        { timeout: 10000 }
    );
    for (let index = 0; index < 40; index++) {
        if (await page.evaluate(() => !window.engine.cutscene)) break;
        await page.keyboard.press('Space');
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve())));
    }
    await page.waitForFunction(() => window.engine.currentRoomId === 'broom_closet' && !window.engine.cutscene);
}

test.describe('accessibility conformance', () => {
    test('unreadable saves remain visible and require confirmation to delete', async ({ page }) => {
        await startGame(page);
        await page.evaluate(() => {
            localStorage.setItem(window.engine.getSaveKey(0), 'not json');
            window.engine.openSaveModal('load');
        });
        await expect(page.locator('.slot-name').first()).toHaveText('Slot 1: Unreadable save');
        await expect(page.getByRole('button', { name: 'Load Slot 1', exact: true })).toBeEnabled();
        await page.getByRole('button', { name: 'Delete Slot 1', exact: true }).click();
        await page.getByRole('button', { name: 'Keep Slot 1', exact: true }).click();
        expect(await page.evaluate(() => localStorage.getItem(window.engine.getSaveKey(0)))).toBe('not json');
    });

    for (const viewport of [
        { width: 1280, height: 900 },
        { width: 320, height: 568 },
        { width: 844, height: 390 }
    ]) {
        test(`release controls fit ${viewport.width}x${viewport.height}`, async ({ page }, testInfo) => {
            await page.setViewportSize(viewport);
            await startGame(page);
            const tools = page.locator('#btn-tools');
            if (await tools.isVisible()) await tools.click();
            const overflowing = await page.locator('#save-load-bar button').evaluateAll(buttons => buttons
                .filter(button => {
                    const bounds = button.getBoundingClientRect();
                    return button.getClientRects().length &&
                        (button.scrollWidth > button.clientWidth || bounds.left < 0 || bounds.right > innerWidth);
                })
                .map(button => button.textContent));
            expect(overflowing).toEqual([]);
            await page.evaluate(() => window.engine.saveGame(0));
            await page.keyboard.press('F7');
            await page.getByRole('button', { name: 'Delete Slot 1', exact: true }).click();
            const modal = page.locator('#save-modal-inner');
            const bounds = await modal.boundingBox();
            expect(bounds.x).toBeGreaterThanOrEqual(0);
            expect(bounds.y).toBeGreaterThanOrEqual(0);
            expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
            expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
            expect(await modal.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
            if (testInfo.project.name === 'chromium') {
                await page.screenshot({ path: testInfo.outputPath('save-confirmation.png') });
            }
            await page.keyboard.press('Escape');
            await page.evaluate(() => {
                const engine = window.engine;
                engine.goToRoom('cantina', 320, 320);
                engine.startDialog('bartender');
                while (engine.activeDialog && engine.activeDialog.phase !== 'options') engine._advanceDialog();
            });
            await page.waitForFunction(() => window.engine.roomTransition === 0);
            await page.locator('#dialog-accessibility-options button').first().focus();
            const conversation = page.locator('#dialog-accessibility');
            expect(await conversation.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
            expect((await page.locator('#game-container').boundingBox()).x).toBeGreaterThanOrEqual(0);
            if (testInfo.project.name === 'chromium') {
                await page.screenshot({ path: testInfo.outputPath('conversation-focus.png') });
            }
        });
    }

    test('reduced motion suppresses screen shake without changing game state', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/?visual-test');
        await page.waitForFunction(() => !!window.engine);
        expect(await page.evaluate(() => {
            window.engine.shake(20);
            return window.engine.screenShake;
        })).toBe(0);
        const control = page.locator('#dialog-accessibility-options');
        await page.evaluate(() => window.engine.renderAccessibleDialogOptions([{ text: 'A conversation choice' }]));
        await control.locator('button').focus();
        await control.locator('button').hover();
        expect(await control.locator('button').evaluate(button => getComputedStyle(button).transform)).toBe('none');
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        expect(await page.evaluate(() => {
            window.engine.shake(20);
            return window.engine.screenShake;
        })).toBe(20);
    });

    test('save deletion requires confirmation and preserves modal focus', async ({ page }) => {
        await startGame(page);
        await page.evaluate(() => window.engine.saveGame(0));
        const saved = await page.evaluate(() => localStorage.getItem(window.engine.getSaveKey(0)));
        await page.locator('#btn-load').evaluate(button => button.focus());
        await page.keyboard.press('F7');
        await expect(page.getByRole('button', { name: 'Load Slot 2', exact: true })).toBeDisabled();
        await page.getByRole('button', { name: 'Delete Slot 1', exact: true }).click();
        await expect(page.getByRole('button', { name: 'Keep Slot 1', exact: true })).toBeFocused();
        await page.locator('#save-modal-close').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByRole('button', { name: 'Confirm delete Slot 1', exact: true })).toBeFocused();
        expect(await page.evaluate(() => localStorage.getItem(window.engine.getSaveKey(0)))).toBe(saved);
        await page.getByRole('button', { name: 'Keep Slot 1', exact: true }).click();
        await expect(page.getByRole('button', { name: 'Load Slot 1', exact: true })).toBeFocused();
        await page.getByRole('button', { name: 'Delete Slot 1', exact: true }).click();
        await page.getByRole('button', { name: 'Confirm delete Slot 1', exact: true }).click();
        expect(await page.evaluate(() => localStorage.getItem(window.engine.getSaveKey(0)))).toBeNull();
        await expect(page.locator('#save-modal-close')).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(page.locator('#save-modal-close')).toBeFocused();
        await page.keyboard.press('Shift+Tab');
        await expect(page.locator('#save-modal-close')).toBeFocused();
        await page.keyboard.press('Escape');
        await expect(page.locator('#save-modal')).toBeHidden();
    });

    test('narration has one live channel and one update per response', async ({ page }) => {
        await startGame(page);
        const updates = await page.evaluate(async () => {
            const region = document.getElementById('canvas-accessibility');
            let count = 0;
            const observer = new MutationObserver(records => { count += records.length; });
            observer.observe(region, { childList: true });
            window.engine.showMessage('A distinct narration response.', { window: true });
            await Promise.resolve();
            observer.disconnect();
            return count;
        });
        await expect(page.locator('#message-area[aria-live], #canvas-accessibility[aria-live]')).toHaveCount(1);
        expect(updates).toBe(1);
        await expect(page.locator('#message-text')).toHaveText('A distinct narration response.');
        await expect(page.locator('#canvas-accessibility')).toHaveText('A distinct narration response.');
    });

    test('focused conversation choices are visible and fit the viewport', async ({ page }) => {
        await startGame(page);
        await page.evaluate(() => {
            const engine = window.engine;
            engine.goToRoom('cantina', 320, 320);
            engine.startDialog('bartender');
            while (engine.activeDialog && engine.activeDialog.phase !== 'options') engine._advanceDialog();
        });
        const choices = page.locator('#dialog-accessibility-options button');
        await choices.first().focus();
        await page.keyboard.press('Tab');
        await expect(choices.nth(1)).toBeFocused();
        const bounds = await page.locator('#dialog-accessibility').boundingBox();
        const viewport = page.viewportSize();
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.y).toBeGreaterThanOrEqual(0);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
        expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
        expect(await choices.nth(1).evaluate(button => button.scrollWidth <= button.clientWidth)).toBe(true);
        await page.keyboard.press('Enter');
        await expect(choices).toHaveCount(0);
    });

    test('the title screen has no serious or critical violations', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium');
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        const violations = await scan(page);
        expect(describeViolations(violations)).toBe('');
    });

    test('gameplay chrome and inventory have no serious or critical violations', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium');
        await startGame(page);
        await page.evaluate(() => {
            window.engine.addToInventory('keycard');
            window.engine.addToInventory('mop_handle');
        });
        const violations = await scan(page);
        expect(describeViolations(violations)).toBe('');
    });

    test('the save modal has no serious or critical violations', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium');
        await startGame(page);
        await page.keyboard.press('F5');
        await expect(page.locator('#save-modal')).toHaveClass(/open/);
        const violations = await scan(page);
        expect(describeViolations(violations)).toBe('');
    });

    test('an open dialog has no serious or critical violations', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'chromium');
        await startGame(page);
        await page.evaluate(() => {
            const e = window.engine;
            e.goToRoom('cantina', 320, 320);
            e.roomTransition = 0;
            e.startDialog('bartender');
            for (let i = 0; i < 10 && e.activeDialog && e.activeDialog.phase !== 'options'; i++) {
                e._advanceDialog();
            }
        });
        await expect(page.locator('#dialog-accessibility-options button').first()).toBeAttached();
        const violations = await scan(page);
        expect(describeViolations(violations)).toBe('');
    });
});
