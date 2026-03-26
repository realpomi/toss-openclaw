export type TossChartCaptureRequest = {
	url: string;
	selector?: string;
	waitForSelector?: string;
	timeoutMs?: number;
	fullPage?: boolean;
};

export type TossChartCaptureResult = {
	ok: boolean;
	url: string;
	title: string;
	capturedAt: string;
	selector?: string;
	imageBase64: string;
	contentType: 'image/png';
};

export type TossChartAnalyzeRequest = TossChartCaptureRequest & {
	notes?: string;
};

export type TossChartAnalyzeResult = {
	ok: boolean;
	capture: Omit<TossChartCaptureResult, 'imageBase64'>;
	analysis: {
		summary: string;
		observations: string[];
		riskFlags: string[];
		nextIdeas: string[];
		disclaimer: string;
	};
};
