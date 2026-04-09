import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const apiBaseUrl =
  process.env.AUTH_API_BASE_URL?.replace(/\/$/, "") ??
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";
const authSecret =
  process.env.NEXTAUTH_SECRET ??
  process.env.AUTH_SECRET ??
  (process.env.NODE_ENV !== "production" ? "dev-only-nextauth-secret-change-me" : undefined);

type LoginResponse = {
  token: string;
};

type ProfileResponse = {
  email: string;
  displayName: string | null;
};

export const authOptions: NextAuthOptions = {
  secret: authSecret,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "");
        const password = String(credentials?.password ?? "");

        if (!email || !password) {
          return null;
        }

        const loginResponse = await fetch(`${apiBaseUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (!loginResponse.ok) {
          return null;
        }

        const { token } = (await loginResponse.json()) as LoginResponse;

        if (!token) {
          return null;
        }

        const profileResponse = await fetch(`${apiBaseUrl}/users/me`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!profileResponse.ok) {
          return null;
        }

        const profile = (await profileResponse.json()) as ProfileResponse;

        return {
          id: profile.email,
          email: profile.email,
          name: profile.displayName ?? profile.email,
          accessToken: token,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user && "accessToken" in user) {
        token.accessToken = user.accessToken as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.accessToken) {
        session.accessToken = token.accessToken as string;
      }
      return session;
    },
  },
};
