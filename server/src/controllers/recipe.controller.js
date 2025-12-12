import recipeModel from "../models/recipe.model.js";
import { ApiError, asyncHandler } from "../utils/helper.utils.js";
import crypto from 'node:crypto'
import { deleteFile } from "../utils/removeFile.utils.js";
import categoryModel from "../models/category.model.js";
import { handlePagination } from "../utils/handlepagination.utils.js";

export default {
    renderRecipes: asyncHandler(async (req, res) => {
        return res.status(200).render('datatable', {
            title: 'Recipes',
            dataTableAPI: '/api/recipes/data'
        })
    }, 'renderRecipes'),

    createRecipe: asyncHandler(async (req, res) => {
        const {
            title, source, servings, prepTime,
            cookTime, totalTime, ingredients,
            categoryIds, desc, note,
            instructions, nutrition,
        } = JSON.parse(req.body.recipe);
        const { userId } = req.params;

        const response = await recipeModel.create({
            id: crypto.randomUUID(), userId,
            images: req.files?.map(img => img.path),
            nutrition, title, source, servings, prepTime, categoryIds,
            cookTime, totalTime, ingredients, desc, instructions, note
        })

        if (!response) throw ApiError('unable to create recipe', 204)

        return res.status(200).json({ success: true, message: 'Recipe created successfully' })
    }, 'createRecipe'),

    getRecipe: asyncHandler(async (req, res) => {
        const recipe = await recipeModel.findOne({ where: { id: req.params.id, userId: req.params?.userId } })
        if (!recipe) throw ApiError('Recipe not found', 404)
        const categories = await categoryModel.findAll({
            where: {
                id: recipe.categoryIds   // Sequelize automatically does IN (...)
            },
            attributes: ['id', 'name']  // get only what you need
        })

        return res.status(200).json({
            success: true,
            message: 'Recipe found',
            recipe: {
                ...recipe.toJSON(),
                categories
            }
        })
    }, 'getRecipe'),

    editRecipe: asyncHandler(async (req, res) => {
        const {
            title, source, servings, prepTime,
            cookTime, totalTime, ingredients,
            categoryIds, desc, note,
            instructions, nutrition
        } = JSON.parse(req.body.recipe)

        const recipe = await recipeModel.findOne({ where: { id: req.params.id, userId: req.params.userId } })
        if (!recipe) throw ApiError('Recipe not found', 404)

        await recipeModel.update({
            ...(req.files?.length > 0
                ? { images: [...recipe.images, ...req.files.map(img => img.path)] }
                : {}),
            title, source, servings, prepTime,
            cookTime, totalTime, ingredients,
            categoryIds, desc, note,
            instructions, nutrition
        }, { where: { id: req.params.id } })

        return res.status(200).json({ success: true, message: 'Recipe updated successfully' })
    }, 'editRecipe'),

    removeRecipe: asyncHandler(async (req, res) => {
        const recipe = await recipeModel.findOne({ where: { id: req.params.id, userId: req.params.userId } })
        if (!recipe) throw ApiError('Recipe not found', 404)

        await recipeModel.destroy({ where: { id: req.params.id } })
        recipe.images?.forEach(img => deleteFile(img))

        return res.status(200).json({ success: true, message: 'Recipe deleted successfully' })
    }, 'removeRecipe'),

    getRecipes: asyncHandler(async (req, res) => {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 12;
        const offset = (page - 1) * limit

        const { rows, count: total } = await recipeModel.findAndCountAll({
            limit,
            offset,
            where: { userId: req.query.userId },
            order: [['id', 'DESC']],
        })
        const categories = await categoryModel.findAll()
        const categoryMap = {};
        categories.forEach(cat => categoryMap[cat.id] = cat.name)

        const recipes = rows?.map(r => ({
            ...r.toJSON(),
            categories: r.categoryIds?.map(id => ({ id: id, name: categoryMap[id] }))
        }))

        const latestRecipes = await recipeModel.findAll({
            limit: 6,
            where: { userId: req.query.userId },
            order: [['id', 'DESC']],
            attributes: ['id', 'title']
        })

        return res.status(200).json({
            success: true,
            message: 'Recipes found',
            total, page,
            recipes,
            latestRecipes
        })
    }, 'getRecipes'),

    removeRecipeImage: asyncHandler(async (req, res) => {
        const { id, userId } = req.params;

        const recipe = await recipeModel.findOne({ where: { id, userId } })
        if (!recipe) throw ApiError('Recipe not found', 404)

        const url = new URL(req.body.img);
        const relativePath = url.pathname.slice(1); // remove leading "/"  

        await deleteFile(relativePath)
        await recipeModel.update({ images: recipe.images?.filter(img => img !== img) }, { where: { id, userId } })

        return res.status(200).json({ success: true, image: relativePath, message: 'Recipe image deleted successfully' })
    }, 'removeRecipeImage'),

    getJsonRecipesData: asyncHandler(async (req, res) => {

        const attributes = ['id', 'title', 'createdAt', 'updatedAt']
        const {
            totalItems,
            totalPages,
            data
        } = await handlePagination(recipeModel, req.query, attributes)

        const columns = [
            { col: 'title', filter: 'search' },
            { col: "actions", actions: { view: true } },
        ]

        return res.status(200).json({
            success: true,
            message: 'Recipes found',
            columns,
            data,
            totalItems,
            totalPages,
        })
    }, 'getJsonRecipesData'),

    renderViewRecipe: asyncHandler(async (req, res) => {
        const recipe = await recipeModel.findOne({ where: { id: req.params.id } })
        if (!recipe) throw ApiError('Recipe not found', 404)

        const categories = await categoryModel.findAll({
            where: {
                id: recipe.categoryIds || []
            },
            attributes: ['id', 'name']
        })

        return res.status(200).render('recipe/view', {
            title: 'Recipe',
            recipe: {
                ...recipe.toJSON(),
                categories
            }
        })
    }, 'renderViewRecipe')
}