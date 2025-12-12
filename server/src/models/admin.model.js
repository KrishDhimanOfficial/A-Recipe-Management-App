import { DataTypes } from 'sequelize';
import sequelize from '../DB/db.config.js';

const adminModel = sequelize.define(
    'admin',
    {
        id: {
            type: DataTypes.STRING,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        profile: {
            type: DataTypes.STRING,
            allowNull: true
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'superAdmin'
        }
    },
    {
        tableName: 'admin',
        timestamps: true
    })

export default adminModel