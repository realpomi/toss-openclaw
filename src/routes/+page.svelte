<script lang="ts">
	let url = $state('https://tossinvest.com');
	let selector = $state('canvas, [role="img"], svg');
	let waitForSelector = $state('');
	let notes = $state('');
	let loading = $state(false);
	let error = $state('');
	let captureMeta = $state<Record<string, string> | null>(null);
	let previewSrc = $state('');
	let analysis = $state<{
		summary: string;
		observations: string[];
		riskFlags: string[];
		nextIdeas: string[];
		disclaimer: string;
	} | null>(null);

	const runAnalyze = async () => {
		loading = true;
		error = '';
		captureMeta = null;
		previewSrc = '';
		analysis = null;

		try {
			const captureResponse = await fetch('/api/capture', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ url, selector, waitForSelector })
			});

			const captureData = await captureResponse.json();
			if (!captureResponse.ok) throw new Error(captureData.error ?? 'capture failed');

			captureMeta = {
				url: captureData.url,
				title: captureData.title,
				capturedAt: captureData.capturedAt,
				selector: captureData.selector
			};
			previewSrc = `data:${captureData.contentType};base64,${captureData.imageBase64}`;

			const analyzeResponse = await fetch('/api/analyze', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ url, selector, waitForSelector, notes })
			});

			const analyzeData = await analyzeResponse.json();
			if (!analyzeResponse.ok) throw new Error(analyzeData.error ?? 'analysis failed');

			analysis = analyzeData.analysis;
		} catch (err) {
			error = err instanceof Error ? err.message : 'unknown error';
		} finally {
			loading = false;
		}
	};
</script>

<svelte:head>
	<title>toss-openclaw</title>
	<meta
		name="description"
		content="Browserless + Playwright 기반 토스 차트 캡처/분석 스타터"
	/>
</svelte:head>

<div class="page">
	<section class="hero">
		<p class="eyebrow">toss-openclaw</p>
		<h1>토스 차트 캡처/분석 스타터</h1>
		<p class="lead">
			SvelteKit + Bun + remote Playwright(browserless) 조합으로 차트 스냅샷을 수집하고,
			후속 분석 파이프라인을 붙일 수 있게 만든 시작점.
		</p>
	</section>

	<section class="panel form-panel">
		<label>
			<span>Target URL</span>
			<input bind:value={url} placeholder="https://tossinvest.com/stock/...?code=..." />
		</label>

		<label>
			<span>Chart selector</span>
			<input bind:value={selector} placeholder="canvas, [role='img'], svg" />
		</label>

		<label>
			<span>Wait for selector (optional)</span>
			<input bind:value={waitForSelector} placeholder="[data-testid='chart']" />
		</label>

		<label>
			<span>Analysis notes (optional)</span>
			<textarea
				bind:value={notes}
				rows="4"
				placeholder="예: 최근 20일 이평선/거래량 위주로 확인"
			></textarea>
		</label>

		<button onclick={runAnalyze} disabled={loading}>
			{#if loading}처리 중...{:else}캡처 + 분석 실행{/if}
		</button>

		{#if error}
			<p class="error">{error}</p>
		{/if}
	</section>

	{#if captureMeta}
		<section class="panel">
			<h2>캡처 메타데이터</h2>
			<ul>
				{#each Object.entries(captureMeta) as [key, value]}
					<li><strong>{key}</strong>: {value}</li>
				{/each}
			</ul>
			{#if previewSrc}
				<img class="preview" src={previewSrc} alt="chart preview" />
			{/if}
		</section>
	{/if}

	{#if analysis}
		<section class="panel">
			<h2>초기 분석 결과</h2>
			<p>{analysis.summary}</p>

			<h3>관찰 포인트</h3>
			<ul>
				{#each analysis.observations as item}
					<li>{item}</li>
				{/each}
			</ul>

			<h3>리스크</h3>
			<ul>
				{#each analysis.riskFlags as item}
					<li>{item}</li>
				{/each}
			</ul>

			<h3>다음 단계</h3>
			<ul>
				{#each analysis.nextIdeas as item}
					<li>{item}</li>
				{/each}
			</ul>

			<p class="disclaimer">{analysis.disclaimer}</p>
		</section>
	{/if}
</div>

<style>
	:global(body) {
		margin: 0;
		font-family:
			Inter,
			system-ui,
			sans-serif;
		background: #0b1020;
		color: #e5eefc;
	}

	.page {
		max-width: 960px;
		margin: 0 auto;
		padding: 48px 20px 80px;
	}

	.hero {
		margin-bottom: 28px;
	}

	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: #7dd3fc;
		font-size: 0.82rem;
	}

	h1 {
		font-size: clamp(2rem, 5vw, 3.2rem);
		margin: 0.4rem 0 0.8rem;
	}

	.lead {
		max-width: 760px;
		color: #c8d7ee;
		line-height: 1.6;
	}

	.panel {
		background: rgba(15, 23, 42, 0.84);
		border: 1px solid rgba(148, 163, 184, 0.18);
		border-radius: 18px;
		padding: 20px;
		margin-top: 18px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.24);
	}

	.form-panel {
		display: grid;
		gap: 16px;
	}

	label {
		display: grid;
		gap: 8px;
	}

	span {
		font-size: 0.92rem;
		color: #b9c9e2;
	}

	input,
	textarea {
		width: 100%;
		padding: 12px 14px;
		border-radius: 12px;
		border: 1px solid rgba(148, 163, 184, 0.2);
		background: #020817;
		color: inherit;
		box-sizing: border-box;
	}

	button {
		border: 0;
		border-radius: 12px;
		padding: 14px 18px;
		background: linear-gradient(135deg, #38bdf8, #8b5cf6);
		color: white;
		font-weight: 700;
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.65;
		cursor: wait;
	}

	.preview {
		width: 100%;
		margin-top: 16px;
		border-radius: 12px;
		border: 1px solid rgba(148, 163, 184, 0.16);
	}

	ul {
		padding-left: 20px;
		line-height: 1.6;
	}

	.error {
		color: #fca5a5;
		margin: 0;
	}

	.disclaimer {
		color: #94a3b8;
		font-size: 0.92rem;
	}
</style>
