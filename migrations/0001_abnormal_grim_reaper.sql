CREATE TABLE "documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"embedding" halfvec(3072),
	"name" varchar NOT NULL,
	"userId" varchar NOT NULL
);
--> statement-breakpoint
CREATE INDEX "embeddingIndex" ON "documents" USING hnsw ("embedding" halfvec_cosine_ops);