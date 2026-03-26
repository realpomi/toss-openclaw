import { chromium, type Browser, type Page } from 'playwright-core';
import { browserlessWsEndpoint, navigationTimeoutMs } from '$lib/server/env';

export async function withRemotePage<T>(
	fn: (page: Page, browser: Browser) => Promise<T>
): Promise<T> {
	const browser = await chromium.connect(browserlessWsEndpoint);
	const context = await browser.newContext({
		viewport: { width: 1440, height: 1024 },
		deviceScaleFactor: 1
	});
	const page = await context.newPage();
	page.setDefaultNavigationTimeout(navigationTimeoutMs);
	page.setDefaultTimeout(navigationTimeoutMs);

	try {
		return await fn(page, browser);
	} finally {
		await context.close();
		await browser.close();
	}
}
