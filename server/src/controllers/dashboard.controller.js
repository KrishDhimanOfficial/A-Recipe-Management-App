import { ApiError, asyncHandler } from "../utils/helper.utils.js";
import adminModel from "../models/admin.model.js";
import fs from 'node:fs'
import { deleteFile } from "../utils/removeFile.utils.js";
import SiteSettingModel from "../models/site-setting.model.js";

export default {
    renderAdminProfile: asyncHandler(async (req, res) => {
        const admin = await adminModel.findOne({ where: { role: 'superAdmin' } })
        return res.status(200).render('admin/profile', {
            title: 'Profile',
            admin,
            api: '/api/update/profile',
            active: true ? 'active' : '',
        })
    }, 'renderAdminProfile'),

    updateAdminProfile: asyncHandler(async (req, res) => {
        const { name, email } = req.body;
        const oldData = await adminModel.findOne({ where: { role: 'superAdmin' } })

        const response = await adminModel.update({
            name,
            email,
            profile: req.file?.path
        }, { where: { role: 'superAdmin' } })

        if (!response) throw ApiError('Something went wrong', 404)
        req.file?.filename && deleteFile(oldData.profile)

        return res.status(200).json({
            success: true,
            message: 'Admin profile updated successfully',
            redirect: '/admin/profile',
        })
    }, 'updateAdminProfile'),

    updateAdminPassword: asyncHandler(async (req, res) => {
        const { oldpassword, password } = req.body;
        if (oldpassword !== password) throw ApiError('Password does not match', 400)

        const response = await adminModel.update(
            {
                password: await bcrypt.hash(password, 10)
            },
            { where: { role: 'superAdmin' } })
        if (!response) throw ApiError('Something went wrong', 404)

        return res.status(200).json({
            success: true,
            message: 'Admin password updated successfully',
            redirect: '/admin/profile',
        })
    }, 'updateAdminPassword'),

    renderSiteSetting: asyncHandler(async (req, res) => {
        const siteSetting = await SiteSettingModel.findOne({ where: { setting: 'site_setting' } })
        return res.status(200).render('admin/site_setting', {
            title: 'Site Setting',
            siteSetting,
            api: '/api/site-setting',
        })
    }, 'renderSiteSetting'),

    updateSiteSetting: asyncHandler(async (req, res) => {
        const { name } = req.body;
        const oldData = await SiteSettingModel.findOne({ where: { setting: 'site_setting' } })

        const response = await SiteSettingModel.update({
            name,
            logo: req.file?.path
        }, { where: { setting: 'site_setting' } })

        if (!response) throw ApiError('Something went wrong', 404)
        req.file?.filename && deleteFile(oldData.logo)

        return res.status(200).json({
            success: true,
            message: 'Site setting updated successfully',
            redirect: '/site-setting',
        })
    }, 'updateSiteSetting'),
}