// src/Courses/create.js
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const args = Object.fromEntries(
  process.argv.slice(2).map(kv => {
    const [k, ...rest] = kv.replace(/^--/, '').split('=');
    return [k, rest.join('=')];
  })
);

const name = args.name ?? 'Curso de Java';
const duration = args.duration ? Number(args.duration) : 250;
const description = args.description ?? 'Curso de Apps com Java';

async function main() {
  // Checa se já existe para informar ação (create/update)
  const existed = await prisma.course.findUnique({ where: { name } });

  const course = await prisma.course.upsert({
    where: { name },                  // campo único
    update: { duration, description },// se existir: atualiza
    create: { name, duration, description } // se não existir: cria
  });

  console.log({ action: existed ? 'updated' : 'created', course });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
