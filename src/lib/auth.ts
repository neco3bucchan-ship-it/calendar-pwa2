import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

// Vercel環境では自動的にURLを設定、それ以外では環境変数を使用
const nextAuthUrl = process.env.NEXTAUTH_URL || 
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
            authorization: {
                params: {
                    scope: "openid email profile https://www.googleapis.com/auth/calendar",
                },
            },
        }),
    ],
    callbacks: {
        async session({ session, token }: any) {
            session.accessToken = token.accessToken;
            return session;
        },
        async jwt({ token, account }: any) {
            if (account) {
                token.accessToken = account.access_token;
            }
            return token;
        },
    },
    // Vercel環境では本番環境でのみデバッグを無効化
    debug: process.env.NODE_ENV === "development",
}

export default NextAuth(authOptions)
