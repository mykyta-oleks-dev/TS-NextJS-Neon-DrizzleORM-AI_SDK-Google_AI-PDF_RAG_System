// src/lib/search.ts
import { and, cosineDistance, desc, eq, gt, sql } from 'drizzle-orm';
import { db } from './db-config';
import { documents } from './db-schema';
import { generateEmbedding } from './embeddings';

/**
 * Search for similar documents using Drizzle ORM with cosineDistance
 */
export async function searchDocuments(
	userId: string,
	query: string,
	limit: number = 5,
	threshold: number = 0.5,
	documentName?: string,
) {
	// Generate embedding for the search query
	const embedding = await generateEmbedding(query);

	// Calculate similarity using Drizzle's cosineDistance function
	// This creates a SQL expression for similarity calculation
	const similarity = sql<number>`1 - (${cosineDistance(
		documents.embedding,
		embedding,
	)})`;

	const conditions = [
		eq(documents.userId, userId),
		gt(similarity, threshold),
	];

	if (documentName) {
		conditions.push(eq(documents.name, documentName));
	}

	// Use Drizzle's query builder for the search
	const similarDocuments = await db
		.select({
			id: documents.id,
			content: documents.content,
			similarity,
		})
		.from(documents)
		.where(and(...conditions))
		.orderBy(desc(similarity))
		.limit(limit);

	return similarDocuments;
}
