# SurplusBridge

SurplusBridge coordinates surplus food offers between food providers and local charities, then helps charities share received food with their communities.

## Run locally

```powershell
npm install
npm run dev
```

The food directory and offer workspace have a local preview mode. Preview records are saved in the current browser and are not shared between devices.

## Connect Supabase Auth

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` to the project URL and `VITE_SUPABASE_PUBLISHABLE_KEY` to its publishable (or legacy anon) key.
4. Restart the Vite development server.

The frontend uses only the publishable/anon key and Supabase row-level security. Never add a `service_role` key to a `VITE_` variable or frontend file. Run the database setup in `supabase/schema.sql` before using profile and food data; the schema is added in the database phase.

## Project checks

```powershell
npm run lint
npm run build
```
