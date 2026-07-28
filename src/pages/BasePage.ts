import { expect, Page, Locator, Request, Response } from '@playwright/test';
import { Logger } from '../core/logger';

type URLMatcher = Parameters<Page['waitForURL']>[0];

type ResponseMatcher = Parameters<Page['waitForResponse']>[0];

type RequestMatcher = Parameters<Page['waitForRequest']>[0];

export abstract class BasePage {
    protected abstract readonly path: string;

    constructor(protected readonly page: Page) {}

    public async goto(): Promise<void> {
        Logger.info(`Navigating to ${this.path}`);
        await this.page.goto(this.path);
    }

    public async reload(): Promise<void> {
        Logger.info('Reloading page');
        await this.page.reload();
    }

    protected async click(locator: Locator): Promise<void> {
        Logger.info('Clicking element');
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.click();
    }

    protected async fill(locator: Locator, value: string): Promise<void> {
        Logger.info('Filling element');
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.fill(value);
    }

    protected async press(locator: Locator, key: string): Promise<void> {
        Logger.info(`Pressing "${key}" key`);
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.press(key);
    }

    protected async check(locator: Locator): Promise<void> {
        Logger.info('Checking checkbox');
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.check();
    }

    protected async uncheck(locator: Locator): Promise<void> {
        Logger.info('Unchecking checkbox');
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();

        await locator.uncheck();
    }

    protected async waitForURL(url: URLMatcher): Promise<void> {
        Logger.info('Waiting for URL');
        await this.page.waitForURL(url);
    }

    protected async waitForResponse(response: ResponseMatcher): Promise<Response> {
        Logger.info('Waiting for request');
        return this.page.waitForResponse(response);
    }

    protected async waitForRequest(request: RequestMatcher): Promise<Request> {
        Logger.info('Waiting for response');
        return this.page.waitForRequest(request);
    }
}
