// src/Courses/findAll.js
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

function parseArgs() {
  const args = Object.fromEntries(
    process.argv.slice(2).map(kv => {
      const [k, ...rest] = kv.replace(/^--/, '').split('=');
      return [k, rest.join('=')];
    })
  );
  return args;
}

async function main() {
  const args = parseArgs();
  const where = {};

  // SQLite não suporta { mode: 'insensitive' } no filtro.
  // Usamos apenas 'contains'. (Se quiser case-insensitive, dá para filtrar em memória depois.)
  if (args.name) where.name = { contains: args.name };

  const courses = await prisma.course.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });

  console.log(courses);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
