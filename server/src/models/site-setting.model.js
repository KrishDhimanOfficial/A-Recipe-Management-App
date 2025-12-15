import { DataTypes } from "sequelize";
import { sequelize } from "../DB/db.config.js";

const SiteSettingModel = sequelize.define("SiteSetting", {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
    },
    setting: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    logo: {
        type: DataTypes.STRING,
        allowNull: false
    },
},
    {
        tableName: 'site_setting',
        timestamps: true
    })

export default SiteSettingModel;