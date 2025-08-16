// src/Modules/createModule.js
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
  const { courseId, name, description } = args;

  if (!courseId || !name || !description) {
    console.error('Uso: node src/Modules/createModule.js --courseId=<UUID> --name="Módulo X" --description="Texto"');
    process.exit(1);
  }

  // 1) Verifica se o curso existe
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) {
    console.error(`Curso não encontrado para id=${courseId}. Use "npm run course:all" ou o Prisma Studio para copiar o id correto.`);
    process.exit(1);
  }

  // 2) Cria módulo vinculado (nested create)
  const updatedCourse = await prisma.course.update({
    where: { id: courseId },
    data: {
      modules: {
        create: { name, description }
      }
    },
    include: { modules: true }
  });

  // Mostra apenas o módulo recém-criado
  const created = updatedCourse.modules[updatedCourse.modules.length - 1];
  console.log(created);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
