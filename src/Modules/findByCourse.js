// src/Modules/findByCourse.js
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

// parse args estilo --chave=valor
const args = Object.fromEntries(
  process.argv.slice(2).map(kv => {
    const [k, ...rest] = kv.replace(/^--/, '').split('=');
    return [k, rest.join('=')];
  })
);

async function main() {
  let { courseId, courseName } = args;

  if (!courseId && !courseName) {
    console.error('Uso: node src/Modules/findByCourse.js --courseId=<UUID>\n   ou: node src/Modules/findByCourse.js --courseName="Curso de Java"');
    process.exit(1);
  }

  // Se vier apenas o nome, resolve para o id
  if (!courseId && courseName) {
    const course = await prisma.course.findUnique({ where: { name: courseName } });
    if (!course) {
      console.error(`Curso não encontrado: "${courseName}".`);
      process.exit(1);
    }
    courseId = course.id;
  } else {
    // Validar existência do curso pelo ID (mensagem mais clara)
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      console.error(`Curso não encontrado para id=${courseId}.`);
      process.exit(1);
    }
    // Se não veio courseName, não tem problema; seguimos só com o id
  }

  const modules = await prisma.module.findMany({
    where: { courseId },
    orderBy: { createdAt: 'asc' }
  });

  console.log(modules);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
