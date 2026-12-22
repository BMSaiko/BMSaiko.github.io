# Editing personal information

| What | Where |
|---|---|
| Email, LinkedIn, GitHub | `data/profile.toml` |
| Hero title and lead | `data/profile.toml`, under `[pt]` and `[en]` |
| Project list description | `data/profile.toml`, `projects_summary` under `[pt]` and `[en]` |
| Services | `data/profile.toml`, `services` under `[pt]` and `[en]`, one string per service |
| About text | `data/profile.toml`, `about` under `[pt]` and `[en]` |
| CV | add the file under `static/` and set `cv` under `[pt]` and `[en]` in `data/profile.toml` |
| Projects | `content/projects/<name>.md` and `<name>.en.md` |

An empty value means the item is not shown. The page templates read these files.

Check with `zola build`, then commit and push.
