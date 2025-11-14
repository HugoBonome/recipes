import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

async function main() {

  const recipesDir = path.join(__dirname, 'data', 'receitas');

  const files = fs
    .readdirSync(recipesDir)
    .filter((file) => file.endsWith('.json'));

  console.log(`Encontrados ${files.length} arquivos JSON em ${recipesDir}`);

  for (const file of files) {
    const fullPath = path.join(recipesDir, file);
    const raw = fs.readFileSync(fullPath, 'utf-8');
    let obj;
    try {
      obj = JSON.parse(raw);
    } catch (err) {
      console.error(`Falha em ${file}:`, err);
      continue;
    }

    const data = {
      name: obj.name,
      prepTimeMinutes: obj.prepTimeMinutes ?? null,
      cookTimeMinutes: obj.cookTimeMinutes ?? null,
      servings: obj.servings ?? null,
      difficulty: obj.difficulty ?? null,
      cuisine: obj.cuisine ?? null,
      caloriesPerServing: obj.caloriesPerServing ?? null,
      userId: obj.userId ?? null,
      image: obj.image ?? null,
      rating: obj.rating ?? null,
      reviewCount: obj.reviewCount ?? null,

      mealTypes: Array.isArray(obj.mealType) ? obj.mealType : [],

      ingredients: {
        create: Array.isArray(obj.ingredients)
          ? obj.ingredients.map((ingName) => ({ name: ingName }))
          : [],
      },

      instructions: {
        create: Array.isArray(obj.instructions)
          ? obj.instructions.map((instrDesc) => ({ description: instrDesc }))
          : [],
      },

      tags: {
        create: Array.isArray(obj.tags)
          ? obj.tags.map((tagName) => ({ name: tagName }))
          : [],
      },
    };

    try {
      const inserted = await prisma.recipe.create({
        data,
        include: {
          ingredients: true,
          instructions: true,
          tags: true,
        },
      });
      console.log(
        `Receita inserida (${file}) → id=${inserted.id} | name="${inserted.name}"`
      );
    } catch (err) {
      console.error(`Erro ao inserir receita ${file}:`, err.message);
    }
  }
}

main()
  .catch((e) => {
    console.error('Erro no script:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
