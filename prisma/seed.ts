import { PrismaClient } from "@prisma/client";
import { categories, countries, indicators, indicatorValues } from "../src/lib/data/seed-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        description: cat.description,
      },
    });
  }
  console.log(`Seeded ${categories.length} categories`);

  for (const country of countries) {
    await prisma.country.upsert({
      where: { code: country.code },
      update: {},
      create: {
        name: country.name,
        code: country.code,
        region: country.region,
        flag: country.flag,
      },
    });
  }
  console.log(`Seeded ${countries.length} countries`);

  for (const indicator of indicators) {
    const cat = await prisma.category.findUnique({ where: { slug: indicator.categorySlug } });
    if (!cat) continue;

    await prisma.indicator.upsert({
      where: { slug: indicator.slug },
      update: {},
      create: {
        name: indicator.name,
        slug: indicator.slug,
        categoryId: cat.id,
        sourceOrg: indicator.sourceOrg,
        sourceUrl: indicator.sourceUrl,
        methodology: indicator.methodology,
        unit: indicator.unit,
        description: indicator.description,
        higherIsBetter: indicator.higherIsBetter,
      },
    });
  }
  console.log(`Seeded ${indicators.length} indicators`);

  let valueCount = 0;
  for (const value of indicatorValues) {
    const indicator = await prisma.indicator.findUnique({ where: { slug: value.indicatorSlug } });
    const country = await prisma.country.findUnique({ where: { code: value.countryCode } });
    if (!indicator || !country) continue;

    await prisma.indicatorValue.upsert({
      where: {
        indicatorId_countryId_year: {
          indicatorId: indicator.id,
          countryId: country.id,
          year: value.year,
        },
      },
      update: {},
      create: {
        indicatorId: indicator.id,
        countryId: country.id,
        rank: value.rank,
        score: value.score,
        year: value.year,
        confidence: value.confidence,
        lastUpdated: value.lastUpdated,
        notes: value.notes,
      },
    });
    valueCount++;
  }
  console.log(`Seeded ${valueCount} indicator values`);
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
