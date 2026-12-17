-- AlterTable
ALTER TABLE "Idea" ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "idea_embeddings" (
    "idea_id" TEXT NOT NULL,
    "embedding" DOUBLE PRECISION[],
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "idea_embeddings_pkey" PRIMARY KEY ("idea_id")
);

-- AddForeignKey
ALTER TABLE "idea_embeddings" ADD CONSTRAINT "idea_embeddings_idea_id_fkey" FOREIGN KEY ("idea_id") REFERENCES "Idea"("id") ON DELETE CASCADE ON UPDATE CASCADE;
