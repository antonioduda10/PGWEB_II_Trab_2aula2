// src/Modules/createModuleByCourseName.js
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
  const { courseName, name, description } = args;

  if (!courseName || !name || !description) {
    console.error('Uso: node src/Modules/createModuleByCourseName.js --courseName="Curso de Java" --name="Introdução" --description="Visão geral"');
    process.exit(1);
  }

  const course = await prisma.course.findUnique({ where: { name: courseName } });
  if (!course) {
    console.error(`Curso não encontrado: "${courseName}". Verifique com "npm run course:all" ou no Prisma Studio.`);
    process.exit(1);
  }

  try {
    const mod = await prisma.module.create({
      data: { courseId: course.id, name, description }
    });
    console.log(mod);
  } catch (e) {
    if (e?.code === 'P2002') {
      console.error(`Já existe um módulo "${name}" para o curso "${courseName}" (unicidade por curso). Use outro nome.`);
    } else {
      console.error(e);
    }
    process.exit(1);
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
