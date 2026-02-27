// src/lib/embeddings.ts
import { embed, embedMany } from 'ai';
import { google } from '@ai-sdk/google';
import {
	BATCH_SIZE,
	DIMENSIONS,
	MAX_RETRIES,
	PAUSE_MS,
} from '@/constants/embeddings';
import { sleep } from './utils';

export async function generateEmbedding(text: string): Promise<number[]> {
	const input = text.replaceAll(/\w+/g, ' ');

	const { embedding } = await embed({
		model: google.embeddingModel('gemini-embedding-001'),
		value: input,
	});

	return embedding;
}

export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
	const inputs = texts.map((text) => text.replaceAll(/\w+/g, ' '));

	const allEmbeddings: number[][] = [];

	for (let i = 0; i < inputs.length; i += BATCH_SIZE) {
		const currentBatch = i / BATCH_SIZE + 1;
		const batch = inputs.slice(i, i + BATCH_SIZE);

		let retries = 0;
		while (true) {
			try {
				const { embeddings } = await embedMany({
					model: google.embeddingModel('gemini-embedding-001'),
					values: batch,
				});

				allEmbeddings.push(...embeddings);
				break;
			} catch (err: any) {
				retries += 1;

				const isRateLimit =
					err?.message?.toLowerCase().includes('limit') ||
					err?.code === 429;

				if (isRateLimit && retries <= MAX_RETRIES) {
					console.warn(
						`Rate limit hit for batch #${currentBatch}. Waiting 1 minute before retry #${retries}...`,
					);
					await sleep(PAUSE_MS);
				} else {
					console.error('Embedding batch failed:', err);
					throw err;
				}
			}
		}

		if (i + BATCH_SIZE < inputs.length) {
			console.log(
				`Processed batch ${i / BATCH_SIZE + 1}, waiting 1 minute before next batch...`,
			);
			await sleep(PAUSE_MS);
		}
	}

	return allEmbeddings;
}
