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
  const { id, name, duration, description } = parseArgs();
  if (!id) {
    console.error('Uso: node src/Courses/update.js --id=<UUID> [--name="Novo nome"] [--duration=300] [--description="Texto"]');
    process.exit(1);
  }
  const data = {};
  if (name) data.name = name;
  if (description !== undefined) data.description = description;
  if (duration !== undefined) data.duration = Number(duration);

  if (Object.keys(data).length === 0) {
    console.error('Nada para atualizar. Informe pelo menos um campo: --name, --description, --duration');
    process.exit(1);
  }

  const updated = await prisma.course.update({ where: { id }, data });
  console.log(updated);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
