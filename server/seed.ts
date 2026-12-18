import { db } from "./db";
import { categories, flashcards, knowledgeBaseResources } from "@shared/schema";
import { eq, inArray, sql } from "drizzle-orm";
import { CONTENT_VERSION, SEED_CATEGORIES, SEED_DOCUMENTS, SEED_FLASHCARDS } from "./seed-data";

const LEGACY_DOC_FILENAMES = [
  "Guía Maestra de Estudio para el Examen 2-14 (3).pdf",
  "Examen seguros.docx",
];

async function insertAllContent() {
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
}

async function syncExistingContent() {
  const existingCats = await db.select().from(categories);
  const catByName = new Map(existingCats.map((c) => [c.name, c]));

  for (const seedCat of SEED_CATEGORIES) {
    const current = catByName.get(seedCat.name);
    if (!current) {
      const [created] = await db.insert(categories).values(seedCat).returning();
      catByName.set(created.name, created);
      continue;
    }
    if (
      current.description !== seedCat.description ||
      current.icon !== seedCat.icon ||
      current.color !== seedCat.color ||
      current.cardCount !== seedCat.cardCount
    ) {
      await db
        .update(categories)
        .set({
          description: seedCat.description,
          icon: seedCat.icon,
          color: seedCat.color,
          cardCount: seedCat.cardCount,
        })
        .where(eq(categories.id, current.id));
    }
  }

  const existingCards = await db.select().from(flashcards);
  const cardsByKey = new Map<string, typeof existingCards>();
  for (const card of existingCards) {
    const key = `${card.categoryId}::${card.question}`;
    const list = cardsByKey.get(key) ?? [];
    list.push(card);
    cardsByKey.set(key, list);
  }

  let updated = 0;
  let inserted = 0;
  const toInsert: Array<{
    categoryId: number;
    question: string;
    answer: string;
    hint: string | null;
    options: string[] | null;
    correctIndex: number | null;
    explanation: string | null;
    source: string | null;
  }> = [];

  for (const seedCard of SEED_FLASHCARDS) {
    const category = catByName.get(seedCard.categoryName);
    if (!category) continue;
    const key = `${category.id}::${seedCard.question}`;
    const matches = cardsByKey.get(key) ?? [];
    const current = matches.shift();
    if (current) {
      const changed =
        current.answer !== seedCard.answer ||
        current.hint !== seedCard.hint ||
        JSON.stringify(current.options ?? null) !== JSON.stringify(seedCard.options ?? null) ||
        current.correctIndex !== seedCard.correctIndex ||
        current.explanation !== seedCard.explanation ||
        current.source !== seedCard.source;
      if (changed) {
        await db
          .update(flashcards)
          .set({
            answer: seedCard.answer,
            hint: seedCard.hint,
            options: seedCard.options,
            correctIndex: seedCard.correctIndex,
            explanation: seedCard.explanation,
            source: seedCard.source,
          })
          .where(eq(flashcards.id, current.id));
        updated += 1;
      }
    } else {
      toInsert.push({
        categoryId: category.id,
        question: seedCard.question,
        answer: seedCard.answer,
        hint: seedCard.hint,
        options: seedCard.options,
        correctIndex: seedCard.correctIndex,
        explanation: seedCard.explanation,
        source: seedCard.source,
      });
    }
  }

  const batchSize = 100;
  for (let i = 0; i < toInsert.length; i += batchSize) {
    await db.insert(flashcards).values(toInsert.slice(i, i + batchSize));
    inserted += toInsert.slice(i, i + batchSize).length;
  }

  for (const seedCat of SEED_CATEGORIES) {
    const category = catByName.get(seedCat.name);
    if (!category) continue;
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(flashcards)
      .where(eq(flashcards.categoryId, category.id));
    const cardCount = Number(count);
    if (category.cardCount !== cardCount) {
      await db.update(categories).set({ cardCount }).where(eq(categories.id, category.id));
    }
  }

  console.log(
    `Study content synced to ${CONTENT_VERSION}: ${updated} updated, ${inserted} inserted; user progress preserved`
  );
}

async function syncDocuments() {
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
  const docsByPath = new Map(remainingDocs.map((d) => [d.objectPath, d]));

  const missingDocs = SEED_DOCUMENTS.filter((d) => !docsByPath.has(d.objectPath));
  if (missingDocs.length > 0) {
    await db.insert(knowledgeBaseResources).values(missingDocs);
    console.log(`Knowledge base synced with ${missingDocs.length} study documents`);
  }

  for (const seedDoc of SEED_DOCUMENTS) {
    const current = docsByPath.get(seedDoc.objectPath);
    if (!current) continue;
    if (
      current.title !== seedDoc.title ||
      current.description !== seedDoc.description ||
      current.fileName !== seedDoc.fileName ||
      current.fileType !== seedDoc.fileType ||
      current.fileSize !== seedDoc.fileSize ||
      current.categoryTag !== seedDoc.categoryTag
    ) {
      await db
        .update(knowledgeBaseResources)
        .set({
          title: seedDoc.title,
          description: seedDoc.description,
          fileName: seedDoc.fileName,
          fileType: seedDoc.fileType,
          fileSize: seedDoc.fileSize,
          categoryTag: seedDoc.categoryTag,
        })
        .where(eq(knowledgeBaseResources.id, current.id));
    }
  }
}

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
  if (existingCats.length === 0) {
    console.log(`Seeding empty database with ${CONTENT_VERSION}...`);
    await insertAllContent();
  } else {
    await syncExistingContent();
  }

  await syncDocuments();
}
