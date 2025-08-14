import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const username = credentials?.username?.toString() || "";
        const password = credentials?.password?.toString() || "";

        // Demo logic: accept any non-empty credentials as a user
        if (username && password) {
          return { id: username, name: username, username } as {
            id: string;
            name: string;
            username: string;
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        (token as unknown as { username?: string }).username = (user as unknown as { username?: string }).username;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name as string | null;
        (session.user as unknown as { username?: string }).username = (token as unknown as { username?: string }).username;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};


