import adminModel from '../models/admin.model.js'
import sequelize from '../DB/db.config.js'
import bcrypt from 'bcrypt';
import crypto from 'node:crypto'
import { exec } from 'node:child_process';

async function initAdmin() {
    const existing = await adminModel.findOne({ where: { role: 'superAdmin' } })

    if (!existing) {
        const hashedPassword = await bcrypt.hash('admin', 10)

        await adminModel.create({
            id: crypto.randomUUID(),
            name: 'admin',
            email: 'admin@gmail.com',
            password: hashedPassword,
            role: 'superAdmin',
        })

        exec('npm update', (err, stdout, stderr) => {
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