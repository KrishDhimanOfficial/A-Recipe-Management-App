import { Op } from "sequelize";
import categoryModel from "../models/category.model.js";
import { ApiError, asyncHandler } from "../utils/helper.utils.js";
import crypto from 'node:crypto'
import { handlePagination } from "../utils/handlepagination.utils.js";

export default {
    createCategory: asyncHandler(async (req, res) => {
        const { name } = req.body;
        if (!name.trim()) throw ApiError('Category name is required', 400)

        const IsExist = await categoryModel.findOne({ where: { name } })
        if (IsExist) throw ApiError('Category already exist', 400)

        const response = await categoryModel.create({
            id: crypto.randomUUID(),
            name
        })
        if (!response) throw ApiError('Something went wrong', 500)

        return res.status(200).json({
            success: true,
            message: 'Category created successfully',
            redirect: '/category'
        })
    }, 'createCategory'),

    findOne: asyncHandler(async (req, res) => {

        const { id } = req.params
        const response = await categoryModel.findOne({ where: { id } })

        if (!response) throw ApiError('Category not found', 404)
        return res.status(200).json({ success: true, message: 'Category found', category: response })
    }, 'findOne'),

    updateCategory: asyncHandler(async (req, res) => {
        const { id } = req.params
        const { name } = req.body

        const response = await categoryModel.update({ name }, { where: { id } })
        if (!response) throw ApiError('Category not found', 404)

        return res.status(200).json({ success: true, message: 'Category updated successfully', redirect: '/category' })
    }, 'updateCategory'),

    deleteCategory: asyncHandler(async (req, res) => {

        const response = await categoryModel.destroy({ where: { id: req.params.id } })
        if (!response) throw ApiError('Category not found', 404)

        return res.status(200).json({ success: true, message: 'Category deleted successfully' })
    }, 'deleteCategory'),

    getCategories: asyncHandler(async (req, res) => {
        const attributes = ['id', 'name', 'createdAt', 'updatedAt']

        const {
            totalItems,
            totalPages,
            data
        } = await handlePagination(categoryModel, req.query, attributes)

        const columns = [
            { col: "name", filter: 'search' },
            { col: "createdAt", filter: 'date' },
            { col: "actions", actions: { edit: true, del: true } },
        ]

        return res.json({
            last_row: totalItems,
            last_page: totalPages,
            data,
            columns,
        })
    }, 'getCategories'),

    renderCategories: asyncHandler(async (req, res) => {
        return res.status(200).render('datatable', {
            title: 'Categories',
            dataTableAPI: '/api/categories',
            addURL: '/add/category',
            api: '/api/category'
        })
    }, 'renderCategories'),

    renderAddCategory: asyncHandler(async (req, res) => {
        return res.status(200).render('category/create', {
            title: 'Add Category',
            api: '/api/category'
        })
    }, 'renderAddCategory'),

    renderUpdateCategory: asyncHandler(async (req, res) => {
        const category = await categoryModel.findOne({ where: { id: req.params.id } })

        return res.status(200).render('category/update', {
            title: 'Edit Category',
            api: '/api/category',
            category
        })
    }, 'renderUpdateCategory')
} 
