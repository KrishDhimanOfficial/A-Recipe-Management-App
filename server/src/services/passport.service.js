import { Strategy as LocalStrategy } from 'passport-local';
import adminModel from '../models/admin.model.js';
import bcrypt from 'bcrypt';


export default (passport) => {
    passport.use(new LocalStrategy({
        usernameField: 'email',
        passwordField: 'password'
    }, async (email, password, done) => {
        try {
            console.log(email, password)

            const user = await adminModel.findOne({ where: { email } })
            if (!user) return done(null, false, { error: 'Incorrect Credentials' })

            const match = await bcrypt.compare(password, user.password)
            if (!match) return done(null, false, { error: 'Incorrect Credentials' })

            return done(null, user)
        } catch (err) {
            return done(err)
        }
    }))
}
