# Contributing

This repository is maintained as the public website for the V-Hook project.
Please keep changes focused, reproducible, and easy to review.

## Common Content Updates

- Docs page content lives in `data/docs/v-hook.md`.
- Seeded community entries live in `data/community-items.json`.
- Docs figures live in `storage/images/docs/figures/`.
- Community gallery images live in `storage/images/uploaded/community/`.
- Downloadable community assets live in `storage/downloads/community/`.

When updating community entries, keep titles, author names, descriptions, and
asset paths consistent with the files committed to the repository.

## Local Checks

Before publishing a change, run:

```bash
npm run lint
npm run build
```

For full local testing, run the backend and frontend together:

```bash
PORT=3001 npm start
npm run dev
```

Then open [http://127.0.0.1:3000/](http://127.0.0.1:3000/).

## Deployment Notes

Render can deploy this project with `render.yaml`.

If Render automatic deploys are disabled, trigger:

```text
Manual Deploy -> Deploy latest commit
```

after the GitHub repository is updated.

## Security Notes

Do not commit real service keys or administrator passwords. Use deployment
environment variables for:

- `VHOOK_ADMIN_PASSWORD`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY`
