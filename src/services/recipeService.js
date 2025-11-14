export const RecipeService = class {
    constructor(recipeRepository) {
        this.recipeRepository = recipeRepository;
    }

    async getAllRecipes() {
        return await this.recipeRepository.getAllRecipes();
    }

    async getRecipeById(id) {
        return await this.recipeRepository.getRecipeById(id);
    }

    async createRecipe(data) {
        return await this.recipeRepository.createRecipe(data);
    }

    async updateRecipe(id, data) {
        return await this.recipeRepository.updateRecipe(id, data);
    }
};