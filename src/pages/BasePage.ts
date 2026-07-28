import { expect, Page, Locator } from '@playwright/test';

export abstract class BasePage {
    protected abstract readonly path: string;

    constructor(protected readonly page: Page) {}

    public async goto(): Promise<void> {
        await this.page.goto(this.path);
    }

    public async reload(): Promise<void> {
        await this.page.reload();
    }

    protected async click(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.click();
    }

    protected async fill(locator: Locator, value: string): Promise<void> {
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.fill(value);
    }

    protected async press(locator: Locator, key: string): Promise<void> {
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.press(key);
    }

    protected async check(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.check();
    }

    protected async uncheck(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.uncheck();
    }
}
