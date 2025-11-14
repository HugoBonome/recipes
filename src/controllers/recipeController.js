// src/controllers/recipeController.js
import { recipeRepository } from '../repositories/recipeRepository.js';
import { RecipeService } from '../services/recipeService.js';

const recipeService = new RecipeService(recipeRepository);

export const recipeController = {
  async get(req, res) {
    try {
      const recipes = await recipeService.getAllRecipes();
      res.json(recipes);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar receitas.' });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const recipe = await recipeService.getRecipeById(Number(id));
      if (!recipe) return res.status(404).json({ error: 'Receita não encontrada.' });
      res.json(recipe);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar receita.' });
    }
  },

  async create(req, res) {
    try {
      const data = req.body;
      const created = await recipeService.createRecipe(data);
      res.status(201).json(created);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao criar receita.' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const data = req.body;
      const updated = await recipeService.updateRecipe(Number(id), data);
      res.json(updated);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao atualizar receita.' });
    }
  },
};
