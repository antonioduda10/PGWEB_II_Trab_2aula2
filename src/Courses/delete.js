import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

function getId() {
  const arg = process.argv.find(a => a.startsWith('--id='));
  if (!arg) {
    console.error('Uso: node src/Courses/delete.js --id=<UUID>');
    process.exit(1);
  }
  return arg.split('=')[1];
}

async function main() {
  const id = getId();
  const deleted = await prisma.course.delete({ where: { id } });
  console.log(deleted);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
