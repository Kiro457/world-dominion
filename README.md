# WORLD DOMINION

A multiplayer, room-based geopolitical strategy game starter built with Next.js, Supabase Auth, PostgreSQL RLS and server-validated game actions.

## Included
- Email/password sign-up and sign-in using Supabase Auth.
- Private room creation/joining (up to 8 players).
- Real-world country map using the World Atlas dataset.
- Nation registration, unclaimed territory claims, war declarations and alliance proposals/acceptance.
- Live room updates through Supabase Realtime Postgres Changes.
- PostgreSQL schema, RLS policies and SECURITY DEFINER RPCs.
- Responsive dark premium interface with motion and map interactions.

## Deploy

1. Create a Supabase project.
2. In Supabase SQL Editor, run `supabase/migrations/0001_world_dominion.sql`.
3. In Supabase project settings, enable Email auth. For production, configure SMTP and email confirmation.
4. In Supabase Database > Publications, ensure `supabase_realtime` includes `room_players` and `territories` (the migration attempts this).
5. Copy `.env.example` to `.env.local`, fill `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
6. Install and run locally:
   ```bash
   npm install
   npm run dev
   ```
7. Push the project to GitHub, import it into Vercel, and add the same environment variables in Vercel Project Settings.
8. Set Supabase Auth > URL Configuration > Site URL to your Vercel domain and add the Vercel domain to Redirect URLs.
9. Deploy.

Do not add the Supabase service-role key to Vercel `NEXT_PUBLIC_*` variables. This project does not require it for normal gameplay.

## Gameplay notes / current scope
This is a playable foundation, not a finished grand-strategy simulation. Territory claims currently work only for countries entered/selected by players; the map uses country names from World Atlas. War is recorded as a diplomatic state and does not yet resolve combat or automatically transfer territory. Alliance acceptance is available through the SQL RPC but the starter UI does not yet include an incoming-proposals inbox. Economy, armies, turns, combat resolution, peace negotiations, host controls and spectator mode are planned extensions.

## Security model
- The browser uses only the Supabase anon/publishable key.
- User identity is derived server-side from the Supabase session (`auth.getUser()`), not from a client-supplied user ID.
- Game mutations call PostgreSQL RPCs which derive `auth.uid()`, lock the room row and verify membership/ownership before changing state.
- RLS is enabled on every application table. Direct client writes are not granted by policy.
- RPCs use a fixed `search_path`, validate actions and have execute privileges revoked from `anon`/`public`.
- Room codes are invite identifiers, not passwords. Do not treat them as secrets or use them as the only authorization check.

## Important limitations
No application can be guaranteed “uncrackable.” This starter has not undergone an external penetration test. Before opening public registration, complete the security checklist in `SECURITY.md`. The initial version also uses a public room listing and allows authenticated users to read room data; add private-room invite tokens and stricter per-room read policies if confidential campaigns are required.

## Troubleshooting
- If signup does not log in immediately, check your email confirmation settings.
- If Realtime does not update, add the relevant tables to `supabase_realtime` in Supabase.
- If country shapes do not load, check access to `cdn.jsdelivr.net` or self-host the World Atlas TopoJSON asset.
- If you see a Supabase relation/policy error, verify the migration completed successfully.
