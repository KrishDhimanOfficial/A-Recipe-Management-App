import Fetch from "@/hooks/Fetch"
import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: {
                    label: 'Email',
                    type: 'email',
                    placeholder: 'Email',
                },
                password: {
                    label: 'Password',
                    type: 'password',
                    placeholder: 'Password',
                },
            },
            async authorize(credentials) {
                const { email, password } = credentials as { email: string, password: string }
                const response = await Fetch.post('/auth/user', { email, password })
                if (response.success) {
                    return response.user
                } else {
                    return null
                }
            },
        })
    ],
    session: {
        strategy: 'jwt',
    },
    callbacks: {
        async jwt({ token, user, account }: any) {
            if (account) {
                token.accessToken = account.access_token
                token.id = user.id
            }
            return token
        },
        async session({ session, token }: any) {
            session.user.id = token.id
            return session
        },
        async signIn({ account, user }: any) {
            if (account.provider === 'google') {
                try {
                    const res = await Fetch.post('/auth/google', {
                        email: user.email,
                        name: user.name
                    })

                    if (res.success) {
                        user.id = res.user.id
                        return true
                    }
                    return false
                } catch (error) {
                    console.error("Error saving google user", error)
                    return false
                }
            }
            return true
        }
    }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }