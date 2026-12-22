# Editing personal information

| What | Where |
|---|---|
| Email, LinkedIn, GitHub | `data/profile.toml` |
| Hero title and lead | `data/profile.toml`, under `[pt]` and `[en]` |
| Services | `data/profile.toml`, `services` under `[pt]` and `[en]`, one string per service |
| About text | `content/about.md` and `content/about.en.md`; remove `draft = true` to publish |
| CV | add the file as `static/cv.pdf` |
| Projects | `content/projects/<name>.md` and `<name>.en.md` |

An empty value means the item is not shown. The home page templates read these files; until those templates are built, editing them changes nothing on the live site.

Check with `zola build`, then commit and push.
