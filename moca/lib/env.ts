/** True once the Supabase address and key are in .env.local (and in Vercel). Until then, accounts are switched off. */
export const hasEnvVars = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
