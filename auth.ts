import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        
        // Query the leaders table
        const users = await sql`SELECT * FROM leaders WHERE email = ${email}`;
        const user = users[0];
        
        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.password_hash);
        if (passwordsMatch) return { id: user.id, email: user.email, name: user.name };

        return null;
      },
    }),
  ],
});