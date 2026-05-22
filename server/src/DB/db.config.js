import { Sequelize } from "sequelize"
import config from "../config/config.js"

export const sequelize = new Sequelize(
    config.db_name,          // DB name
    config.db_user,         // User
    config.db_password,      // Password
    {
        host: config.db_host,
        dialect: config.db_dialect,
        logging: false,
        port: config.db_port
    }
) 

// Test connection
// (async () => {
//     try {
//         await sequelize.authenticate();
//         console.log("PostgreSQL connected with Sequelize");
//     } catch (err) {
//         console.error("Error:", err.message);
//     }
// })()

export default sequelize