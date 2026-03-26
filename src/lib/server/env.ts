import { env } from '$env/dynamic/private';

export const browserlessWsEndpoint =
	env.BROWSERLESS_WS_ENDPOINT ?? 'ws://127.0.0.1:3001?token=local-dev-token';

export const tossBaseUrl = env.TOSS_BASE_URL ?? 'https://tossinvest.com';

export const navigationTimeoutMs = Number(env.PLAYWRIGHT_NAVIGATION_TIMEOUT_MS ?? '30000');
