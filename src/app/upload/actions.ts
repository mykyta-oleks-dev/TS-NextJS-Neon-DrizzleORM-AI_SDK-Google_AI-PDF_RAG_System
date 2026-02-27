// src/app/upload/actions.ts
'use server';

import { PDFParse } from 'pdf-parse';
import { db } from '@/lib/db-config';
import { documents } from '@/lib/db-schema';
import { generateEmbeddings } from '@/lib/embeddings';
import { chunkContent } from '@/lib/chunking';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export async function processPdfFile(formData: FormData) {
	try {
		const { userId } = await auth();

		if (!userId) {
			// Redirect to sign-in page if not authenticated
			redirect('/');
		}

		const file = formData.get('pdf') as File;

		if (file?.type !== 'application/pdf') {
			return {
				success: false,
				error: 'Please upload a valid PDF file',
			};
		}

		// Convert File to Buffer and extract text
		const bytes = await file.arrayBuffer();
		const uint8Array = new Uint8Array(bytes);
		const parser = new PDFParse(uint8Array);
		const data = await parser.getText({
			pageJoiner: '',
		});

		if (!data.text || data.text.trim().length === 0) {
			return {
				success: false,
				error: 'No text found in PDF',
			};
		}

		// Chunk the text
		const chunks = await chunkContent(data.text);

		// Generate embeddings
		const embeddings = await generateEmbeddings(chunks);

		// Store in database
		const records = chunks.map((chunk, index) => ({
			content: chunk,
			embedding: embeddings[index],
			userId,
			name: file.name,
		}));

		await db.insert(documents).values(records);

		return {
			success: true,
			message: `Created ${records.length} searchable chunks`,
		};
	} catch (error) {
		console.error('PDF processing error:', error);
		return {
			success: false,
			error: 'Failed to process PDF',
		};
	}
}
