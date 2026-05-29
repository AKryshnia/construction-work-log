import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const WORK_TYPES: Array<{ name: string; defaultUnit: string }> = [
  { name: 'Кладка перегородок', defaultUnit: 'м²' },
  { name: 'Монтаж опалубки', defaultUnit: 'м²' },
  { name: 'Армирование', defaultUnit: 'кг' },
  { name: 'Бетонирование', defaultUnit: 'м³' },
  { name: 'Штукатурные работы', defaultUnit: 'м²' },
  { name: 'Монтаж инженерных сетей', defaultUnit: 'м' },
];

/**
 * Идемпотентный seed: upsert по уникальному `name`, поэтому повторный запуск
 * не создаёт дубликаты и не падает на уже существующих данных.
 */
async function main(): Promise<void> {
  for (const workType of WORK_TYPES) {
    await prisma.workType.upsert({
      where: { name: workType.name },
      update: { defaultUnit: workType.defaultUnit },
      create: workType,
    });
  }
  console.log(`Seed complete: ${WORK_TYPES.length} work types ensured.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
