import { db } from "./db";
import { categories, flashcards, studyProgress, quizAttempts, knowledgeBaseResources } from "@shared/schema";
import { eq, inArray, sql } from "drizzle-orm";
import { CONTENT_VERSION, SEED_CATEGORIES, SEED_DOCUMENTS, SEED_FLASHCARDS } from "./seed-data";

const LEGACY_DOC_FILENAMES = [
  "Guía Maestra de Estudio para el Examen 2-14 (3).pdf",
  "Examen seguros.docx",
];

export async function seedDatabase() {
  // Ensure new nullable columns exist even before an explicit drizzle-kit push
  await db.execute(sql`
    ALTER TABLE flashcards
      ADD COLUMN IF NOT EXISTS options jsonb,
      ADD COLUMN IF NOT EXISTS correct_index integer,
      ADD COLUMN IF NOT EXISTS explanation text,
      ADD COLUMN IF NOT EXISTS source text;
  `);

  const existingCats = await db.select().from(categories);
  const expectedNames = new Set(SEED_CATEGORIES.map((c) => c.name));
  const alreadyMigrated =
    existingCats.length === SEED_CATEGORIES.length &&
    existingCats.every((c) => expectedNames.has(c.name));

  if (!alreadyMigrated) {
    console.log(`Migrating study content to ${CONTENT_VERSION}...`);
    await db.delete(studyProgress);
    await db.delete(quizAttempts);
    await db.delete(flashcards);
    await db.delete(categories);

    const insertedCats = await db
      .insert(categories)
      .values(SEED_CATEGORIES)
      .returning();

    const catMap: Record<string, number> = {};
    insertedCats.forEach((c) => {
      catMap[c.name] = c.id;
    });

    const allFlashcards = SEED_FLASHCARDS.map((card) => ({
      categoryId: catMap[card.categoryName],
      question: card.question,
      answer: card.answer,
      hint: card.hint,
      options: card.options,
      correctIndex: card.correctIndex,
      explanation: card.explanation,
      source: card.source,
    }));

    const batchSize = 100;
    for (let i = 0; i < allFlashcards.length; i += batchSize) {
      await db.insert(flashcards).values(allFlashcards.slice(i, i + batchSize));
    }

    console.log(
      `Database seeded (${CONTENT_VERSION}) with ${allFlashcards.length} flashcards across ${insertedCats.length} categories`
    );
  } else {
    console.log(`Study content already at ${CONTENT_VERSION}; skipping reseed.`);
  }

  // Sync Knowledge Base / Documentación resources cleanly (idempotent)
  const existingDocs = await db.select().from(knowledgeBaseResources);
  const hasLegacyDocs = existingDocs.some((d) => LEGACY_DOC_FILENAMES.includes(d.fileName));
  if (hasLegacyDocs) {
    await db
      .delete(knowledgeBaseResources)
      .where(inArray(knowledgeBaseResources.fileName, LEGACY_DOC_FILENAMES));
  }

  const remainingDocs = hasLegacyDocs
    ? existingDocs.filter((d) => !LEGACY_DOC_FILENAMES.includes(d.fileName))
    : existingDocs;
  const existingPaths = new Set(remainingDocs.map((d) => d.objectPath));
  const missingDocs = SEED_DOCUMENTS.filter((d) => !existingPaths.has(d.objectPath));

  if (missingDocs.length > 0) {
    await db.insert(knowledgeBaseResources).values(missingDocs);
    console.log(`Knowledge base synced with ${missingDocs.length} study documents`);
  }
}
