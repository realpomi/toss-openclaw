import { json } from '@sveltejs/kit';
import { analyzeTossChart } from '$lib/server/toss-capture';
import type { RequestHandler } from './$types';
import type { TossChartAnalyzeRequest } from '$lib/types/toss';

export const POST: RequestHandler = async ({ request }) => {
	const body = (await request.json()) as TossChartAnalyzeRequest;

	if (!body?.url) {
		return json({ ok: false, error: 'url is required' }, { status: 400 });
	}

	const result = await analyzeTossChart(body);
	return json(result);
};
