import adminModel from '../models/admin.model.js'
import sequelize from '../DB/db.config.js'
import bcrypt from 'bcrypt';
import crypto from 'node:crypto'
import { exec } from 'node:child_process';
import SiteSettingModel from '../models/site-setting.model.js'

async function initAdmin() {
    const existing = await adminModel.findOne({ where: { role: 'superAdmin' } })
    // await SiteSettingModel.sync({ force: true })


    if (!existing) {
        const hashedPassword = await bcrypt.hash('admin', 10)

        await adminModel.create({
            id: crypto.randomUUID(),
            name: 'admin',
            email: 'admin@gmail.com',
            password: hashedPassword,
            role: 'superAdmin',
        })

        await SiteSettingModel.create({
            id: crypto.randomUUID(),
            name: 'DishDesk',
            logo: '/assets/images/chef.svg',
            setting: 'site_setting',
        })

        exec('npm update', { shell: true }, (err, stdout, stderr) => {
            if (err) {
                console.error(err)
            }
        })
    }
}

async function checkAndInitializeAdmin() {
    try {
        await sequelize.authenticate()
        console.log('Database connection has been established successfully.')
        await initAdmin()
    } catch (error) {
        console.error('Unable to connect to the database:', error)
    }
}

checkAndInitializeAdmin()