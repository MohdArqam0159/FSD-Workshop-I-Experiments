# Experiment 10 - Version Control and GitHub Submission

This folder is a Git/GitHub submission checklist and template. Use it with your Experiment 9 project (or another Express + MongoDB project).

## Recommended project structure

```text
student-api/
├── server.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## Commands

```bash
git init
git add .
git commit -m "Initial student REST API"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Safety
- Keep `.env` and `node_modules/` in `.gitignore`.
- Commit `.env.example` with placeholder values only.
- Never commit MongoDB passwords, API keys or other secrets.
- Verify files on GitHub after pushing.
