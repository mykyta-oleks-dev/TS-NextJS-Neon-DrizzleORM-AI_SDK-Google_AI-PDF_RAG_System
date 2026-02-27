// src/app/api/chat/route.ts
import { google } from '@ai-sdk/google';
import { convertToModelMessages, stepCountIs, streamText } from 'ai';

export async function POST(req: Request) {
	try {
		const { messages } = await req.json();

		const result = streamText({
			model: google('gemini-2.5-flash'),
			messages: await convertToModelMessages(messages),
			stopWhen: stepCountIs(2),
		});

		return result.toUIMessageStreamResponse();
	} catch (error) {
		console.error('Error streaming chat completion:', error);
		return new Response('Failed to stream chat completion', {
			status: 500,
		});
	}
}
