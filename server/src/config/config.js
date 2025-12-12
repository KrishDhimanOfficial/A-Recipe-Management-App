import dotenv from 'dotenv'
dotenv.config()

const config = {
    node_env: String(process.env.NODE_ENV),
    port: Number(process.env.PORT),
    origins: process.env.client_origins.split(','),
    db_name: String(process.env.DB_NAME),
    db_user: String(process.env.DB_USER),
    db_password: String(process.env.DB_PASSWORD),
    db_host: String(process.env.DB_HOST),
    db_port: Number(process.env.DB_PORT),
    db_dialect: String(process.env.DB_DIALECT),
    security_key: String(process.env.SECURITY_KEY),
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp', '.pdf']
}

export default config