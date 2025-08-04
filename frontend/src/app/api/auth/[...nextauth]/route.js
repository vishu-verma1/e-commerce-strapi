import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const STRAPI_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:1337";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const res = await axios.post(`${STRAPI_URL}/api/auth/local`, {
            identifier: credentials.identifier,
            password: credentials.password,
          });

          const { jwt, user } = res.data;

          if (user && jwt) {
            return {
              ...user,
              jwt,
            };
          }
          return null;
        } catch (err) {
          console.error("Login error:", err?.response?.data || err.message);
          throw new Error("Invalid email or password");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.jwt = user.jwt;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      session.jwt = token.jwt;
      session.user.id = token.id;
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
