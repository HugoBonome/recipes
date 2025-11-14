/*
  Warnings:

  - The `meal_types` column on the `recipes` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[recipe_id,name]` on the table `ingredients` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[recipe_id,description]` on the table `instructions` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[recipe_id,name]` on the table `tags` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "ingredients_name_key";

-- DropIndex
DROP INDEX "tags_name_key";

-- AlterTable
ALTER TABLE "recipes" ALTER COLUMN "rating" SET DATA TYPE DOUBLE PRECISION,
DROP COLUMN "meal_types",
ADD COLUMN     "meal_types" TEXT[];

-- CreateIndex
CREATE UNIQUE INDEX "ingredients_recipe_id_name_key" ON "ingredients"("recipe_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "instructions_recipe_id_description_key" ON "instructions"("recipe_id", "description");

-- CreateIndex
CREATE UNIQUE INDEX "tags_recipe_id_name_key" ON "tags"("recipe_id", "name");
