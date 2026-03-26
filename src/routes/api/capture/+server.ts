import { json } from '@sveltejs/kit';
import { captureTossChart } from '$lib/server/toss-capture';
import type { RequestHandler } from './$types';
import type { TossChartCaptureRequest } from '$lib/types/toss';

export const POST: RequestHandler = async ({ request }) => {
	const body = (await request.json()) as TossChartCaptureRequest;

	if (!body?.url) {
		return json({ ok: false, error: 'url is required' }, { status: 400 });
	}

	const result = await captureTossChart(body);
	return json(result);
};
