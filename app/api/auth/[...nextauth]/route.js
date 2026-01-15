import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { query } from "../../../../lib/db.js";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user) {
        try {
          const userId = account.providerAccountId || user.id;
          const userEmail = user.email;
          const userName = user.name;
          const userImage = user.image;

          if (!userId || !userEmail) {
            console.error("Missing user ID or email");
            return true;
          }

          const existingUser = await query(
            "SELECT id FROM users WHERE id = $1 OR email = $2",
            [userId, userEmail]
          );

          if (existingUser.rows.length === 0) {
            await query(
              "INSERT INTO users (id, email, name, image) VALUES ($1, $2, $3, $4)",
              [userId, userEmail, userName || null, userImage || null]
            );
            console.log("New user created in database:", userEmail);
          } else {
            await query(
              "UPDATE users SET name = $1, image = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3",
              [userName || null, userImage || null, userId]
            );
            console.log("User updated in database:", userEmail);
          }
        } catch (error) {
          console.error("Error saving user to database:", error);
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
