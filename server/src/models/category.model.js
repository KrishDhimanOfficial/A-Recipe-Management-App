import { DataTypes } from 'sequelize';
import sequelize from '../DB/db.config.js';

const categoryModel = sequelize.define(
    'category',
    {
        id: {
            type: DataTypes.STRING,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: 'category',
        timestamps: true
    })

export default categoryModel