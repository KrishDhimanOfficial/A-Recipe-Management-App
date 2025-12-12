import { asyncHandler } from '../utils/helper.utils.js'
import passport from 'passport'

export default {
    handleLogin: asyncHandler(async (req, res, next) => {
        passport.authenticate('local', (err, user, info) => {
            if (err) return next(err)

            if (!user) {
                return res.status(401).render('login', {
                    layout: false,
                    title: 'Login',
                    error: info?.message || 'Incorrect email or password.',
                    route: '/login',
                })
            }

            req.logIn(user, (err) => {
                if (err) return next(err)
                return res.redirect('/')
            })
        })(req, res, next)
    }),

    handleLogOut: asyncHandler(async (req, res, next) => {
        req.logout((err) => {
            if (err) return next(err)

            req.session.destroy(() => {
                res.clearCookie('connect.sid')
                return res.redirect('/login')
            })
        })
    }),
}
