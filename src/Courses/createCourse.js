// cria curso via CLI: --name --duration --description
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const args = Object.fromEntries(
  process.argv.slice(2).map(kv => {
    const [k, ...rest] = kv.replace(/^--/, '').split('=');
    return [k, rest.join('=')];
  })
);

async function main() {
  const { name, duration, description } = args;
  if (!name || !duration) {
    console.error('Uso: node src/Courses/createCourse.js --name="Curso X" --duration=200 [--description="Texto"]');
    process.exit(1);
  }
  const course = await prisma.course.create({
    data: { name, duration: Number(duration), description }
  });
  console.log(course);
}
main().catch(console.error).finally(() => prisma.$disconnect());
