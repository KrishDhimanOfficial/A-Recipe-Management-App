import { DataTypes } from "sequelize"
import sequelize from "../DB/db.config.js"

const userModel = sequelize.define(
    'user',
    {
        id: {
            type: DataTypes.STRING,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: true
        },
    },
    {
        timestamps: true
    })

export default userModel