import { expect, Page, Locator, Request, Response } from '@playwright/test';

type URLMatcher = Parameters<Page['waitForURL']>[0];

type ResponseMatcher = Parameters<Page['waitForResponse']>[0];

type RequestMatcher = Parameters<Page['waitForRequest']>[0];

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

    protected async waitForURL(url: URLMatcher): Promise<void> {
        await this.page.waitForURL(url);
    }

    protected async waitForResponse(response: ResponseMatcher): Promise<Response> {
        return this.page.waitForResponse(response);
    }

    protected async waitForRequest(request: RequestMatcher): Promise<Request> {
        return this.page.waitForRequest(request);
    }
}
