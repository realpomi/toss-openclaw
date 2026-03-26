import { withRemotePage } from '$lib/server/browserless';
import type {
	TossChartAnalyzeRequest,
	TossChartAnalyzeResult,
	TossChartCaptureRequest,
	TossChartCaptureResult
} from '$lib/types/toss';

function pickTargetSelector(request: TossChartCaptureRequest) {
	return request.selector ?? 'canvas, [role="img"], svg';
}

export async function captureTossChart(
	request: TossChartCaptureRequest
): Promise<TossChartCaptureResult> {
	const selector = pickTargetSelector(request);

	return withRemotePage(async (page) => {
		await page.goto(request.url, { waitUntil: 'domcontentloaded' });

		if (request.waitForSelector) {
			await page.waitForSelector(request.waitForSelector);
		}

		const title = await page.title();
		const locator = page.locator(selector).first();
		await locator.waitFor();
		const screenshot = await locator.screenshot({ type: 'png' });

		return {
			ok: true,
			url: request.url,
			title,
			capturedAt: new Date().toISOString(),
			selector,
			imageBase64: screenshot.toString('base64'),
			contentType: 'image/png'
		};
	});
}

export async function analyzeTossChart(
	request: TossChartAnalyzeRequest
): Promise<TossChartAnalyzeResult> {
	const capture = await captureTossChart(request);

	return {
		ok: true,
		capture: {
			ok: capture.ok,
			url: capture.url,
			title: capture.title,
			capturedAt: capture.capturedAt,
			selector: capture.selector,
			contentType: capture.contentType
		},
		analysis: {
			summary:
				'초기 스캐폴드 단계에서는 자동 해석 모델 대신 규칙 기반 요약 자리만 제공합니다. 다음 단계에서 OpenAI/Anthropic/Gemini 비전 모델을 붙이면 실제 차트 해석으로 확장할 수 있습니다.',
			observations: [
				'브라우저리스 원격 크롬으로 대상 셀렉터를 캡처합니다.',
				'현재 응답은 캡처 메타데이터와 후속 분석 포인트를 함께 반환합니다.',
				request.notes ? `사용자 메모: ${request.notes}` : '사용자 메모 없음'
			],
			riskFlags: [
				'토스 서비스 정책과 robots, 로그인/약관 범위를 먼저 확인해야 합니다.',
				'차트 렌더링 구조가 바뀌면 selector 전략이 깨질 수 있습니다.',
				'매매 판단 자동화로 바로 연결하지 말고 검증 단계를 두는 편이 안전합니다.'
			],
			nextIdeas: [
				'종목/URL 프리셋 저장',
				'주기 실행 + DB 적재',
				'비전 모델 기반 패턴 해석',
				'Discord 알림 연동'
			],
			disclaimer: '이 결과는 투자 조언이 아니라 개발용 샘플 응답입니다.'
		}
	};
}
