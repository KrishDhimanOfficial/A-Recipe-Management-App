import express from 'express'
import logger from 'morgan'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import expressLayouts from 'express-ejs-layouts'
import passport from 'passport'
import session from 'express-session'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import config from './src/config/config.js'
import serverRoutes from './src/routes/server.routes.js'
import siteRoutes from './src/routes/site.routes.js'
import { globalErrorHandler } from './src/utils/helper.utils.js'
import passportService from './src/services/passport.service.js'
import pg from 'pg'
import connectPgSimple from 'connect-pg-simple'
import './src/DB/initadmin.js'
const PgSession = connectPgSimple(session)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(helmet(
    {
        crossOriginResourcePolicy: { policy: 'cross-origin' },
    }
))

app.use(cors(
    {
        origin: config.origins,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: false,
    }
))

app.use(express.json({ query: true }))
app.use(express.urlencoded({ extended: true }))
app.use(compression(
    {
        level: 4, // compression level
        threshold: 0, // Compress all
        memLevel: 9, // memory usuage
        filter: (req, res) => compression.filter(req, res)
    }
))
app.use(config.node_env === 'development' ? logger('dev') : logger('combined'))
app.use(session(
    {
        secret: config.security_key,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 4 * 60 * 60 * 1000,
            httpOnly: true,      // can't be accessed via JS
            secure: config.node_env === 'production',
            sameSite: config.node_env === 'production' ? 'none' : 'lax'
        },
        store: new PgSession(
            {
                tableName: 'session',
                createTableIfMissing: true,
                ttl: 4 * 60 * 60,
                pool: new pg.Pool(
                    {
                        max: 20,
                        connectionString: `postgres://${config.db_user}:${config.db_password}@${config.db_host}:${config.db_port}/${config.db_name}`
                    }
                ),
            },
        )
    }
))

app.use(passport.initialize())
app.use(passport.session())

passportService(passport)
passport.serializeUser((user, done) => { done(null, user) })
passport.deserializeUser((user, done) => { done(null, user) })

// View Engine
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use('/views', express.static(path.join(__dirname, 'views')))
app.use(expressLayouts)

// folder setup
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use('/assets', express.static(path.join(__dirname, 'assets')))

// app.use(rateLimit(
//     {
//         windowMs: 15 * 1000, // 15 seconds
//         max: 20, // max requests per IP
//         standardHeaders: true,
//         legacyHeaders: false,
//         handler: (req, res, next, options) => {
//             return res.status(429).sendFile(path.join(__dirname, 'views', 'rate-limit.html'))
//         },
//     }
// ))

app.use('/api', siteRoutes)
app.use('/', serverRoutes)

app.use(globalErrorHandler)

export default app