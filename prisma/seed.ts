import { PrismaClient } from "@prisma/client";
import { categories, countries, indicators, indicatorValues } from "../src/lib/data/seed-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.category.createMany({
    data: categories.map((c) => ({
      name: c.name,
      slug: c.slug,
      icon: c.icon,
      description: c.description,
    })),
    skipDuplicates: true,
  });
  console.log(`Seeded ${categories.length} categories`);

  await prisma.country.createMany({
    data: countries.map((c) => ({
      name: c.name,
      code: c.code,
      region: c.region,
      flag: c.flag,
    })),
    skipDuplicates: true,
  });
  console.log(`Seeded ${countries.length} countries`);

  const allCategories = await prisma.category.findMany();
  const catMap = new Map(allCategories.map((c) => [c.slug, c.id]));

  const indicatorsData = indicators
    .map((ind) => {
      const catId = catMap.get(ind.categorySlug);
      if (!catId) return null;
      return {
        name: ind.name,
        slug: ind.slug,
        categoryId: catId,
        sourceOrg: ind.sourceOrg,
        sourceUrl: ind.sourceUrl,
        methodology: ind.methodology,
        unit: ind.unit,
        description: ind.description,
        higherIsBetter: ind.higherIsBetter,
      };
    })
    .filter(Boolean) as Array<{
    name: string;
    slug: string;
    categoryId: string;
    sourceOrg: string;
    sourceUrl: string;
    methodology: string | null;
    unit: string | null;
    description: string | null;
    higherIsBetter: boolean;
  }>;

  await prisma.indicator.createMany({
    data: indicatorsData,
    skipDuplicates: true,
  });
  console.log(`Seeded ${indicatorsData.length} indicators`);

  const allIndicators = await prisma.indicator.findMany({ select: { id: true, slug: true } });
  const indMap = new Map(allIndicators.map((i) => [i.slug, i.id]));

  const allCountries = await prisma.country.findMany({ select: { id: true, code: true } });
  const countryMap = new Map(allCountries.map((c) => [c.code, c.id]));

  const valuesToInsert = indicatorValues
    .map((v) => {
      const indicatorId = indMap.get(v.indicatorSlug);
      const countryId = countryMap.get(v.countryCode);
      if (!indicatorId || !countryId) return null;
      return {
        indicatorId,
        countryId,
        rank: v.rank,
        score: v.score,
        year: v.year,
        confidence: v.confidence,
        lastUpdated: v.lastUpdated,
        notes: v.notes,
      };
    })
    .filter(Boolean) as Array<{
    indicatorId: string;
    countryId: string;
    rank: number | null;
    score: number | null;
    year: number;
    confidence: string;
    lastUpdated?: string;
    notes?: string;
  }>;

  const BATCH_SIZE = 100;
  for (let i = 0; i < valuesToInsert.length; i += BATCH_SIZE) {
    const batch = valuesToInsert.slice(i, i + BATCH_SIZE);
    await prisma.indicatorValue.createMany({
      data: batch,
      skipDuplicates: true,
    });
  }
  console.log(`Seeded ${valuesToInsert.length} indicator values`);
  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
