// src/repositories/recipeRepository.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const recipeRepository = {
  async getAllRecipes() {
    return prisma.recipe.findMany({
      include: {
        ingredients: true,
        instructions: true,
        tags: true,
      },
    });
  },

  async getRecipeById(id) {
    return prisma.recipe.findUnique({
      where: { id },
      include: {
        ingredients: true,
        instructions: true,
        tags: true,
      },
    });
  },

  async createRecipe(data) {
    return prisma.recipe.create({
      data: {
        name: data.name,
        prepTimeMinutes: data.prepTimeMinutes,
        cookTimeMinutes: data.cookTimeMinutes,
        servings: data.servings,
        difficulty: data.difficulty,
        cuisine: data.cuisine,
        caloriesPerServing: data.caloriesPerServing,
        userId: data.userId,
        image: data.image,
        rating: data.rating,
        reviewCount: data.reviewCount,
        mealTypes: data.mealTypes,

        // mapeia cada string para um objeto { name }
        ingredients: {
          create: (data.ingredients || []).map(name => ({ name })),
        },
        instructions: {
          create: (data.instructions || []).map(description => ({ description })),
        },
        tags: {
          create: (data.tags || []).map(name => ({ name })),
        },
      },
      include: {
        ingredients: true,
        instructions: true,
        tags: true,
      },
    });
  },

  async updateRecipe(id, data) {
    // Se quiser suportar atualização completa de arrays, terá que:
    // - deletar os filhos antigos (deleteMany) e criar os novos, ou usar upsert.
    // Aqui deixamos apenas campos simples.
    return prisma.recipe.update({
      where: { id },
      data: {
        name: data.name,
        prepTimeMinutes: data.prepTimeMinutes,
        cookTimeMinutes: data.cookTimeMinutes,
        servings: data.servings,
        difficulty: data.difficulty,
        cuisine: data.cuisine,
        caloriesPerServing: data.caloriesPerServing,
        userId: data.userId,
        image: data.image,
        rating: data.rating,
        reviewCount: data.reviewCount,
        mealTypes: data.mealTypes,
        // se quiser atualizar arrays, adicione lógica aqui
      },
      include: {
        ingredients: true,
        instructions: true,
        tags: true,
      },
    });
  },
};
