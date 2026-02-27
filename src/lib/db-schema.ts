import { DIMENSIONS } from "@/constants/embeddings";
import {
	index,
	pgTable,
	serial,
	text,
	halfvec,
	varchar,
} from "drizzle-orm/pg-core";

export const documents = pgTable(
	"documents",
	{
		id: serial("id").primaryKey(),
		content: text("content").notNull(),
		embedding: halfvec("embedding", { dimensions: DIMENSIONS }), // gemini-embedding-001
		name: varchar().notNull(),
		userId: varchar().notNull(),
	},
	(table) => [
		index("embeddingIndex").using(
			"hnsw",
			table.embedding.op("halfvec_cosine_ops"),
		),
	],
);

export type InsertDocument = typeof documents.$inferInsert;
export type SelectDocument = typeof documents.$inferSelect;
