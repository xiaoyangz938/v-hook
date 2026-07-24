# V-Hook

V-Hook is an open-source website for presenting and sharing work around
**Morphology-Mediated Vibration-Driven Locomotion through 3D-Printed Hook Structures**.

The site combines a paper-style documentation page, a community gallery, and
administrator-controlled uploads for V-Hook examples and fabrication files.

Live site: [https://v-hook.onrender.com/](https://v-hook.onrender.com/)

## Features

- Paper-inspired documentation page for the V-Hook project.
- Community gallery with image previews and downloadable fabrication assets.
- Upload form for V-Hook examples, including vibration condition, contact surface, and load descriptions.
- Local-first storage mode for small deployments and development.
- Optional Supabase-backed storage for public deployments.
- Render deployment configuration through `render.yaml`.
- Administrator-only upload and delete controls for public websites.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Express
- Supabase, optional for cloud persistence

## Repository Structure

```text
.
|-- data/
|   |-- community-items.json      # Seed community gallery entries
|   `-- docs/v-hook.md            # Documentation content shown on the Docs page
|-- server/
|   |-- index.mjs                 # Production Express server
|   `-- communityStore.mjs        # Local/Supabase community data adapter
|-- src/
|   |-- pages/                    # Homepage, docs, upload, and community pages
|   `-- components/               # Shared React UI components
|-- storage/
|   |-- images/                   # Site and community images
|   `-- downloads/                # Community downloadable files
|-- supabase/schema.sql           # Optional Supabase table schema
|-- render.yaml                   # Render deployment configuration
`-- README.md
```

## Local Development

Use Node.js 20 or newer.

Install dependencies:

```bash
npm install
```

Run the backend API on port `3001`:

```bash
PORT=3001 npm start
```

In another terminal, run the Vite frontend:

```bash
npm run dev
```

Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/).

For a production-style local run:

```bash
npm run build
npm start
```

The production server serves the built frontend from `dist/` and exposes the
API under `/api`.

## Environment Variables

Copy `.env.example` to `.env` for local configuration when needed.

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Express server port. Defaults to `3000`. Use `3001` when running with Vite dev proxy. |
| `VHOOK_RUNTIME_ROOT` | No | Runtime data root. Defaults to the repository root. Useful for persistent disks on Render. |
| `VHOOK_ENABLE_PUBLIC_UPLOADS` | No | Set to `true` to allow administrator uploads and deletes. Defaults to disabled. |
| `VHOOK_ADMIN_PASSWORD` | Recommended for uploads | Password required for administrator upload/delete actions. |
| `SUPABASE_URL` | No | Enables Supabase mode when used with `SUPABASE_SERVICE_ROLE_KEY`. |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Supabase service role key for server-side database and storage access. Keep private. |
| `SUPABASE_STORAGE_BUCKET` | No | Supabase Storage bucket name. Defaults to `community-assets`. |
| `FFMPEG_PATH` | No | Optional path to FFmpeg for recording transcoding. |
| `GEMINI_API_KEY` | No | Optional key exposed to Vite if related AI features are enabled. |

## Community Data and Storage

V-Hook supports two storage modes.

Local mode is the default. Community data is read from `data/community-items.json`,
and uploaded assets are stored under `storage/`. This is useful for development
and small local demonstrations.

Supabase mode is enabled automatically when both `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY` are set. In this mode, community rows are stored in
the `community_items` table and uploaded assets are stored in the configured
Supabase Storage bucket.

To initialize Supabase:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Create a public Storage bucket, for example `community-assets`.
4. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_STORAGE_BUCKET`
   to the deployment environment.

## Deployment

The repository includes `render.yaml` for Render.

Basic Render setup:

1. Connect this GitHub repository to Render.
2. Use the included `render.yaml`.
3. Keep `NODE_VERSION=20`.
4. Keep `VHOOK_ENABLE_PUBLIC_UPLOADS=false` for a public read-only showcase.
5. Add Supabase variables only if cloud persistence is needed.

If automatic deploys are disabled, use Render's **Manual Deploy** action after
pushing changes to GitHub.

## Upload Safety

Public upload and delete routes are disabled unless:

- `VHOOK_ENABLE_PUBLIC_UPLOADS=true`
- `VHOOK_ADMIN_PASSWORD` is configured
- the request includes the correct administrator password

This keeps the public site browseable while preventing anonymous visitors from
changing community data.

## Maintaining Site Content

- Update the Docs page by editing `data/docs/v-hook.md`.
- Update seeded community examples in `data/community-items.json`.
- Store documentation figures under `storage/images/docs/figures/`.
- Store community images under `storage/images/uploaded/community/`.
- Store downloadable community assets under `storage/downloads/community/`.

## Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Build the frontend
npm start         # Start the Express production server
npm run lint      # Type-check with TypeScript
```

## License

This project is released under the [MIT License](LICENSE).
