import { Page } from '@playwright/test';

export abstract class BasePage {
    protected abstract readonly path: string;

    constructor(protected readonly page: Page) {}

    public async goto(): Promise<void> {
        await this.page.goto(this.path);
    }

    public async reload(): Promise<void> {
        await this.page.reload();
    }
}
