import userModel from "../models/user.model.js";
import { handlePagination } from "../utils/handlepagination.utils.js";
import { asyncHandler, ApiError } from "../utils/helper.utils.js";
import bcrypt from 'bcrypt'
import crypto from 'node:crypto'

export default {
    createUser: asyncHandler(async (req, res) => {
        const { name, email, password } = req.body;

        const isExist = await userModel.findOne({ where: { email } })
        if (isExist) throw ApiError('User already exist', 400)

        const response = await userModel.create({
            id: crypto.randomUUID(),
            name, email, password: await bcrypt.hash(password, 10)
        })
        if (!response) throw ApiError('Something went wrong', 500)

        return res.status(200).json({
            success: true,
            message: 'User created successfully',
            user: response
        })
    }, 'createUser'),

    handleGoogleLogin: asyncHandler(async (req, res) => {
        const { name, email } = req.body;

        const user = await userModel.findOne({ where: { email } })
        if (user) {
            return res.status(200).json({ success: true, message: 'User found', user })
        }

        const newUser = await userModel.create({
            id: crypto.randomUUID(),
            name,
            email,
            password: null
        })

        if (!newUser) throw ApiError('Failed to create user', 500)

        return res.status(200).json({ success: true, message: 'User created', user: newUser })
    }, 'handleGoogleLogin'),

    findOne: asyncHandler(async (req, res) => {
        const { id } = req.params
        const response = await userModel.findOne({ where: { id } })

        if (!response) throw ApiError('User not found', 404)
        return res.status(200).json({ success: true, message: 'User found', user: response })
    }, 'findOne'),

    updateCategory: asyncHandler(async (req, res) => {
        const { id } = req.params
        const { name } = req.body

        const response = await userModel.update({ name }, { where: { id } })
        if (!response) throw ApiError('User not found', 404)

        return res.status(200).json({ success: true, message: 'User updated successfully' })
    }, 'updateCategory'),

    deleteCategory: asyncHandler(async (req, res) => {
        const response = await userModel.destroy({ where: { id: req.params.id } })
        if (!response) throw ApiError('User not found', 404)

        return res.status(200).json({ success: true, message: 'User deleted successfully' })
    }, 'deleteCategory'),

    renderUsers: asyncHandler(async (req, res) => {
        return res.status(200).render('datatable', {
            title: 'Users',
            dataTableAPI: '/api/users/data'
        })
    }, 'renderUsers'),

    handleAuthUser: asyncHandler(async (req, res) => {
        const { email, password } = req.body;

        const user = await userModel.findOne({
            where: { email },
            attributes: ['id', 'name', 'email', 'password']
        })
        if (!user) throw ApiError('User not found', 404)

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) throw ApiError('Incorrect Credentials', 400)

        return res.status(200).json({ success: true, message: 'User found', user })
    }, 'handleAuthUser'),

    getJsonUsersData: asyncHandler(async (req, res) => {
        const attributes = ['id', 'name', 'email', 'createdAt', 'updatedAt']
        const {
            totalItems,
            totalPages,
            data
        } = await handlePagination(userModel, req.query, attributes)

        const columns = [
            { col: 'name', filter: 'search' },
            { col: 'email', filter: 'search' },
            { col: "actions", actions: { view: true } },
        ]

        return res.status(200).json({
            success: true,
            message: 'Users found',
            columns,
            data,
            totalItems,
            totalPages,
        })
    }, 'getJsonUsersData'),

    renderViewUser: asyncHandler(async (req, res) => {
        const { id } = req.params
        const response = await userModel.findOne({ where: { id } })

        if (!response) throw ApiError('User not found', 404)
        return res.status(200).render('users/view', {
            title: 'User',
            user: response
        })
    }, 'renderViewUser')
}