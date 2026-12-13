# WORLD DOMINION — Security review & release checklist

## Review status
**Static design review only — not penetration-tested.** No claim is made that this project is uncrackable or immune to exploitation. Review the deployed Supabase policies and run tests against a staging project before public release.

## Implemented controls
- [x] Authenticated session checked in server-rendered room page and every mutation route.
- [x] Mutation identity comes from `auth.uid()` inside PostgreSQL, never a client-provided user ID.
- [x] RLS enabled for all application tables.
- [x] No direct client INSERT/UPDATE/DELETE policies on game-state tables.
- [x] Game changes occur through restricted RPC functions.
- [x] RPCs use `SECURITY DEFINER` with a fixed `search_path`.
- [x] RPC execution revoked from `PUBLIC` and `anon`, granted to `authenticated`.
- [x] Membership, room capacity, nation uniqueness and territory ownership are checked in SQL.
- [x] Room row is locked during join/action operations to reduce race conditions.
- [x] Server validates action names and bounds input lengths.
- [x] No service-role key is required in browser code.

## Required before production
- [ ] Configure Supabase email confirmation and production SMTP.
- [ ] Enforce a stronger password policy and enable leaked-password protection if available on your Supabase plan.
- [ ] Add rate limiting for signup, login, room creation, join attempts and action endpoints (use an edge/WAF or server-side rate-limit store; do not rely on in-memory limits on serverless functions).
- [ ] Add CAPTCHA / abuse controls to public signup if registration is abused.
- [ ] Restrict room and player SELECT policies to room members if rooms should be private. Current starter intentionally allows authenticated users to browse room listings and read game state.
- [ ] Add invitation tokens with hashed-at-rest storage if rooms should be invite-only.
- [ ] Add a database constraint/validated country catalog so users cannot submit arbitrary country labels.
- [ ] Add action cooldowns, turn ownership, combat rules and anti-spam checks in SQL before adding competitive combat.
- [ ] Add audit monitoring and alerts for repeated failures, unusual account activity and privilege changes.
- [ ] Review Supabase Auth, API, database and Vercel logs.
- [ ] Configure custom domain, HTTPS, security headers, CSP and dependency update automation.
- [ ] Run `npm audit` and remediate high/critical dependency findings.
- [ ] Test cross-account access, room ID guessing, duplicate nation races, concurrent claims, forged user IDs, invalid action names and unauthenticated requests.
- [ ] Back up the database and test restore.
- [ ] Arrange an independent security review / penetration test.

## Manual staging tests
1. Anonymous request to each `/api/*` mutation endpoint must return 401.
2. Authenticated non-member calls to a room RPC must fail.
3. A player cannot register a nation already used in that room.
4. Two simultaneous attempts to claim the same territory must result in at most one owner.
5. A player cannot claim a territory owned by another player.
6. A client-supplied `userId` must have no effect (routes ignore it; SQL uses `auth.uid()`).
7. An `anon` role must not execute game RPCs.
8. Direct browser table writes must fail under RLS.
9. A full room must reject additional joins.
10. A player cannot declare war on their own territory or an active ally.

## Known gaps in this starter
- No persistent rate limiter is bundled.
- No independent penetration test or automated adversarial test suite has been run.
- Public authenticated read policies are intentionally broad for the lobby prototype.
- Room code is not a cryptographic invitation credential.
- Combat, resources, peace treaties and turn sequencing are not implemented yet.
- World map geography is loaded from a third-party CDN.
