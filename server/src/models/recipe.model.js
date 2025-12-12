import { DataTypes } from "sequelize"
import sequelize from "../DB/db.config.js"
import categoryModel from "./category.model.js";

const recipeModel = sequelize.define(
    'recipe',
    {
        id: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        userId: {
            type: DataTypes.STRING,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING
        },
        categoryIds: {
            type: DataTypes.ARRAY(DataTypes.STRING)
        },
        source: {
            type: DataTypes.STRING
        },
        servings: {
            type: DataTypes.INTEGER
        },
        prepTime: {
            type: DataTypes.INTEGER
        },
        cookTime: {
            type: DataTypes.INTEGER
        },
        totalTime: {
            type: DataTypes.INTEGER
        },
        images: {
            type: DataTypes.ARRAY(DataTypes.STRING)
        },
        ingredients: {
            type: DataTypes.STRING
        },
        desc: {
            type: DataTypes.STRING
        },
        note: {
            type: DataTypes.STRING
        },
        instructions: {
            type: DataTypes.STRING
        },
    },
    {
        tableName: 'recipe',
        timestamps: true
    }
)

export default recipeModel