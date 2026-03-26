import { tossBaseUrl } from '$lib/server/env';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {
		exampleUrl: tossBaseUrl
	};
};
